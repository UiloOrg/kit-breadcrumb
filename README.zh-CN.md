<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UBreadcrumb 面包屑

[English](https://github.com/UiloOrg/kit-breadcrumb/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

展示当前页面的层级路径。

- 分类：导航
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-breadcrumb](https://github.com/UiloOrg/kit-breadcrumb)
- 文档：[uiloorg.github.io/kit/zh-CN/components/breadcrumb](https://uiloorg.github.io/kit/zh-CN/components/breadcrumb)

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
  <div class="example-stack">
    <UBreadcrumb :items="items" label="面包屑" />
    <UBreadcrumb :items="items" label="图标与自定义分隔符">
      <template #icon="{ index }">
        <span v-if="index === 0" class="crumb-icon" aria-hidden="true" />
      </template>
      <template #separator="{ index }">{{ index === 0 ? '›' : '/' }}</template>
    </UBreadcrumb>
  </div>
</template>

<style scoped>
.example-stack {
  display: grid;
  gap: var(--uilo-space-4);
}

.crumb-icon {
  display: inline-block;
  width: var(--uilo-size-8);
  height: var(--uilo-size-8);
  background: var(--uilo-color-action-primary);
  border-radius: var(--uilo-radius-full);
}
</style>
```

## API

### 属性

| 属性         | 类型               | 默认值 | 说明         |
| ------------ | ------------------ | ------ | ------------ |
| `items?`     | `BreadcrumbItem[]` | `[]`   | 路径项。     |
| `separator?` | `string`           | `'/'`  | 分隔符。     |
| `label?`     | `string`           | `''`   | 可访问名称。 |

### 事件

| 事件       | 参数                                        | 说明               |
| ---------- | ------------------------------------------- | ------------------ |
| `navigate` | `[item: BreadcrumbItem, event: MouseEvent]` | 点击路径项时触发。 |

### 插槽

| 插槽        | 参数                                                         | 说明           |
| ----------- | ------------------------------------------------------------ | -------------- |
| `item`      | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | 自定义项渲染。 |
| `icon`      | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | 项图标。       |
| `separator` | `item: BreadcrumbItem`<br>`index: number`                    | 自定义分隔符。 |

### 类型定义

#### `BreadcrumbItem`

面包屑项。

| 字段    | 类型     | 默认值 | 说明                         |
| ------- | -------- | ------ | ---------------------------- |
| `label` | `string` | `—`    | 可见文本。                   |
| `href?` | `string` | `—`    | 跳转地址；最后一项通常省略。 |
