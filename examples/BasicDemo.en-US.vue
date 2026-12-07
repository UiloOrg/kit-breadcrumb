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
