
import { VectorTile } from 'https://cdn.jsdelivr.net/npm/@mapbox/vector-tile@1.3.1/+esm'
import Pbf from 'https://cdn.jsdelivr.net/npm/pbf@4.0.1/+esm'
import { VectorTileImageryProvider } from '../src/index.ts'


Cesium.Ion.defaultAccessToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiI5NTVmMGI2Zi04NzczLTRlNzktYmU0MC02YjZkZWY1YmNmYTkiLCJpZCI6Mzk0NTUsImlhdCI6MTcyMTIwMDI3OX0.V6NqMDLSMUNqlbffenrZDrJTBX-7fJ2rmbX85RnSqUg';
// --- 初始化 Cesium ---
const viewer = new Cesium.Viewer("cesiumContainer", {
  // imageryProvider: false,
  timeline: false,
  navigationHelpButton: false,
  animation: false,
  geocoder: false,
  homeButton: false,
  sceneModeBicker: false,
});

// --- 高级封装类：方便管理矢量瓦片图层 ---
class VTUProvider {
  defaultStyle = {
    "circle-radius": 4,
    "circle-color": "rgba(0,255,255,0.8)",
    "line-color": "#ff9e3f",
    "line-width": 2,
    "fill-color": '#2c7bb6',
    "fill-opacity": 1
  }
  constructor(viewer, options = defaultOptions) {
    this.viewer = viewer;
    this.url = options.url;
    this.minimumLevel = options.minimumLevel || 0;
    this.maximumLevel = options.maximumLevel || 20;
    this.tileScheme = options.tileScheme || 'xyz'; // 'xyz' (默认) 或 'tms' (tippecanoe)
    this.layers = new Map(); // 存储所有图层配置
    this.imageryLayer = null; // Cesium imagery layer 引用
    this.provider = null; // VectorTileImageryProvider 实例

    console.log('🎨 VTUProvider 初始化', { tileScheme: this.tileScheme });
  }

  /**
   * 添加 source-layer 配置
   * @param {string} sourceLayer - PBF 中的 source-layer 名称
   * @param {object} paint - 样式配置
   * @param {object} options - 额外选项（id, minzoom, maxzoom 等）
   */
  addLayer(sourceLayer, args = {}) {
    const { paint = this.defaultStyle, options = {} } = args
    const layerId = options?.id || `${sourceLayer}-layer`;
    const layerConfig = {
      "id": layerId,
      "source-layer": sourceLayer,
      "minzoom": options.minzoom || 0,
      "maxzoom": options.maxzoom || 22,
      "paint": paint
    };

    this.layers.set(layerId, layerConfig);
    console.log(`✅ 添加图层: ${layerId} (source-layer: ${sourceLayer})`);

    return this;
  }

  /**
   * 移除图层
   * @param {string} layerId - 图层 ID
   */
  removeLayer(layerId) {
    if (this.layers.has(layerId)) {
      this.layers.delete(layerId);
      console.log(`🗑️  移除图层: ${layerId}`);
      // 需要重新加载才能生效
      this.reload();
    }
    return this;
  }

  /**
   * 更新图层样式
   * @param {string} layerId - 图层 ID
   * @param {object} paint - 新的样式配置
   */
  updateLayerStyle(layerId, paint) {
    if (this.layers.has(layerId)) {
      const layer = this.layers.get(layerId);
      layer.paint = { ...layer.paint, ...paint };
      console.log(`🎨 更新图层样式: ${layerId}`);
      this.reload();
    }
    return this;
  }

  /**
   * 获取所有图层配置
   */
  getLayers() {
    return Array.from(this.layers.values());
  }

  /**
   * 加载到 Cesium Viewer
   */
  load() {
    if (this.layers.size === 0) {
      console.warn('⚠️  没有配置任何图层，请先使用 addLayer() 添加图层');
      return this;
    }

    // 创建样式对象
    const style = {
      layers: this.getLayers()
    };

    // 创建 provider
    this.provider = new VectorTileImageryProvider({
      url: this.url,
      style: style,
      minimumLevel: this.minimumLevel,
      maximumLevel: this.maximumLevel,
      tileScheme: this.tileScheme // ✅ 传递坐标系配置
    });

    // 添加到 viewer
    this.imageryLayer = this.viewer.imageryLayers.addImageryProvider(this.provider);

    // 设置纹理过滤器（保持清晰）
    this._setTextureFilter();

    console.log('🚀 VTUProvider 已加载到 Cesium');
    return this;
  }

