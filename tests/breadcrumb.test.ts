import { mount } from '@vue/test-utils';
import { describe, expect, it } from 'vitest';

import { UBreadcrumb } from '../src';

const items = [{ label: '首页', href: '/' }, { label: '详情' }];

describe('UBreadcrumb', () => {
  it('最后一项标记当前页', () => {
    const wrapper = mount(UBreadcrumb, { props: { items } });
    expect(wrapper.find('[aria-current="page"]').text()).toBe('详情');
  });

  it('点击上游项触发导航', async () => {
    const wrapper = mount(UBreadcrumb, { props: { items } });
    const anchor = wrapper.find('a');
    anchor.element.addEventListener('click', (event) => event.preventDefault());
    await anchor.trigger('click');
    expect(wrapper.emitted('navigate')?.[0]?.[0]).toEqual(items[0]);
  });

  it('链接地址失效后点击阻止默认跳转且不触发导航', () => {
    const mutableItems: { label: string; href?: string }[] = [
      { label: '首页', href: '/' },
      { label: '详情' },
    ];
    const wrapper = mount(UBreadcrumb, { props: { items: mutableItems } });
    const anchor = wrapper.find('a');
    const event = new MouseEvent('click', { bubbles: true, cancelable: true });

    mutableItems[0]!.href = undefined;
    anchor.element.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(wrapper.emitted('navigate')).toBeUndefined();
  });

  it('支持项图标与逐项分隔符', () => {
    const wrapper = mount(UBreadcrumb, {
      props: { items: [...items, { label: '编辑' }], separator: '/' },
      slots: {
        icon: ({ index }: { index: number }) => (index === 0 ? '⌂' : ''),
        separator: ({ index }: { index: number }) => (index === 0 ? '›' : '/'),
      },
    });
    expect(wrapper.find('.u-breadcrumb__icon').text()).toBe('⌂');
    expect(wrapper.findAll('.u-breadcrumb__separator')[0]!.text()).toBe('›');
    expect(wrapper.findAll('.u-breadcrumb__separator')[1]!.text()).toBe('/');
  });
});
