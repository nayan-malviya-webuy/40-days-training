<script setup>
import AppIcon from '@/components/AppIcon.vue';
import router from '@/router';
import { toast } from '@/store/useToast';
import { ref } from 'vue';

const props = defineProps({
    product: {
        type: Object,
        required: true
    },
    classes: String
});

const isFavourite = ref(false);

const toggleFavourite = () => {
    isFavourite.value = !isFavourite.value;

    if(isFavourite.value)toast('Product added to wishlist')
    else toast('Product removed from wishlist')

    console.log(
        isFavourite.value
            ? 'Product added to wishlist'
            : 'Product removed from wishlist'
    );
};

// Add to basket
const addToBasket = () => {
    console.log('Product added to basket:', props.product.name);
};
</script>

<template>
    <div  :class="[
        'group relative flex min-w-0 flex-col overflow-hidden rounded-[26px]',
        'border border-gray-200 bg-white transition-all duration-300 hover:shadow-lg min-w-[280px]',
        classes
    ]">

        <!-- Product Image Section -->
        <div class="relative flex h-[255px] items-center justify-center
                    rounded-[24px] bg-white p-5">

            <!-- Product Image :to="`product/` + product.id" -->
            <img loading="lazy" decoding="async" :src="product.image" :alt="product.name" class="h-full w-full object-contain cursor-pointer" @click="router.push('/product/' + product.id)" />

            <!-- Warranty Badge -->
            <img loading="lazy" decoding="async" :src="product.badge" alt="5 Year Warranty" class="absolute left-5 top-5 z-10 h-[65px] w-[65px]
                       object-contain" />

            <!-- Favourite Button -->
            <button type="button" @click="toggleFavourite"
                :aria-label="isFavourite ? 'Remove from wishlist' : 'Add to wishlist'" class="absolute right-4 top-5 z-20 cursor-pointer
                       text-2xl transition-all duration-200">
                <AppIcon
                    :name="isFavourite ? 'heart-solid' : 'heart'"
                    :class="isFavourite ? 'text-red-600' : 'text-black'"
                />
            </button>
        </div>

        <!-- Product Information -->
        <div class="flex flex-1 flex-col px-5 pb-4 pt-3">

            <!-- Rating -->
            <div class="mb-4 flex items-center justify-end gap-1">
                <AppIcon name="star-solid" class="text-[16px] text-yellow-400" />

                <span class="text-[15px] font-semibold text-gray-600">
                    {{ product.rating }}
                </span>
            </div>

            <!-- Category -->
            <p class="mb-1 text-[14px] text-gray-500">
                {{ product.category }}
            </p>

            <!-- Product Name -->
            <h3 class="line-clamp-3 min-h-[66px] text-[15px]
                       font-semibold leading-[22px] text-gray-950">
                {{ product.name }}
            </h3>

            <!-- Price and Basket -->
            <div class="mt-auto flex items-center justify-between pt-4">

                <span class="text-[21px] font-bold text-gray-950">
                    {{ product.price }}
                </span>

                <button type="button" @click="addToBasket" aria-label="Add to basket" class="flex h-[56px] w-[56px] shrink-0
                           cursor-pointer items-center justify-center
                           rounded-full bg-[#e20a03] text-white
                           transition-all duration-200
                           hover:bg-red-700 hover:scale-105">
                    <AppIcon name="basket" class="text-[21px]" />
                </button>

            </div>
        </div>

    </div>
</template>
