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
    await wrapper.find('a').trigger('click');
    expect(wrapper.emitted('navigate')?.[0]?.[0]).toEqual(items[0]);
  });
});
