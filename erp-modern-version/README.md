# 仓库成本管理 · V10.0

独立原型：`/erp-modern-v1/index.html`、`/erp-modern-v1/fees.html`。
构建命令：`node build-erp-modern.cjs`。

此版本基于 V9.15 复制后独立维护，采用浅色工作台界面；原 `erp-piece-version` 源码和 `docs/erp-piece-v1` 发布目录不被新构建器写入。配置使用独立存储键 `billing-modern-v10`，与原版本互不覆盖。

业务逻辑沿用原版：拣货按单件实重与件数计费；打包固定三种件型，在重量区间内维护件量阶梯及每件单价；贴标支持三种类型。费用统计沿用原数据及权限逻辑。

标注默认关闭，顶部入口可以开启。内置编号点、分类筛选、双向定位和独立滚动抽屉。

已检查：新增重量区间与件量阶梯、保存并重开、贴标多类型维护、费用单据抽屉、标注开关及定位、1100px 桌面布局。计费测试：`node --test erp-modern-version/piece-model.test.mjs`。

视觉参考：Ant Design 企业产品规范、shadcn/ui dashboard / sidebar。
