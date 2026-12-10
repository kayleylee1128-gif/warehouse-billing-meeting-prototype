# 按件计费原型 V9.0

独立地址：`/erp-piece-v1/index.html`。构建：`node build-erp-piece.cjs`。

拣货：单件实重 → 每件单价。
打包：订单件型 → 单件实重 → 每件单价。
费用均为实际件数 × 命中每件单价。

新存储键 `billing-piece-v1` 不读取或修改旧版配置。首次配置价格留空，不能从旧组合价格自动转换。

原型 V8.15 发布目录 `docs/erp-v8` 保持不变；文件快照在 `docs/archive/erp-v8-20261210`，包含 SHA256 清单。不得使用新构建器覆盖旧目录。

页面默认开启原型标注。计费边界测试：`node --test erp-piece-version/piece-model.test.mjs`。
