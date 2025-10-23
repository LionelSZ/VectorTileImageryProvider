import * as Cesium from 'cesium'
import { VectorTile } from '@mapbox/vector-tile';
import Pbf from 'pbf';
// import * as turf from '@turf/turf';
import { point as turfPoint } from '@turf/helpers'
import { bboxPolygon as turfBboxPolygon } from '@turf/bbox-polygon'
import { booleanPointInPolygon as turfBooleanPointInPolygon } from '@turf/boolean-point-in-polygon'
import { tile2lng, tile2lat } from './utils';
import {
  VectorTileProviderOptions,
  VectorTileStyle,
  TileScheme,
  TileFeatureData,
  FeatureData,
  FeatureHit,
  FeatureGeometryType
} from './types';

// 扩展 Cesium 的 UrlTemplateImageryProvider, 自定义 PBF → Canvas → Cesium Provider --- to Map 2D View
class VectorTileImageryProvider extends Cesium.UrlTemplateImageryProvider {
  style: VectorTileStyle;
  templateUrl: string;
  tileScheme: TileScheme;
  tileFeatures: Map<string, TileFeatureData>;
  minimumLevel: number;
  maximumLevel: number;
  constructor(options: VectorTileProviderOptions) {
    // ✅ 提前初始化属性避免 TS 错误
    const minLevel = options.minimumLevel ?? 0;
    const maxLevel = options.maximumLevel ?? 20;

    super({
      url: options.url,                      // 瓦片路径模板
      tileWidth: 256,                        // 每张瓦片大小
      tileHeight: 256,
      tilingScheme: new Cesium.WebMercatorTilingScheme(), // ✅ Web Mercator 投影（标准）
      minimumLevel: minLevel,                // 最小缩放级别
      maximumLevel: maxLevel,                // 最大缩放级别
    });

    this.minimumLevel = minLevel;
    this.maximumLevel = maxLevel;
    this.style = options.style;
    this.templateUrl = options.url; // 手动保存 URL 模板
    // ✅ 坐标系配置：'xyz' (Google/OSM, 默认) 或 'tms' (Tile Map Service, tippecanoe)
    this.tileScheme = options.tileScheme ?? 'xyz';

    // 🗺️ 存储瓦片要素数据（用于点击查询）
    this.tileFeatures = new Map(); // 格式: "z/x/y" => { features, tileSize }

    console.log('📐 VectorTileImageryProvider 初始化:', {
      url: options.url,
      minLevel: this.minimumLevel,
      maxLevel: this.maximumLevel,
      tilingScheme: 'WebMercator',
      tileScheme: this.tileScheme
    });
  }

  async requestImage(x: number, y: number, level: number): Promise<HTMLCanvasElement> {
    const nullCanvas: HTMLCanvasElement = document.createElement("canvas");
    try {
      // ✅ TMS 坐标系转换：Y 轴需要翻转
      const maxTile = Math.pow(2, level) - 1;
      let tileY = y;

      if (this.tileScheme === 'tms') {
        // TMS: Y 轴从下到上 (0 在南)，需要翻转
        tileY = maxTile - y;
      }

      // ✅ 使用我们自己的 templateUrl
      const url = this.templateUrl
        .replace("{z}", String(level))
        .replace("{x}", String(x))
        .replace("{y}", String(tileY));

      console.log(`🔍 请求瓦片 [${this.tileScheme.toUpperCase()}]:`, {
        level,
        x,
        'Cesium_Y': y,
        'Request_Y': tileY,
        'MaxTile': maxTile,
        url: url.replace(this.templateUrl.split('{')[0], '')
      });

      const res = await fetch(url);
      if (!res.ok) {
        console.error(`❌ 404 - ${level}/${x}/${tileY} | 期望的 Y 坐标范围: 0-${maxTile}`);
        return nullCanvas;
      }

      const buf = await res.arrayBuffer();

      // 检查是否为空
      if (buf.byteLength === 0) {
        console.warn(`⚠️  瓦片为空: ${level}/${x}/${y}`);
        return nullCanvas;
      }

      const tile = new VectorTile(new Pbf(buf));

      // 打印瓦片信息（调试用）
      const layerNames = Object.keys(tile.layers);
      console.log(`✅ 瓦片加载成功: ${level}/${x}/${y}, 图层: [${layerNames.join(', ')}]`);

      const canvas = this.drawTile(tile, level, x, y);
      return canvas;
    } catch (e) {
      console.error(`❌ 瓦片加载失败 ${level}/${x}/${y}:`, e);
      return nullCanvas;
    }
  }

