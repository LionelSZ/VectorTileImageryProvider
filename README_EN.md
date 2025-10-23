# 🌍 Cesium PBF Loader

<div align="center">

[![npm version](https://img.shields.io/npm/v/cesium-pbf-loader.svg)](https://www.npmjs.com/package/cesium-pbf-loader)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/license-ISC-green.svg)](LICENSE)
[![Cesium](https://img.shields.io/badge/Cesium-%3E%3D1.110.0-brightgreen.svg)](https://cesium.com/)

A CesiumJS plugin for easily loading PBF (Protobuf Binary Format) vector tiles.

English | [简体中文](./README.md)

</div>

---

## ✨ Features

- 🚀 **High Performance Rendering** - Canvas 2D high-resolution rendering with 2x pixel ratio support
- 🎨 **Flexible Style Configuration** - Supports Mapbox Style-like style definitions
- 🗺️ **Multiple Coordinate Systems** - Supports both XYZ (Google/OSM) and TMS (Tile Map Service) coordinate systems
- 🎯 **Spatial Queries** - Efficient spatial queries based on Turf.js
- 📦 **TypeScript Support** - Complete type definitions for excellent developer experience
- 🔧 **Easy Integration** - Extends `UrlTemplateImageryProvider`, seamlessly integrates with Cesium
- 🎪 **Multi-layer Support** - Supports point, line, and polygon geometry types
- 🌐 **Open Standards** - Supports OpenMapTiles, Mapbox Vector Tiles (MVT), and other standard formats

---

## 📦 Installation

### Using npm

```bash
npm install cesium-pbf-loader
```

### Using yarn

```bash
yarn add cesium-pbf-loader
```

### Using pnpm

```bash
pnpm add cesium-pbf-loader
```

---

## 🚀 Quick Start

### Basic Usage

```typescript
import * as Cesium from "cesium";
import { VectorTileProvider } from "cesium-pbf-loader";

// Create Cesium Viewer
const viewer = new Cesium.Viewer("cesiumContainer");

// Create vector tile provider
const provider = new VectorTileProvider({
  url: "https://your-server.com/tiles/{z}/{x}/{y}.pbf",
  style: {
    layers: [
      {
        "source-layer": "water",
        type: "fill",
        paint: {
          "fill-color": "#0080ff",
          "fill-opacity": 0.5,
        },
      },
      {
        "source-layer": "roads",
        type: "line",
        paint: {
          "line-color": "#ff9e3f",
          "line-width": 2,
        },
      },
      {
        "source-layer": "buildings",
        type: "fill",
        paint: {
          "fill-color": "#999999",
          "fill-opacity": 0.8,
          "fill-outline-color": "#666666",
        },
      },
    ],
  },
  minimumLevel: 0,
  maximumLevel: 14,
  tileScheme: "xyz", // or 'tms'
});

// Add to Cesium
const imageryLayer = viewer.imageryLayers.addImageryProvider(provider);
```

---

## 📖 API Documentation

### VectorTileProvider

#### Constructor

```typescript
new VectorTileProvider(options: VectorTileProviderOptions)
```

#### Configuration Options (VectorTileProviderOptions)

| Parameter      | Type              | Required | Default | Description                                                    |
| -------------- | ----------------- | -------- | ------- | -------------------------------------------------------------- |
| `url`          | `string`          | ✅       | -       | Tile URL template, e.g., `https://example.com/{z}/{x}/{y}.pbf` |
| `style`        | `VectorTileStyle` | ✅       | -       | Vector tile style configuration                                |
| `minimumLevel` | `number`          | ❌       | `0`     | Minimum zoom level                                             |
| `maximumLevel` | `number`          | ❌       | `20`    | Maximum zoom level                                             |
| `tileScheme`   | `'xyz' \| 'tms'`  | ❌       | `'xyz'` | Tile coordinate system                                         |

#### Style Configuration (VectorTileStyle)

```typescript
interface VectorTileStyle {
  layers: LayerStyle[];
}

interface LayerStyle {
  "source-layer": string; // Layer name in PBF
  type?: "circle" | "line" | "fill"; // Geometry type
  paint?: CircleStyle | LineStyle | FillStyle; // Paint style
}
```

#### Style Types

**Circle Style (CircleStyle)**

```typescript
interface CircleStyle {
  "circle-radius"?: number; // Radius (pixels)
  "circle-color"?: string; // Fill color (supports hex, rgb, rgba)
  "circle-opacity"?: number; // Opacity (0-1)
}
```

**Line Style (LineStyle)**

```typescript
interface LineStyle {
  "line-color"?: string; // Line color
  "line-width"?: number; // Line width (pixels)
  "line-opacity"?: number; // Opacity (0-1)
}
```

**Fill Style (FillStyle)**

```typescript
interface FillStyle {
  "fill-color"?: string; // Fill color
  "fill-opacity"?: number; // Fill opacity (0-1)
  "fill-outline-color"?: string; // Outline color
}
```

#### Methods

##### requestImage()

```typescript
requestImage(x: number, y: number, level: number): Promise<HTMLCanvasElement>
```

Requests and renders the specified tile. This method is called automatically by Cesium.

##### drawTile()

```typescript
drawTile(tile: VectorTile, z: number, x: number, y: number): HTMLCanvasElement
```

Draws a PBF vector tile to Canvas.

##### turfQueryFeaturesByPosition()

```typescript
turfQueryFeaturesByPosition(lon: number, lat: number, level: number): FeatureHit[]
```

Queries features by longitude and latitude.

**Parameters:**

- `lon` - Longitude
- `lat` - Latitude
- `level` - Zoom level

**Returns:**

- `FeatureHit[]` - Array of hit features

**Example:**

```typescript
// Add click event to query features
const handler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
handler.setInputAction((movement) => {
  const cartesian = viewer.camera.pickEllipsoid(
    movement.position,
    viewer.scene.globe.ellipsoid
  );

  if (cartesian) {
    const cartographic = Cesium.Cartographic.fromCartesian(cartesian);
    const lon = Cesium.Math.toDegrees(cartographic.longitude);
    const lat = Cesium.Math.toDegrees(cartographic.latitude);
    const level = Math.round(viewer.camera.positionCartographic.height / 50000);

    // Query features
    const features = provider.turfQueryFeaturesByPosition(lon, lat, level);

    if (features.length > 0) {
      console.log("Found features:", features);
      // Process query results
      features.forEach((feature) => {
        console.log("Layer:", feature.layerName);
        console.log("Properties:", feature.properties);
      });
    }
  }
}, Cesium.ScreenSpaceEventType.LEFT_CLICK);
```

---

## 🎨 Style Configuration Examples

### Complete Example

```typescript
const style = {
  layers: [
    // Water (polygon)
    {
      "source-layer": "water",
      type: "fill",
      paint: {
        "fill-color": "#0080ff",
        "fill-opacity": 0.5,
      },
    },
    // Roads (line)
    {
      "source-layer": "transportation",
      type: "line",
      paint: {
        "line-color": "#ff9e3f",
        "line-width": 2,
      },
    },
    // Buildings (polygon + outline)
    {
      "source-layer": "building",
      type: "fill",
      paint: {
        "fill-color": "#999999",
        "fill-opacity": 0.8,
        "fill-outline-color": "#666666",
      },
    },
    // Points of Interest (point)
    {
      "source-layer": "poi",
      type: "circle",
      paint: {
        "circle-radius": 4,
        "circle-color": "#ff0000",
        "circle-opacity": 0.8,
      },
    },
  ],
};
```

---

## 🗺️ Coordinate System Explanation

### XYZ (Google/OSM Standard)

```
Y = 0 at the north (top)
Y = 2^z - 1 at the south (bottom)
```

Used by: Google Maps, OpenStreetMap, Mapbox, etc.

### TMS (Tile Map Service)

```
Y = 0 at the south (bottom)
Y = 2^z - 1 at the north (top)
```

Used by: Tippecanoe, GeoServer, etc.

**Usage Example:**

```typescript
// TMS coordinate system
const provider = new VectorTileProvider({
  url: "https://your-tms-server.com/tiles/{z}/{x}/{y}.pbf",
  tileScheme: "tms", // Specify TMS
  style: {
    /* ... */
  },
});
```

---

## 🛠️ Development Guide

### Clone Repository

```bash
git clone https://github.com/LionelSZ/VectorTileImageryProvider.git
cd VectorTileImageryProvider
```

### Install Dependencies

```bash
npm install
```

### Build

```bash
npm run build
```

Build output is in the `dist/` directory:

- `dist/index.es.js` - ES Module format
- `dist/index.umd.js` - UMD format
- `dist/index.d.ts` - TypeScript type definitions

### Run Examples

```bash
# Start development server
npm run dev
```

Then visit `http://localhost:5173/examples/` to view examples.

### Test

```bash
npm run test
```

---

## 📁 Project Structure

```
VectorTileImageryProvider/
├── src/
│   ├── CesiumPbfLayer.ts      # Core class
│   ├── types.d.ts             # Type definitions
│   ├── index.ts               # Entry file
│   └── utils/
│       ├── index.ts           # Utility functions
│       └── parser.ts          # PBF parser
├── examples/
│   ├── index.html             # Example page
│   └── main.js                # Example code
├── dist/                      # Build output
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork this repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [CesiumJS](https://cesium.com/) - Excellent 3D earth visualization library
- [@mapbox/vector-tile](https://github.com/mapbox/vector-tile-js) - PBF vector tile parsing
- [Turf.js](https://turfjs.org/) - Geospatial analysis toolkit
- [OpenMapTiles](https://openmaptiles.org/) - Open-source vector tile standard

---

## 📮 Contact

- Author: **LionelSZ**
- GitHub: [@LionelSZ](https://github.com/LionelSZ)
- Issues: [Issues](https://github.com/LionelSZ/VectorTileImageryProvider/issues)

---

## 🔗 Related Links

- [Cesium Official Documentation](https://cesium.com/docs/)
- [Mapbox Vector Tile Spec](https://github.com/mapbox/vector-tile-spec)
- [OpenMapTiles Schema](https://openmaptiles.org/schema/)
- [Turf.js Documentation](https://turfjs.org/docs/)

---

<div align="center">

**If this project helps you, please give it a ⭐️ Star!**

Made with ❤️ by [LionelSZ](https://github.com/LionelSZ)

</div>
