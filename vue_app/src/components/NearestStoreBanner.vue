<script setup>
import AppIcon from '@/components/AppIcon.vue';
</script>

<template>
    <div
        class="relative flex min-h-12 w-full items-center justify-end
        bg-[url('https://uk.webuy.com/_nuxt/base-pattern.ClGTpUfx.svg')]
        bg-cover bg-center bg-no-repeat px-[4.5%] py-2
        text-white max-[600px]:min-h-[42px] max-[600px]:px-4"
    >
        <!-- Black Overlay -->
        <div class="absolute inset-0 bg-black/25"></div>

        <!-- Content -->
        <button
            type="button"
            class="relative z-10 flex cursor-pointer items-center gap-2
            border-0 bg-transparent p-0 text-sm text-white
            max-[600px]:text-xs"
        >
            <AppIcon name="store" />
            <span>Nearest Store: Use your current location</span>
            <AppIcon name="chevron-right" />
        </button>
    </div>
</template>