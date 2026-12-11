
<script setup>
import { productsApi } from '@/api/productApi'
import AppIcon from '@/components/AppIcon.vue'
import CxBreadcrumb from '@/components/CxBreadcrumb.vue'
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const isLoading = ref(false)
const error = ref(null)
const product = ref(null)

const quantity = ref(1)
const activeImage = ref(null)
const isFavourite = ref(false)

function getProductIdFromUrl(urlInput) {
    const path = urlInput.startsWith('http')
        ? new URL(urlInput).pathname
        : urlInput

    const resolvedRoute = router.resolve(path)

    return resolvedRoute.params.id || null
}

async function fetchProduct() {
    isLoading.value = true
    error.value = null

    try {
        const productId = getProductIdFromUrl(
            router.currentRoute.value.path
        )

        if (!productId) {
            throw new Error('Product ID not found in URL')
        }



        const data = await productsApi.byId(productId , false)
        // sProducts.value = productForCarousel(data)
        // const response = await fetch(
        //     `https://dummyjson.com/products/${productId}`
        // )

        // if (!response.ok) {
        //     throw new Error('Failed to fetch product')
        // }

        // const data = await response.json()

        product.value = data
        activeImage.value = data.thumbnail

    } catch (err) {
        error.value = err.message
        console.error('Product fetching error:', err)

    } finally {
        isLoading.value = false
    }
}

onMounted(() => {
    fetchProduct()
})

function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(price)
}

// Calculate original price
const originalPrice = computed(() => {
    if (!product.value) return null

    return (
        product.value.price /
        (1 - product.value.discountPercentage / 100)
    ).toFixed(2)
})

// Product specifications
const productSpecs = computed(() => {
    if (!product.value) return []

    const prd = product.value

    return [
        { label: 'Brand', value: prd.brand },
        { label: 'Category', value: prd.category },
        { label: 'SKU', value: prd.sku },
        { label: 'Barcode', value: prd.meta?.barcode },
        {
            label: 'Weight',
            value: prd.weight ? `${prd.weight} g` : null
        },
        {
            label: 'Dimensions',
            value: prd.dimensions
                ? `${prd.dimensions.width} × ${prd.dimensions.height} × ${prd.dimensions.depth} cm`
                : null
        },
        { label: 'Warranty', value: prd.warrantyInformation },
        { label: 'Shipping', value: prd.shippingInformation },
        { label: 'Return Policy', value: prd.returnPolicy },
        { label: 'Minimum Order', value: prd.minimumOrderQuantity }
    ].filter(item =>
        item.value !== undefined &&
        item.value !== null &&
        item.value !== ''
    )
})
</script>


