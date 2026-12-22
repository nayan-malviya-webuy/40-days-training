import BannerCarousel from "@/components/BannerCarousel.vue";
import CXCarouselSection from "@/components/CXCarouselSection.vue";
import Home from "@/pages/Home.vue";
import { shallowMount } from "@vue/test-utils";
import { describe, expect } from "vitest";

describe("Home Page Testing", () => {
    it('should render home page', () => {
        const wrapper = shallowMount(Home)

        expect(wrapper.exists()).toBe(true)
    })


    it('should render CxCarousel Component', () => {
        const wrapper = shallowMount(Home)
        const sections = wrapper.findAllComponents(CXCarouselSection)

        expect(sections).toHaveLength(5)
    })


    it('should pass correct titles to carousel sections', () => {
        const wrapper = shallowMount(Home)
        const sections = wrapper.findAllComponents(CXCarouselSection)

        const titles = sections.map(section => section.props('title'))

        expect(titles).toEqual([
            'Recommended for you',
            'Hot Products',
            'Gamming',
            'Phones',
            'Computing',
            // 'Blogs'
        ])
    })


    it('should pass correct endpoints to carousel sections', () => {
        const wrapper = shallowMount(Home);

        const sections = wrapper.findAllComponents(CXCarouselSection);

        const endpoints = sections.map(section => section.props('endpoint'));

        expect(endpoints).toEqual([
            'products?limit=7',
            'products?limit=4&skip=10',
            'products/search?q=head',
            'products/category/smartphones',
            'products/search?q=laptop'
        ]);
    });

    it('should render BannerCarousel component', () => {
        const wrapper = shallowMount(Home);

        expect(wrapper.findComponent(BannerCarousel).exists()).toBe(true);
    });

    it('should pass banners to BannerCarousel', () => {
        const wrapper = shallowMount(Home);

        const banner = wrapper.findComponent(BannerCarousel);

        expect(banner.props('banners')).toHaveLength(2);
    });


})