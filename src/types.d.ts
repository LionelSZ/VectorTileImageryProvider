// 瓦片坐标系类型
export type TileScheme = 'xyz' | 'tms';

// 点样式
export interface CircleStyle {
  'circle-radius'?: number;
  'circle-color'?: string;
  'circle-opacity'?: number;
}

// 线样式
export interface LineStyle {
  'line-color'?: string;
  'line-width'?: number;
  'line-opacity'?: number;
}

// 面样式
export interface FillStyle {
  'fill-color'?: string;
  'fill-opacity'?: number;
  'fill-outline-color'?: string;
}

// 图层样式配置
export interface LayerStyle {
  'source-layer': string;
  type?: 'circle' | 'line' | 'fill';
  paint?: CircleStyle | LineStyle | FillStyle;
}

// 矢量瓦片样式
export interface VectorTileStyle {
  layers: LayerStyle[];
}

// 矢量瓦片提供者配置选项
export interface VectorTileProviderOptions {
  url: string;                          // 瓦片 URL 模板，如：'http://example.com/{z}/{x}/{y}.pbf'
  style: VectorTileStyle;               // 样式配置
  minimumLevel?: number;                // 最小缩放级别，默认 0
  maximumLevel?: number;                // 最大缩放级别，默认 20
  tileScheme?: TileScheme;              // 瓦片坐标系，默认 'xyz'
}

// 要素几何类型
export type FeatureGeometryType = 1 | 2 | 3; // 1: 点, 2: 线, 3: 面

// 要素数据
export interface FeatureData {
  type: FeatureGeometryType;
  layerName: string;
  properties: Record<string, any>;
  geometry: Array<Array<{ x: number; y: number }>>;
  extent: number;
  style: LayerStyle;
  boundsBox: [number, number, number, number]; // [西经, 南纬, 东经, 北纬]
}

// 瓦片要素数据
export interface TileFeatureData {
  features: FeatureData[];
  tileSize: number;
}

// 查询命中结果
export interface FeatureHit extends FeatureData {
  tile: string; // 瓦片键，格式: "z/x/y"
}
