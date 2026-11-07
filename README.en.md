# UBreadcrumb Breadcrumb

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Shows the hierarchy path to the current page.

- Category：Navigation
- Since：0.1.0
- Docs：[breadcrumb](../../../docs/en/components/breadcrumb.md)

## Install

```bash
pnpm add @uilo/kit-breadcrumb
```

Import styles：

```ts
import '@uilo/kit-breadcrumb/style.css';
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

| Slot   | Description            |
| ------ | ---------------------- |
| `item` | Custom item rendering. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
