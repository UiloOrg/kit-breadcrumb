import type {
  Props as UBreadcrumbProps,
  Emits as UBreadcrumbEmits,
  Slots as UBreadcrumbSlots,
} from './UBreadcrumb.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UBreadcrumb?: UiloComponentDefault<UBreadcrumbProps, UBreadcrumbEmits, UBreadcrumbSlots>;
  }
}
