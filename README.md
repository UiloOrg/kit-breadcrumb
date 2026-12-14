<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/uilo-kit-lockup-dark.svg" />
    <img src="./assets/uilo-kit-lockup.svg" alt="Uilo Kit" width="168" />
  </picture>
</p>

# UBreadcrumb Breadcrumb

English | [简体中文](https://github.com/UiloOrg/kit-breadcrumb/blob/main/README.zh-CN.md)

> Auto-generated. Edit TSDoc in the component `<script>` block, copy in `src/i18n/*.json`, or `uilo` in `package.json`, then run `pnpm docs:gen`.

Shows the hierarchy path to the current page.

- Category: Navigation
- Since: 0.1.0
- Repository: [UiloOrg/kit-breadcrumb](https://github.com/UiloOrg/kit-breadcrumb)
- Documentation: [uiloorg.github.io/kit/components/breadcrumb](https://uiloorg.github.io/kit/components/breadcrumb)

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
  <div class="example-stack">
    <UBreadcrumb :items="items" label="Breadcrumb" />
    <UBreadcrumb :items="items" label="Icon and custom separator">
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

### Props

| Prop         | Type               | Default | Description      |
| ------------ | ------------------ | ------- | ---------------- |
| `items?`     | `BreadcrumbItem[]` | `[]`    | Path items.      |
| `separator?` | `string`           | `'/'`   | Separator.       |
| `label?`     | `string`           | `''`    | Accessible name. |

### Events

| Event      | Payload                                     | Description                      |
| ---------- | ------------------------------------------- | -------------------------------- |
| `navigate` | `[item: BreadcrumbItem, event: MouseEvent]` | Emitted when an item is clicked. |

### Slots

| Slot        | Payload                                                      | Description            |
| ----------- | ------------------------------------------------------------ | ---------------------- |
| `item`      | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | Custom item rendering. |
| `icon`      | `item: BreadcrumbItem`<br>`index: number`<br>`last: boolean` | Item icon.             |
| `separator` | `item: BreadcrumbItem`<br>`index: number`                    | Custom separator.      |

### Type definitions

#### `BreadcrumbItem`

Breadcrumb item.

| Field   | Type     | Default | Description                                   |
| ------- | -------- | ------- | --------------------------------------------- |
| `label` | `string` | `—`     | Visible text.                                 |
| `href?` | `string` | `—`     | Target URL; usually omitted on the last item. |