  /**
   * 重新加载（用于更新配置后）
   */
  reload() {
    if (this.imageryLayer) {
      this.viewer.imageryLayers.remove(this.imageryLayer);
    }
    this.load();
    return this;
  }

  /**
   * 显示/隐藏图层
   * @param {boolean} visible
   */
  setVisible(visible) {
    if (this.imageryLayer) {
      this.imageryLayer.show = visible;
    }
    return this;
  }

  /**
   * 设置透明度
   * @param {number} alpha - 0-1
   */
  setAlpha(alpha) {
    if (this.imageryLayer) {
      this.imageryLayer.alpha = alpha;
    }
    return this;
  }

  /**
   * 设置纹理过滤器（保持清晰）
   * @private
   */
  _setTextureFilter() {
    if (this.imageryLayer) {
      this.imageryLayer.magnificationFilter = Cesium.TextureMagnificationFilter.NEAREST;
      this.imageryLayer.minificationFilter = Cesium.TextureMinificationFilter.NEAREST;
    }
  }

  /**
   * 销毁
   */
  destroy() {
    if (this.imageryLayer) {
      this.viewer.imageryLayers.remove(this.imageryLayer);
      this.imageryLayer = null;
    }
    this.layers.clear();
    console.log('💥 VTUProvider 已销毁');
  }
}

// --- 使用示例 ---
// 
// 🔧 坐标系配置说明：
// ┌────────────────────────────────────────────────────────────────────┐
// │ tileScheme 参数：                                                   │
// │                                                                     │
// │ • 'xyz' (默认) - Google/OSM 标准，Y 轴从北到南（0 在北）          │
// │   适用于：Mapbox, OpenStreetMap, Google Maps                       │
// │                                                                     │
// │ • 'tms' - Tile Map Service，Y 轴从南到北（0 在南）                │
// │   适用于：tippecanoe, mb-util 导出的瓦片                           │
// │                                                                     │
// │ 💡 如果瓦片 404，尝试切换坐标系！                                  │
// └────────────────────────────────────────────────────────────────────┘
//
const vtuProvider = new VTUProvider(viewer, {
  // url: "http://localhost:8080/data/shanghai_all_zomm20/{z}/{x}/{y}.pbf",
  url: "http://localhost:8080/{z}/{x}/{y}.pbf",
  minimumLevel: 0,
  maximumLevel: 20,
  // tileScheme: 'xyz'  // 🔧 先试试 'xyz'，如果404再改为 'tms'
});


viewer.camera.setView({
  destination: Cesium.Cartesian3.fromDegrees(121.473629, 31.230393, 200000),
});


// --- 图层控制面板交互 ---

// 图层配置
const layerConfig = {
  power_line: {
    name: '电力线',
    paint: {
      "circle-radius": 4,
      "circle-color": "rgba(255, 193, 7, 0.8)",
      "line-color": "#ff9e3f",
      "line-width": 2,
      "fill-color": '#ffc107',
      "fill-opacity": 0.6
    }
  },
  oil_gas: {
    name: '油气管道',
    paint: {
      "circle-radius": 4,
      "circle-color": "rgba(76, 175, 80, 0.8)",
      "line-color": "#4caf50",
      "line-width": 2,
      "fill-color": '#4caf50',
      "fill-opacity": 0.6
    }
  },
  solar_heatmap: {
    name: '光伏热力',
    paint: {
      "circle-radius": 5,
      "circle-color": "rgba(255, 152, 0, 0.9)",
      "line-color": "#ff9800",
      "line-width": 2,
      "fill-color": '#ff9800',
      "fill-opacity": 0.7
    }
  },
  telecom: {
    name: '通信设施',
    paint: {
      "circle-radius": 4,
      "circle-color": "rgba(33, 150, 243, 0.8)",
      "line-color": "#2196f3",
      "line-width": 2,
      "fill-color": '#2196f3',
      "fill-opacity": 0.6
    }
  },
  water: {
    name: '水利设施',
    paint: {
      "circle-radius": 4,
      "circle-color": "rgba(3, 169, 244, 0.8)",
      "line-color": "#03a9f4",
      "line-width": 2,
      "fill-color": '#03a9f4',
      "fill-opacity": 0.6
    }
  }
};

