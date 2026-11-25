# UBreadcrumb Breadcrumb

English | [简体中文](https://github.com/UiloOrg/kit-breadcrumb/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Shows the hierarchy path to the current page.

- Category：Navigation
- Since：0.1.0
- Repository：[UiloOrg/kit-breadcrumb](https://github.com/UiloOrg/kit-breadcrumb)

## Install

```bash
pnpm add @uilo/kit-breadcrumb
```

## Usage

```vue
<script setup lang="ts">
import { UBreadcrumb } from '@uilo/kit-breadcrumb';

const items = [{ label: 'Home', href: '/' }, { label: 'Apps', href: '/apps' }, { label: 'Detail' }];
</script>

<template>
  <UBreadcrumb :items="items" label="Breadcrumb" />
</template>
```

## Examples

- `BasicDemo.en-US.vue`: Basic usage

## API

### Props

| Prop         | Type               | Default | Description      |
| ------------ | ------------------ | ------- | ---------------- |
| `items?`     | `BreadcrumbItem[]` | `—`     | Path items.      |
| `separator?` | `string`           | `'/'`   | Separator.       |
| `label?`     | `string`           | `—`     | Accessible name. |

### Events

| Event      | Payload                                     | Description                      |
| ---------- | ------------------------------------------- | -------------------------------- |
| `navigate` | `[item: BreadcrumbItem, event: MouseEvent]` | Emitted when an item is clicked. |

### Slots

| Slot   | Payload                                                      | Description            |
| ------ | ------------------------------------------------------------ | ---------------------- |
| `item` | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | Custom item rendering. |

### Type definitions

#### `BreadcrumbItem`

面包屑项。

| Field   | Type     | Default | Description                  |
| ------- | -------- | ------- | ---------------------------- |
| `label` | `string` | `—`     | 可见文本。                   |
| `href?` | `string` | `—`     | 跳转地址；最后一项通常省略。 |
