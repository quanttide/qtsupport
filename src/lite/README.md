# qtsupport-lite

量潮客户支持中心的**轻端**——手机上的那一侧：一个搜索框、一份解决方案列表，查得到就展开，查不到就告诉客户这题还没沉淀。

货架上的轻端，与 `src/site`（完整门户）同属对外一侧；数据是同一份档案的投影，单一事实源在领域仓 `data/profile`（去重后的问答库）。

## 开发

```bash
npm install
npm test        # vitest
npm run lint    # eslint
npm run build   # tsc -b && vite build
```

## 发布

`lite/*` tag → `.github/workflows/deploy-lite.yml` → Terraform（桶 / CDN / DNS）→ 构建 → 上传 OSS → 刷 CDN。

- 线上：<https://lite.support.quanttide.com>
- 桶：`qtsupport-lite`；IaC 见 `manifests/terraform/lite.tf`
- 证书：`lite.support.quanttide.com` 是三层子域，`*.quanttide.com` 泛域名不覆盖，须 acme.sh 单域名证书

## 数据

`src/data/solutions.ts` 照抄档案条目（`id / title / business / content`）。条目增删先改档案，再同步本文件，不在此处发明第二套写法。
