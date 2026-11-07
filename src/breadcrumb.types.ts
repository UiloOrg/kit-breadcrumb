/** 面包屑项。 */
export interface BreadcrumbItem {
  /** 可见文本。 */
  label: string;
  /** 跳转地址；最后一项通常省略。 */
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
}
