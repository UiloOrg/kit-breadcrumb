# UBreadcrumb 面包屑

[English](https://github.com/UiloOrg/kit-breadcrumb/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

展示当前页面的层级路径。

- 分类：导航
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-breadcrumb](https://github.com/UiloOrg/kit-breadcrumb)
- 文档：[uilo.dev/zh-CN/components/breadcrumb](https://uilo.dev/zh-CN/components/breadcrumb)

## 安装

```bash
pnpm add @uilo/kit-breadcrumb
```

## 使用

```ts
import { UBreadcrumb } from '@uilo/kit-breadcrumb';
```

## 示例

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

| 插槽   | 参数                                                         | 说明           |
| ------ | ------------------------------------------------------------ | -------------- |
| `item` | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | 自定义项渲染。 |

### 类型定义

#### `BreadcrumbItem`

面包屑项。

| 字段    | 类型     | 默认值 | 说明                         |
| ------- | -------- | ------ | ---------------------------- |
| `label` | `string` | `—`    | 可见文本。                   |
| `href?` | `string` | `—`    | 跳转地址；最后一项通常省略。 |
