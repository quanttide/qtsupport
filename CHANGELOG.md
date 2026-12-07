# CHANGELOG

## [Unreleased]

### Added
- `src/lite` 客户轻端首版（`lite/v0.1.0`，lite.support.quanttide.com）：搜索框 + 解决方案列表 + 未命中空态；骨架照 `src/site`，数据取档案投影
- `manifests/terraform/lite.tf` 与 `.github/workflows/deploy-lite.yml`：桶 `qtsupport-lite` + CDN + DNS，`lite/*` tag 发布

### Changed
- 定位改为「货架」：本仓是对外门户，用户是外部客户，资产生产在 `qtcloud-support`（库存）；`README` 目录补 `src/studio`，修正与 `qtcloud-support` 的挂载关系描述- `src/site` 删除自编内容（更多支持方式渠道卡、假搜索框、热门方案称号、详情页引流块、顶栏三平台导航、页脚提示），仅保留业务-问题结构；更名「量潮客户支持中心」；种子数据加业务线字段
- `src/site` 解决方案种子数据同步档案现况：六条旧条目下线（内部指引/过时制度/售卖与招聘内容），仅存「官网课程的资料怎么获取」（源自 data/profile 去重问答库）

### Added
- `CONTRIBUTING.md` 新增：提交规则从 `AGENTS.md` 分解而来；`AGENTS.md` 收敛为指向领域仓与本仓 CONTRIBUTING 的指引
- `src/studio`：客户提交工单前台（Flutter Web）——侧边导航（提交工单 / 我的工单），种子工单在 `assets/data`（journal 案例快照 × 3）

## [0.0.1] - 2026-09-01

### Added
- 初始版本：`src/site` 客户支持门户（React + Vite，对齐 support.apple.com 风格）
- `manifests/terraform`：support.quanttide.com 基础设施（OSS + CDN + DNS）
- `.github/workflows/deploy-site.yml`：site/* tag 自动部署
