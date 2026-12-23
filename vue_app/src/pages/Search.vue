<script setup>
import { ref, computed, watch, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { isCancel } from '@/api/http'
import CxBreadcrumb from '@/components/CxBreadcrumb.vue'
import CXProductCard from '@/components/CXProductCard.vue'
import { productsApi } from '@/api/productApi.js'
import { productForCarousel } from '@/mappers/products' 
import { useSearchProducts } from '@/composables/useProduct'

const route = useRoute()

// URL se search text
const sText = computed(() =>
    typeof route.query.stext === 'string' ? route.query.stext.trim() : ''
)

// const loading = ref(false)
// const error = ref('')
// const sProducts = ref([])

const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Search' },
]


const {data:sProducts, isLoading:loading, error} = useSearchProducts(sText, {limit : 20});

// let controller = null

// async function fetchSearchProducts(text) {
//     controller?.abort()                      
//     const ctrl = (controller = new AbortController())

//     if (!text) {
//         sProducts.value = []
//         error.value = ''
//         loading.value = false
//         return
//     }

//     try {
//         loading.value = true
//         error.value = ''
//         const data = await productsApi.search(text, { limit: 20 }, ctrl.signal)
//         sProducts.value = productForCarousel(data)
//     } catch (e) {
//         if (isCancel(e)) return
//         sProducts.value = []
//         error.value = 'Could not load products. Please try again.'
//     } finally {
//         if (ctrl === controller) loading.value = false
//     }
// }

// watch(sText, fetchSearchProducts, { immediate: true })
// onBeforeUnmount(() => controller?.abort())
</script>

<template>
    <CxBreadcrumb :items="breadcrumbItems" />

    <div class="cx-container min-h-[50px]">
        <span>Search Result</span>
        <h1 class="mt-1 text-4xl font-bold">"{{ sText }}"</h1>
    </div>

    <div class="cx-container mt-3">
        <div v-if="loading" class="py-10 text-center">Loading products...</div>

        <div v-else-if="error" class="py-10 text-center text-primary">{{ error }}</div>

        <div v-else-if="!sText" class="py-10 text-center">
            <h2 class="text-xl font-semibold">Type something to search</h2>
        </div>

        <div v-else-if="!sProducts?.length" class="py-10 text-center">
            <h2 class="text-xl font-semibold">No products found!</h2>
            <p class="mt-2 text-gray-500">Try searching with another keyword.</p>
        </div>

        <div v-else class="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
            <CXProductCard
                v-for="product in sProducts"
                :key="product.id"
                :product="product"
                classes="w-full max-w-[300px] cursor-pointer border bg-white"
            />
        </div>
    </div>
</template>