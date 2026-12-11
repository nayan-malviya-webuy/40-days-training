<!-- saved Payment card Page in user/account -->

<script setup>
import AppIcon from '@/components/AppIcon.vue';
import { useRouter } from 'vue-router'

const router = useRouter()

function continueShopping() {
    router.push('/')
}
</script>

<template>
    <div class="w-full">

        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Saved Payment Cards
        </h2>

        <p class="text-lg md:text-xl mb-7">
            There are no cards saved.
        </p>

        <div
            class="flex items-center gap-4
                   bg-[#eaf8fd] rounded-[25px]
                   px-6 py-6 mb-7"
        >
            <AppIcon name="circle-info" class="text-2xl shrink-0" />

            <p class="text-sm md:text-lg">
                Important: Cards saved before May 2025 aren’t available
                following our new payment provider change.
            </p>
        </div>

        <button
            type="button"
            @click="continueShopping"
            class="bg-[#e10600] hover:bg-[#c90000]
                   text-white rounded-full
                   px-5 py-2 text-base font-medium
                   transition-colors duration-200"
        >
            Continue Shopping
        </button>

    </div>
</template>