  drawTile(tile: VectorTile, z: number, x: number, y: number): HTMLCanvasElement {
    // ✅ 使用高分辨率 Canvas（2倍或根据设备像素比）
    const pixelRatio = 2; // 可以使用 window.devicePixelRatio，但固定2倍更稳定
    const tileSize = 256;
    const canvasSize = tileSize * pixelRatio;

    const canvas = document.createElement("canvas");
    canvas.width = canvasSize;   // 高分辨率：512px
    canvas.height = canvasSize;  // 高分辨率：512px

    const ctx = canvas.getContext("2d", {
      alpha: true,
      willReadFrequently: false  // 性能优化
    });

    if (!ctx) {
      console.error('❌ 无法获取 Canvas 2D 上下文');
      return canvas;
    }

    // ✅ 禁用图像平滑，使线条更锐利
    ctx.imageSmoothingEnabled = false;

    // 缩放上下文以适应高分辨率
    ctx.scale(pixelRatio, pixelRatio);
    ctx.clearRect(0, 0, tileSize, tileSize);

    // 🗺️ 保存要素信息
    const tileKey = `${z}/${x}/${y}`;
    const featuresData: FeatureData[] = [];

    // 遍历所有图层
    for (const layerName in tile.layers) {
      const layer = tile.layers[layerName];
      const style = this.style.layers.find(l => l["source-layer"] === layerName);
      if (!style) continue;

      // 获取瓦片的 extent（通常是 4096）
      const extent = layer.extent || 4096;
      const scale = tileSize / extent; // 缩放比例：从瓦片坐标到Canvas像素

      // 遍历图层中的所有要素
      for (let i = 0; i < layer.length; i++) {
        const feature = layer.feature(i);
        const type = feature.type as FeatureGeometryType;

        // 跳过未知类型
        if (type !== 1 && type !== 2 && type !== 3) {
          continue;
        }

        // ✅ 使用 loadGeometry() 获取瓦片内部坐标（不是经纬度！）
        const geometry = feature.loadGeometry();

        // 将瓦片坐标转换为经纬度坐标
        const [minX, minY, maxX, maxY] = feature.bbox();
        const westLng = tile2lng(x + minX / extent, z);
        const northLat = tile2lat(y + minY / extent, z);  // minY 对应北边（大纬度）
        const eastLng = tile2lng(x + maxX / extent, z);
        const southLat = tile2lat(y + maxY / extent, z);  // maxY 对应南边（小纬度）
        // ✅ bbox 格式: [西经, 南纬, 东经, 北纬]
        const boundsBox: [number, number, number, number] = [westLng, southLat, eastLng, northLat];

        // 保存要素信息
        featuresData.push({
          type,
          layerName,
          properties: feature.properties,
          geometry,
          extent,
          style,
          boundsBox
        });

        // 类型 1: 点 (Point)
        if (type === 1) {
          const circlePaint = style.paint as any; // 使用 any 避免类型检查
          const radius = (circlePaint && circlePaint["circle-radius"]) || 3;
          const color = (circlePaint && circlePaint["circle-color"]) || "#FF0000";

          ctx.fillStyle = color;
          geometry.forEach((ring: any) => {
            ring.forEach((pt: any) => {
              const px = pt.x * scale;
              const py = pt.y * scale;
              ctx.beginPath();
              ctx.arc(px, py, radius, 0, Math.PI * 2);
              ctx.fill();
            });
          });
        }

        // 类型 2: 线 (LineString)
        else if (type === 2) {
          const linePaint = style.paint as any; // 使用 any 避免类型检查
          ctx.strokeStyle = (linePaint && linePaint["line-color"]) || "#ff9e3f";
          ctx.lineWidth = (linePaint && linePaint["line-width"]) || 1;

          // ✅ 优化线条渲染
          ctx.lineCap = "round";    // 圆形线帽，更平滑
          ctx.lineJoin = "round";   // 圆形连接，避免尖角

          geometry.forEach((ring: any) => {
            ctx.beginPath();
            ring.forEach((pt: any, idx: number) => {
              const px = pt.x * scale;
              const py = pt.y * scale;
              if (idx === 0) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            });
            ctx.stroke();
          });
        }

        // 类型 3: 面 (Polygon)
        else if (type === 3) {
          const fillPaint = style.paint as any; // 使用 any 避免类型检查
          ctx.fillStyle = (fillPaint && fillPaint["fill-color"]) || "#999";
          const fillOpacity = (fillPaint && fillPaint["fill-opacity"]) || 0.5;
          ctx.globalAlpha = fillOpacity;

          // ✅ 开始新路径（支持多个环形，第一个是外环，后续是洞）
          ctx.beginPath();
          geometry.forEach((ring: any) => {
            ring.forEach((pt: any, idx: number) => {
              const px = pt.x * scale;
              const py = pt.y * scale;
              if (idx === 0) {
                ctx.moveTo(px, py);
              } else {
                ctx.lineTo(px, py);
              }
            });
            ctx.closePath();
          });
          ctx.fill();

          // 描边（可选）
          if (fillPaint && fillPaint["fill-outline-color"]) {
            ctx.globalAlpha = 1;
            ctx.strokeStyle = fillPaint["fill-outline-color"];
            ctx.lineWidth = 1;
            ctx.stroke();
          }

          ctx.globalAlpha = 1; // 重置透明度
        }
      }
    }

    // 保存瓦片要素数据
    if (featuresData.length > 0) {
      this.tileFeatures.set(tileKey, { features: featuresData, tileSize });
      console.log(`💾 保存瓦片要素: ${tileKey}, 共 ${featuresData.length} 个要素`);
    } else {
      console.log(`⚠️  瓦片 ${tileKey} 没有要素数据`);
    }

    return canvas;
  }

  // 使用 turf 查询要素
  turfQueryFeaturesByPosition(lon: number, lat: number, level: number): FeatureHit[] {
    const point = turfPoint([lon, lat]);
    const hits: FeatureHit[] = [];
    console.log('🔍 Turf 查询开始:', {
      coordinate: `[${lon.toFixed(6)}, ${lat.toFixed(6)}]`,
      loadedTiles: this.tileFeatures.size
    });

    // 遍历所有已加载的瓦片
    for (const [tileKey, tileData] of this.tileFeatures.entries()) {

      const [z, x, y] = tileKey.split('/').map(Number);
      // 只过滤当前层级的tile
      if (z !== level) {
        continue;
      }
      tileData.features.forEach((feature) => {
        const { boundsBox } = feature;
        const bboxPolygon = turfBboxPolygon(boundsBox);
        const result = turfBooleanPointInPolygon(point, bboxPolygon);
        if (result) {
          hits.push({ ...feature, tile: tileKey });
        }
      });
    }
    console.log(`\n📍 命中要素: ${hits.length} 个`);
    return hits;
  }
}

export { VectorTileImageryProvider };