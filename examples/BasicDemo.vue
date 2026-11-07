<script setup lang="ts">
import { UBreadcrumb } from '@uilo/kit-breadcrumb';

const items = [{ label: '首页', href: '/' }, { label: '应用', href: '/apps' }, { label: '详情' }];
</script>

<template>
  <UBreadcrumb :items="items" label="面包屑" />
</template>
