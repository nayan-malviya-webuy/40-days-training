<script setup >
import BannerCarousel from '@/components/BannerCarousel.vue';
import CXCarouselSection from '@/components/CXCarouselSection.vue';
import HomeBanners from '@/components/HomeBanners.vue';

const bannerSection = [
  { src: 'https://images.openai.com/static-rsc-4/gEUzGYM_wUoT8CeQsPivsR9iUtym0JhiHgVphZ-kTNxB01uEg2DPZd3rcHcVV0ayQP54ud_946HwGul8ySzTT7GeTb-IXMbHx9Mf-P_B5JL-GZH0QCLuC7t2os0Up2EpBSbGvYYZrwOxxVt6PltfklAHkYQQgeYxinOIqunT98M?purpose=inline' },
  { src: 'https://images.openai.com/static-rsc-4/TAaEaLDDd9Jxr2jI_a93MB-_CHkPpXDFn1YkLzuZZfcp9I__JXFEl0fy297ySWK7TdRL0LQSd8JN9WJm4Re6uQJfm8D_6fbnzHRt1nQgaJ1JSN9w_eJuD3MopOdUkTvqI9m-bRtMXrWO-_ue-zsH-5iz8meP7nVOhx9Wb2P_DLEE0pnv0aPN0ok1HmqUP4C1?purpose=fullsize' },
]




</script>

<template>

    <HomeBanners />

    <!-- fetchAndRender("cx-recommended-boxid", "products?limit=7&skip=0"); -->
        <!-- fetchAndRender("hot-product-boxid", "products?limit=4&skip=10"); -->
        <!-- fetchAndRender("cx-gamming-boxid", "products/search?q=headphones"); -->
        <!-- fetchAndRender("cx-electronics-boxid", "products/category/mobile-accessories"); -->
        <!-- fetchAndRender("cx-phones-boxid", "products/category/smartphones"); -->
        <!-- fetchAndRender("cx-computing-boxid", "products/category/laptops"); -->

    <!-- recommended Items -->
    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoint="products?limit=7" />

    <!-- Hot Products -->
    <CXCarouselSection classes="my-20 me-0" title="Hot Products" endpoint="products?limit=4&skip=10" />

    <!-- Gaming -->
    <CXCarouselSection classes="my-20 me-0" title="Gaming" endpoint="products/search?q=head" />

    <!-- Phones -->
    <CXCarouselSection classes="my-20 me-0" title="Phones" endpoint="products/category/smartphones" />
    
    <section class="cx-container">
        <BannerCarousel :banners="bannerSection"  />
    </section>
    
    
    <!-- Computing -->
    <CXCarouselSection classes="my-20 me-0" title="Computing" endpoint="products/search?q=laptop" />
    
</template>