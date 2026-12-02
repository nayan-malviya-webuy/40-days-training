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

    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoints="/products/search?q=gaming&limit=8" />
    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoints="/products/search?q=gaming&limit=8" />
    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoints="/products/search?q=gaming&limit=8" />
    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoints="/products/search?q=gaming&limit=8" />

    <section class="cx-container">
        <BannerCarousel :banners="bannerSection"  />
    </section>

    
    <CXCarouselSection classes="my-20 me-0" title="Recommended for you" endpoints="/products/search?q=gaming&limit=8" />
    
</template>