<script lang="ts">
/**
 * 面包屑项。
 * @en Breadcrumb item.
 */
export interface BreadcrumbItem {
  /**
   * 可见文本。
   * @en Visible text.
   */
  label: string;
  /**
   * 跳转地址；最后一项通常省略。
   * @en Target URL; usually omitted on the last item.
   */
  href?: string;
}

/** 面包屑属性。 */
export interface Props {
  /** 路径项。 */
  items?: BreadcrumbItem[];
  /**
   * 分隔符。
   * @default '/'
   */
  separator?: string;
  /** 可访问名称。 */
  label?: string;
}

/** 面包屑事件。 */
export interface Emits {
  /** 点击路径项时触发。 */
  navigate: [item: BreadcrumbItem, event: MouseEvent];
}

/** 面包屑插槽。 */
export interface Slots {
  /** 自定义项渲染。 */
  item: (props: { item: BreadcrumbItem; index: number; last: boolean }) => unknown;
  /** 项图标。 */
  icon: (props: { item: BreadcrumbItem; index: number; last: boolean }) => unknown;
  /** 自定义分隔符。 */
  separator: (props: { item: BreadcrumbItem; index: number }) => unknown;
}
</script>

<script setup lang="ts">
import { useComponentProps } from '@uilo/kit-config';
import { computed } from 'vue';

const rawProps = withDefaults(defineProps<Props>(), {
  items: () => [],
  separator: '/',
  label: '',
});
const emit = defineEmits<Emits>();
const props = useComponentProps('UBreadcrumb', rawProps);
defineSlots<Slots>();

const list = computed(() => props.items ?? []);

const onClick = (item: BreadcrumbItem, event: MouseEvent): void => {
  if (!item.href) {
    event.preventDefault();
    return;
  }
  emit('navigate', item, event);
};
</script>

<template>
  <nav class="u-breadcrumb" v-bind="label ? { 'aria-label': label } : {}">
    <ol class="u-breadcrumb__list">
      <li v-for="(item, index) in list" :key="`${item.label}-${index}`" class="u-breadcrumb__item">
        <slot name="item" :item="item" :index="index" :last="index === list.length - 1">
          <span v-if="$slots.icon" class="u-breadcrumb__icon">
            <slot name="icon" :item="item" :index="index" :last="index === list.length - 1" />
          </span>
          <a
            v-if="item.href && index < list.length - 1"
            class="u-breadcrumb__link"
            :href="item.href"
            @click="onClick(item, $event)"
          >
            {{ item.label }}
          </a>
          <span
            v-else
            class="u-breadcrumb__current"
            :aria-current="index === list.length - 1 ? 'page' : undefined"
          >
            {{ item.label }}
          </span>
        </slot>
        <span v-if="index < list.length - 1" class="u-breadcrumb__separator" aria-hidden="true">
          <slot name="separator" :item="item" :index="index">{{ separator }}</slot>
        </span>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.u-breadcrumb__list {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--uilo-space-1);
  margin: 0;
  padding: 0;
  list-style: none;
}

.u-breadcrumb__item {
  display: inline-flex;
  align-items: center;
  gap: var(--uilo-space-1);
  font-size: var(--uilo-font-size-13);
}

.u-breadcrumb__icon {
  display: inline-flex;
  align-items: center;
  color: var(--uilo-color-text-muted);
}

.u-breadcrumb__link {
  display: inline-flex;
  align-items: center;
  min-height: max(var(--uilo-size-24), var(--uilo-control-height-touch-min));
  color: var(--uilo-color-text-secondary);
  text-decoration: none;
}

@media (hover: hover) and (pointer: fine) {
  .u-breadcrumb__link:hover {
    color: var(--uilo-color-action-primary);
  }
}

.u-breadcrumb__current {
  color: var(--uilo-color-text-primary);
}

.u-breadcrumb__separator {
  color: var(--uilo-color-text-disabled);
}
</style>