<template>
    <section class="cx-container min-h-auto py-8">

        <!-- yaha breadcrumb lagane ka hai but how to do that is a confusion -->
         <!-- <CxBreadcrumb :items="" /> -->

        <div v-if="isLoading" class="py-20 text-center h-200">
            Please wait, product is loading...
        </div>

        
        <div v-else-if="error" class="py-20 text-center text-red-500">
            {{ error }}
        </div>

        <!-- Product Content -->
        <div v-else-if="product" class="space-y-12">

            <!-- Product Overview -->
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">

                <!-- Product Images -->
                <div class="space-y-4">

                    <div class="relative flex items-center justify-center
                        bg-white rounded-2xl min-h-[400px] p-8">

                        <img
                            src="/src/assets/images/5_year_badge.png"
                            alt="5 Year Warranty"
                            class="absolute top-5 left-5 w-20"
                        >

                        <img
                            :src="activeImage"
                            :alt="product.title"
                            class="w-full max-h-[500px] object-contain"
                        >
                    </div>

                </div>


                <!-- Product Information -->
                <div class="space-y-6">

                    <!-- Category and Title -->
                    <div>
                        <p class="text-gray-500 text-sm capitalize">
                            {{ product.category }}
                        </p>

                        <h1 class="text-3xl lg:text-4xl font-bold mt-2">
                            {{ product.title }}
                        </h1>
                    </div>


                    <!-- Rating -->
                    <div class="flex items-center gap-3 flex-wrap">

                        <div class="text-yellow-400 text-xl">
                            <span
                                v-for="star in 5"
                                :key="star"
                                :class="star <= Math.round(product.rating)
                                    ? 'text-yellow-400'
                                    : 'text-gray-300'"
                            >★</span>
                        </div>

                        <span class="text-sm text-gray-600">
                            {{ product.rating }} / 5
                        </span>

                        <span class="text-sm text-gray-500">
                            ({{ product.reviews?.length || 0 }} reviews)
                        </span>
                    </div>


                    <!-- Price and Actions -->
                    <div class="space-y-3">

                        <div class="flex items-center justify-between
                            flex-wrap gap-4">

                            <div>
                                <h2 class="text-4xl font-bold">
                                    {{ formatPrice(product.price) }}
                                </h2>

                                <div class="flex items-center gap-2 mt-1">

                                    <span class="text-gray-400 line-through">
                                        {{ formatPrice(Number(originalPrice)) }}
                                    </span>

                                    <span class="text-green-600 text-sm font-semibold">
                                        {{ product.discountPercentage }}% OFF
                                    </span>

                                </div>
                            </div>

                            <button
                                @click="isFavourite = !isFavourite"
                                class="border rounded-full px-5 py-2
                                    flex items-center gap-2"
                            >
                                <AppIcon
                                    :name="isFavourite ? 'heart-solid' : 'heart'"
                                    :class="isFavourite ? 'text-red-500' : ''"
                                />

                                Favourite
                            </button>

                        </div>

                    </div>


                    <!-- Product Availability -->
                    <div class="grid grid-cols-2 gap-4 border-y py-6">

                        <div class="flex items-center gap-3">
                            <AppIcon name="check" class="text-xl" />

                            <span>{{ product.availabilityStatus }}</span>
                        </div>

                        <div class="flex items-center gap-3">
                            <AppIcon name="truck" class="text-xl" />

                            <span>{{ product.shippingInformation }}</span>
                        </div>

                        <div class="flex items-center gap-3 col-span-2">
                            <AppIcon name="shield-halved" class="text-xl" />

                            <span>{{ product.warrantyInformation }}</span>
                        </div>

                    </div>


                    <!-- Quantity and Add to Basket -->
                    <div class="flex flex-wrap gap-4 items-center">

                        <div class="flex items-center border rounded-full">

                            <button
                                @click="quantity = Math.max(1, quantity - 1)"
                                class="px-5 py-3"
                            >
                                −
                            </button>

                            <span class="px-4">
                                {{ quantity }}
                            </span>

                            <button
                                @click="quantity++"
                                class="px-5 py-3"
                            >
                                +
                            </button>

                        </div>

                        <button
                            class="flex-1 min-w-[180px] bg-primary
                                text-white rounded-full py-4 font-semibold
                                hover:opacity-90"
                            @click="console.log('Add to basket:', product.id, quantity)"
                        >
                            <AppIcon name="basket" class="mr-2" />
                            Add to basket
                        </button>

                    </div>

                    <p class="text-sm text-gray-500">
                        Minimum order quantity:
                        {{ product.minimumOrderQuantity }}
                    </p>

                </div>

            </div>


            <!-- Product Details -->
            <section class="border-t pt-8">

                <h2 class="text-2xl font-bold mb-8">
                    Product Details
                </h2>

                <!-- Specifications -->
                <div v-if="productSpecs.length">

                    <h3 class="text-lg font-bold mb-5">
                        Specifications
                    </h3>

                    <div class="grid grid-cols-1 md:grid-cols-2
                        gap-x-12 gap-y-5">

                        <div
                            v-for="spec in productSpecs"
                            :key="spec.label"
                            class="flex gap-3"
                        >
                            <strong class="min-w-[130px]">
                                {{ spec.label }}:
                            </strong>

                            <span class="text-gray-600">
                                {{ spec.value }}
                            </span>
                        </div>

                    </div>

                </div>


                <!-- Description -->
                <div v-if="product.description" class="mt-10">

                    <h3 class="text-lg font-bold mb-4">
                        Product Description
                    </h3>

                    <p class="text-gray-700 leading-7">
                        {{ product.description }}
                    </p>

                </div>

            </section>


            <!-- Reviews -->
            <section v-if="product.reviews?.length" class="border-t pt-8">

                <h2 class="text-2xl font-bold mb-6">
                    Reviews

                    <span class="text-yellow-400 text-xl ml-2">
                        ★★★★★
                    </span>

                    <span class="text-sm font-normal text-gray-500">
                        {{ product.rating }} ({{ product.reviews.length }})
                    </span>
                </h2>


                <div class="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div
                        v-for="(review, index) in product.reviews"
                        :key="index"
                        class="border rounded-xl p-5 space-y-3"
                    >

                        <div class="flex items-center justify-between">

                            <h3 class="font-semibold">
                                {{ review.reviewerName }}
                            </h3>

                            <span class="text-yellow-400">
                                {{ '★'.repeat(review.rating) }}
                            </span>

                        </div>

                        <p class="text-gray-600">
                            {{ review.comment }}
                        </p>

                        <p class="text-xs text-gray-400">
                            {{ new Date(review.date).toLocaleDateString() }}
                        </p>

                    </div>

                </div>

            </section>

        </div>

    </section>
</template>

