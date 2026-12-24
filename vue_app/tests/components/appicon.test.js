import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import AppIcon from '../../src/components/AppIcon.vue'; // apna exact path dalein

describe('AppIcon.vue', () => {
  it('renders a stroke icon correctly', () => {
    const wrapper = mount(AppIcon, {
      props: { name: 'search' }
    });

    const svg = wrapper.find('svg');
    const paths = wrapper.findAll('path');


    // Assertions
    expect(svg.exists()).toBe(true);
    expect(svg.attributes('fill')).toBe('none');
    expect(svg.attributes('stroke')).toBe('currentColor');
    expect(svg.attributes('stroke-width')).toBe('2');
    expect(svg.attributes('stroke-linecap')).toBe('round');
    expect(svg.attributes('stroke-linejoin')).toBe('round');
    expect(paths).toHaveLength(2);
  });

  it('renders a solid/fill icon correctly (e.g., heart-solid)', () => {
    const wrapper = mount(AppIcon, {
      props: { name: 'heart-solid' }
    });

    const svg = wrapper.find('svg');
    const paths = wrapper.findAll('path');

    expect(svg.attributes('fill')).toBe('currentColor');
    expect(svg.attributes('stroke')).toBe('none');
    expect(svg.attributes('stroke-width')).toBeUndefined();
    expect(paths).toHaveLength(1);
  });

  it('renders an empty svg when icon name does not exist', () => {
    const wrapper = mount(AppIcon, {
      props: { name: 'unknown-icon' }
    });

    const svg = wrapper.find('svg');
    const paths = wrapper.findAll('path');

    expect(svg.exists()).toBe(true);
    expect(paths).toHaveLength(0);
    expect(svg.attributes('fill')).toBe('currentColor');
    expect(svg.attributes('stroke')).toBe('none');
  });

  it('has accessibility and base layout attributes', () => {
    const wrapper = mount(AppIcon, {
      props: { name: 'check' }
    });

    const svg = wrapper.find('svg');

    expect(svg.attributes('viewBox')).toBe('0 0 24 24');
    expect(svg.attributes('aria-hidden')).toBe('true');
    expect(svg.classes()).toContain('inline-block');
  });
});