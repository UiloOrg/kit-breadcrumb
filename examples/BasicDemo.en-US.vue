<script setup lang="ts">
import { UBreadcrumb } from '@uilo/kit-breadcrumb';

const items = [{ label: 'Home', href: '/' }, { label: 'Apps', href: '/apps' }, { label: 'Detail' }];
</script>

<template>
  <UBreadcrumb :items="items" label="Breadcrumb" />
</template>
