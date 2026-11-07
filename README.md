# UBreadcrumb 面包屑

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

展示当前页面的层级路径。

- 分类：导航
- 起始版本：0.1.0
- 文档：[breadcrumb](../../../docs/components/breadcrumb.md)

## 安装

```bash
pnpm add @uilo/kit-breadcrumb
```

按需引入样式：

```ts
import '@uilo/kit-breadcrumb/style.css';
```

## 使用

```vue
<script setup lang="ts">
import { UBreadcrumb } from '@uilo/kit-breadcrumb';

const items = [{ label: '首页', href: '/' }, { label: '应用', href: '/apps' }, { label: '详情' }];
</script>

<template>
  <UBreadcrumb :items="items" label="面包屑" />
</template>
```

## API

### 属性

| 属性         | 类型               | 默认值 | 说明         |
| ------------ | ------------------ | ------ | ------------ |
| `items?`     | `BreadcrumbItem[]` | `—`    | 路径项。     |
| `separator?` | `string`           | `'/'`  | 分隔符。     |
| `label?`     | `string`           | `—`    | 可访问名称。 |

### 事件

| 事件       | 参数                                        | 说明               |
| ---------- | ------------------------------------------- | ------------------ |
| `navigate` | `[item: BreadcrumbItem, event: MouseEvent]` | 点击路径项时触发。 |

### 插槽

| 插槽   | 说明           |
| ------ | -------------- |
| `item` | 自定义项渲染。 |

## 示例

- `BasicDemo.vue`：基础用法
