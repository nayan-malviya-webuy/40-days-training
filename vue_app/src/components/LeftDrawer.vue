
<script setup>
import AppIcon from '@/components/AppIcon.vue';
import { useComponentController } from '@/store/componentController'

const controller = useComponentController()

console.log(controller.isSidebarOpen)
</script>

<template>
    <aside v-if="controller.isSidebarOpen"
        class="fixed left-0 top-0 z-[1000] flex h-screen w-[400px] max-w-full flex-col overflow-y-auto rounded-r-[30px] bg-background p-9 shadow-xl scrollbar-none"
    >
        <!-- Sidebar Header -->
        <div class="flex items-center justify-between">
            <h2 class="text-xl font-semibold text-gray-800">
                Menu
            </h2>

            <AppIcon
                name="xmark"
                class="cursor-pointer text-xl text-gray-700 transition-colors"
                @click="controller.toggleSidebar()"
            />
        </div>

        <!-- Buy Section -->
        <section class="mt-8">
            <h2 class="mb-5 text-lg font-semibold text-gray-800">
                Buy
            </h2>

            <div
                class="mb-5 flex flex-col gap-3"
            >
            </div>
        </section>

        <hr class="border-gray-300">

        <!-- Sell Section -->
        <section class="py-5">
            <h2 class="mb-5 text-lg font-semibold text-gray-800">
                Sell
            </h2>

            <button
                class="w-full rounded-lg bg-primary px-4 py-3 text-left font-semibold text-white transition-colors"
            >
                Trade in Your Item
            </button>
        </section>

        <hr class="border-gray-300">

        <!-- Other Links -->
        <section class="flex flex-col gap-2 py-5">

            <button
                v-for="item in [
                    'Find a Store',
                    'Support',
                    'Careers',
                    'Franchising',
                    'Repairs',
                    'About CEX'
                ]"
                :key="item"
                class="w-full rounded-lg px-3 py-2 text-left text-base font-medium text-gray-700 transition-colors cursor-pointer"
            >
                {{ item }}
            </button>

        </section>
    </aside>
</template>
