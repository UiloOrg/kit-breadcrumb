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
