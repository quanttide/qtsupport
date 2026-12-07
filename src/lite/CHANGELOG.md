# CHANGELOG

## [0.1.0] - 2026-12-07

### Added

- 客户支持轻端首版：搜索框 + 解决方案列表 + 展开正文，未命中给空态（提示问题尚未沉淀）；数据取档案投影 `src/data/solutions.ts`
- 部署链路：`lite/*` tag → `.github/workflows/deploy-lite.yml`（Terraform 建桶 / CDN / DNS → npm ci + vite build → 上传 OSS → 刷 CDN），域名 `lite.support.quanttide.com`
- 骨架照 `src/site` 的 React + Vite + TypeScript 配置；`npm test` 3 例、`npm run lint`、`npm run build` 通过
