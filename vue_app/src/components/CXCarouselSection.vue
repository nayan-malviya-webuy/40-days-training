<script setup>
import { productsApi } from '@/api/productApi.js';
import CXProductCard from './CXProductCard.vue';
import { onMounted, ref } from 'vue';
import { productForCarousel } from '@/mappers/products.js';
import { useCarouselProducts } from '@/composables/useProduct.js';

const { classes, title, endpoint } = defineProps({
    classes: String,
    title: String,
    endpoint: String
});

// const loading = ref(false);
// const products = ref([]);


const {data:products, isLoading:loading} = useCarouselProducts(() => endpoint)

// onMounted(() => {
//     loading.value = true
//     productsApi.byEndpoint(endpoint, false).then((r) => {
//         products.value = productForCarousel(r)
//     }).catch((err) => {
//         console.error('Failed to load carousel products:', err)
//     }).finally(() => {
//         loading.value = false;
//     })
// })
</script>

<template>
    <section :class="['cx-container', classes]">
        <h1 class="text-2xl font-semibold mb-2">{{ title }}</h1>

        <div class="mt-4 mb-6" v-if="loading">
            Products are Loading...
        </div>

        <div v-else class="mt-4 flex gap-6 overflow-x-scroll mb-6 scrollbar-none">
            <CXProductCard v-for="product in products" :key="product.id" :product="product"
                classes="w-[280px] border bg-white" />
        </div>

    </section>
</template>
