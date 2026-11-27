# UBreadcrumb Breadcrumb

English | [简体中文](https://github.com/UiloOrg/kit-breadcrumb/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Shows the hierarchy path to the current page.

- Category：Navigation
- Since：0.1.0
- Repository：[UiloOrg/kit-breadcrumb](https://github.com/UiloOrg/kit-breadcrumb)
- Documentation：[uilo.dev/components/breadcrumb](https://uilo.dev/components/breadcrumb)

## Install

```bash
pnpm add @uilo/kit-breadcrumb
```

## Usage

```ts
import { UBreadcrumb } from '@uilo/kit-breadcrumb';
```

## Examples

```vue
<script setup lang="ts">
import { UBreadcrumb } from '@uilo/kit-breadcrumb';

const items = [{ label: 'Home', href: '/' }, { label: 'Apps', href: '/apps' }, { label: 'Detail' }];
</script>

<template>
  <UBreadcrumb :items="items" label="Breadcrumb" />
</template>
```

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

Breadcrumb item.

| Field   | Type     | Default | Description                                   |
| ------- | -------- | ------- | --------------------------------------------- |
| `label` | `string` | `—`     | Visible text.                                 |
| `href?` | `string` | `—`     | Target URL; usually omitted on the last item. |
