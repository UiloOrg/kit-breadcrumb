<script setup lang="ts">
import { ref } from 'vue';

import { UBreadcrumb, type BreadcrumbItem } from '@uilo/kit-breadcrumb';

const navigated = ref('');
const staleNavigated = ref(0);
const items: BreadcrumbItem[] = [
  { label: '首页', href: '#home' },
  { label: '文档', href: '#docs' },
  { label: '详情' },
];
const staleItem: BreadcrumbItem = { label: '失效链接', href: '#stale' };
const staleItems: BreadcrumbItem[] = [staleItem, { label: '末级' }];

const onNavigate = (item: BreadcrumbItem): void => {
  navigated.value = item.label;
};

const onStaleNavigate = (): void => {
  staleNavigated.value += 1;
};

const clearStaleHref = (): void => {
  staleItem.href = '';
};
</script>

<template>
  <section id="coverage-breadcrumb">
    <section id="coverage-breadcrumb-normal">
      <UBreadcrumb :items="items" label="覆盖率路径" @navigate="onNavigate" />
    </section>
    <section id="coverage-breadcrumb-stale" @click.capture="clearStaleHref">
      <UBreadcrumb :items="staleItems" label="失效路径" @navigate="onStaleNavigate" />
    </section>
    <p id="coverage-breadcrumb-log">导航={{ navigated }}｜失效={{ staleNavigated }}</p>
  </section>
</template>
