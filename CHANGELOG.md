# 更新日志 / Changelog

所有值得注意的项目变更都将记录在此文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
并且本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

---

## [1.0.0] - 2024-01-XX

### ✨ 新增 (Added)

- 🎉 首次发布
- ✅ 支持加载 PBF 矢量瓦片
- ✅ 支持 Mapbox Style 风格的样式配置
- ✅ 支持 XYZ 和 TMS 两种坐标系
- ✅ 支持点、线、面三种几何类型的渲染
- ✅ 基于 Turf.js 的空间查询功能
- ✅ Canvas 2D 高分辨率渲染（2x 像素比）
- ✅ 完整的 TypeScript 类型定义
- ✅ 支持多图层配置
- ✅ 支持带洞的多边形渲染

### 🎨 样式特性 (Style Features)

- ✅ 点样式：半径、颜色、透明度
- ✅ 线样式：颜色、宽度、透明度、圆角连接
- ✅ 面样式：颜色、透明度、轮廓色

### 🔧 技术特性 (Technical Features)

- ✅ 继承自 `Cesium.UrlTemplateImageryProvider`
- ✅ 使用 Vite 构建
- ✅ 支持 ES Module 和 UMD 格式
- ✅ 使用 `@mapbox/vector-tile` 解析 PBF
- ✅ 使用 `@turf/turf` 进行空间分析

### 📦 构建产物 (Build Output)

- ✅ `dist/index.es.js` - ES Module 格式
- ✅ `dist/index.umd.js` - UMD 格式
- ✅ `dist/index.d.ts` - TypeScript 类型定义

### 📖 文档 (Documentation)

- ✅ 完整的中文 README
- ✅ 完整的英文 README
- ✅ API 文档
- ✅ 使用示例
- ✅ 开发指南

### 🐛 已知问题 (Known Issues)

暂无

---

## 计划中的功能 (Planned Features)

### [未来版本]

#### 待添加 (To Add)

- 🔜 支持更多样式属性（虚线、渐变等）
- 🔜 支持文本标注渲染
- 🔜 支持图标/符号渲染
- 🔜 支持数据驱动样式（基于属性动态样式）
- 🔜 支持过滤器表达式
- 🔜 支持图层顺序控制
- 🔜 支持动画效果
- 🔜 性能优化：WebWorker 支持
- 🔜 性能优化：瓦片缓存策略
- 🔜 支持 GeoJSON 格式
- 🔜 支持 3D 挤出（建筑物高度）
- 🔜 更多单元测试

#### 改进计划 (Improvements)

- 🔜 优化大数据量渲染性能
- 🔜 优化内存占用
- 🔜 改进空间查询精度
- 🔜 增强错误处理和日志
- 🔜 支持更多坐标系统

---

## 版本说明 (Version Notes)

### 版本命名规则

- **主版本号 (Major)**：不兼容的 API 变更
- **次版本号 (Minor)**：向下兼容的功能新增
- **修订号 (Patch)**：向下兼容的问题修正

### 发布周期

- 🔴 **Major 版本**：根据需要发布
- 🟡 **Minor 版本**：每 1-2 个月发布
- 🟢 **Patch 版本**：根据 bug 修复需要随时发布

---

## 贡献指南 (Contributing)

我们欢迎所有形式的贡献！包括但不限于：

- 🐛 Bug 修复
- ✨ 新功能
- 📖 文档改进
- 🧪 测试用例
- 💡 建议和反馈

请查看 [README.md](README.md) 了解更多贡献指南。

---

## 链接 (Links)

- [GitHub Repository](https://github.com/LionelSZ/VectorTileImageryProvider)
- [Issues](https://github.com/LionelSZ/VectorTileImageryProvider/issues)
- [Pull Requests](https://github.com/LionelSZ/VectorTileImageryProvider/pulls)

---

**感谢所有贡献者！** 🙏
