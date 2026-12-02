<template>
    <section :class="['cx-container', classes]">
        <h2 class="text-2xl font-semibold mb-2">{{ title }}</h2>

        <div class="mt-4 flex gap-6 overflow-x-scroll mb-6 scrollbar-none">
            <CXProductCard :product="product" classes="w-[280px] border bg-white" />
            <CXProductCard :product="product" classes="w-[280px] border bg-white" />
            <CXProductCard :product="product" classes="w-[280px] border bg-white" />
            <CXProductCard :product="product" classes="w-[280px] border bg-white" />
            <CXProductCard :product="product" classes="w-[300px] border bg-white" />
            <CXProductCard :product="product" classes="w-[300px] border bg-white me-2" />
            
        </div>

        
    </section>
</template>

<script setup>
import CXProductCard from './CXProductCard.vue';

const { classes } = defineProps({
    classes: String,
    title: String,
    endpoint: String
});

const product = {
    id: 1,
    name: 'Grand Theft Auto V (5)',
    category: 'Playstation4 Games',
    price: '£15.00',
    rating: 4.8,
    image: 'https://uk.static.webuy.com/product_images/Gaming/Playstation4%20Software/5026555416986_l.jpg',
    badge: 'https://uk.static.webuy.com/images/category/uk_badge.png'
};
</script>