# 量潮客户支持官网 (`qtsupport`)

量潮客户支持领域的对外门户——货架。用户是外部客户：只摆已确认的成品（解决方案、常见问题、案例），客户在这里取用、把新问题提进来。资产不在这一侧生产，生产在 `qtcloud-support`（库存）。

## 仓库目录

```
qtsupport/
├── .github/workflows/   # CI/CD：deploy-site.yml / deploy-lite.yml（site/* · lite/* tag → 构建 + Terraform + 上传 OSS + 刷新 CDN）
├── manifests/terraform/ # IaC：OSS 桶 + CDN + DNS（support.quanttide.com / lite.support.quanttide.com）
└── src/
    ├── site/            # 对外门户（React + Vite）
    ├── lite/            # 客户轻端（React + Vite，手机上的搜索与解决方案列表）
    └── studio/          # 客户侧前台原型（Flutter Web：提交工单 / 我的工单）
```

## 发布

按 scope 打 tag 触发对应流水线，构建 → OSS 桶 → CDN：

| tag | 工作流 | 桶 / CDN |
|---|---|---|
| `site/*` | `deploy-site.yml` | `qtsupport-site` / `support.quanttide.com` |
| `lite/*` | `deploy-lite.yml` | `qtsupport-lite` / `lite.support.quanttide.com` |

版本号由用户定。

## 线上站点

- 门户：<https://support.quanttide.com>
- 轻端：<https://lite.support.quanttide.com>

## 关联

- 领域第二大脑：`quanttide-support`（客户支持）
- 应用：`qtcloud-support`（客户支持云——内部工作台，库存）。两个仓库同挂领域仓 `apps/`，互不嵌套。