// 图层状态管理
const activeLayersState = new Set();
const actualLayers = Object.keys(layerConfig);
const layerButtons = document.querySelectorAll('.layerConrtol button[data-layer]');
const allButton = document.querySelector('.layerConrtol button[data-layer="all"]');


// 处理图层切换
function toggleLayer(layerName, button) {
  const layerId = `${layerName}-layer`;
  const isActive = activeLayersState.has(layerName);

  if (isActive) {
    // 移除图层
    activeLayersState.delete(layerName);
    button.classList.remove('active');
    vtuProvider.removeLayer(layerId);
    console.log(`🗑️  移除图层: ${layerConfig[layerName].name}`);
  } else {
    // 添加图层
    activeLayersState.add(layerName);
    button.classList.add('active');

    const config = layerConfig[layerName];
    vtuProvider.addLayer(layerName, {
      paint: config.paint,
      options: { id: layerId, minzoom: 8 }
    });

    // 第一个图层加载，否则重载
    activeLayersState.size === 1 ? vtuProvider.load() : vtuProvider.reload();
    console.log(`✅ 添加图层: ${config.name}`);
  }
}

// 处理全选按钮
allButton?.addEventListener('click', () => {
  const allActive = actualLayers.every(layer => activeLayersState.has(layer));

  if (allActive) {
    // 全部取消
    console.log('🔄 执行全不选');
    actualLayers.forEach(layer => {
      if (activeLayersState.has(layer)) {
        activeLayersState.delete(layer);
        document.querySelector(`button[data-layer="${layer}"]`)?.classList.remove('active');
        vtuProvider.removeLayer(`${layer}-layer`);
      }
    });
    allButton.classList.remove('active');
  } else {
    // 全部选中
    console.log('🔄 执行全选');
    const needToLoad = activeLayersState.size === 0;

    actualLayers.forEach(layer => {
      if (!activeLayersState.has(layer)) {
        activeLayersState.add(layer);
        document.querySelector(`button[data-layer="${layer}"]`)?.classList.add('active');

        const config = layerConfig[layer];
        vtuProvider.addLayer(layer, {
          paint: config.paint,
          options: { id: `${layer}-layer`, minzoom: 8 }
        });
      }
    });

    needToLoad ? vtuProvider.load() : vtuProvider.reload();
    allButton.classList.add('active');
  }

  console.log(`✅ 当前激活图层: ${activeLayersState.size}/${actualLayers.length}`);
});

// 为普通图层按钮添加事件
layerButtons.forEach(button => {
  const layerName = button.getAttribute('data-layer');
  if (layerName !== 'all') {
    button.addEventListener('click', () => toggleLayer(layerName, button));
  }
});


// --- 🎯 点击事件示例 ---
const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
handler.setInputAction((click) => {
  // 检查图层是否已加载
  if (!vtuProvider.provider) {
    console.warn('⚠️  图层未加载！请先点击图层按钮激活图层');
    return;
  }
  const ray = viewer.camera.getPickRay(click.position);
  const position = viewer.scene.globe.pick(ray, viewer.scene);

  if (!position) return;

  // 转换为经纬度
  const cartographic = Cesium.Cartographic.fromCartesian(position);
  const lon = Cesium.Math.toDegrees(cartographic.longitude);
  const lat = Cesium.Math.toDegrees(cartographic.latitude);

  // 计算当前视角的层级
  const height = viewer.camera.positionCartographic.height;
  const level = Math.log2(156543.03392804097 * 256 / height);

  console.log('🖱️ 点击位置:', {
    经度: lon.toFixed(6),
    纬度: lat.toFixed(6),
    高度: height.toFixed(0) + 'm',
    计算层级: level,
    已激活图层: Array.from(activeLayersState)
  });

  // 检查是否有已加载的瓦片
  const loadedTiles = vtuProvider.provider.tileFeatures.size;
  if (loadedTiles === 0) {
    console.warn('⚠️  还没有加载任何瓦片数据，请等待瓦片加载或移动到数据区域');
    return;
  }

  vtuProvider.provider.turfQueryFeaturesByPosition(lon, lat, Math.floor(level));

}, Cesium.ScreenSpaceEventType.LEFT_CLICK);



