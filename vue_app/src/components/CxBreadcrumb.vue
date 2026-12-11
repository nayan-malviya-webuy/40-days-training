
<template>
    <nav
        :class="[
            'flex w-full items-center px-[5.2%] py-5 text-sm',
            classes
        ]"
        aria-label="Breadcrumb"
    >
        <ol class="flex flex-wrap items-center gap-2">

            <li
                v-for="(item, index) in items"
                :key="item.label"
                class="flex items-center gap-2"
            >
                <!-- Previous Breadcrumb Links -->
                <RouterLink
                    v-if="index !== items.length - 1"
                    :to="item.to"
                    class="font-medium text-gray-500 transition-colors duration-200 hover:text-primary"
                >
                    {{ item.label }}
                </RouterLink>

                <!-- Current Page (Disabled) -->
                <span
                    v-else
                    aria-current="page"
                    class="cursor-default font-semibold text-gray-900"
                >
                    {{ item.label }}
                </span>

                <!-- Separator -->
                <AppIcon
                    v-if="index !== items.length - 1"
                    name="chevron-right"
                    class="text-[10px] text-gray-400"
                />
            </li>

        </ol>
    </nav>
</template>

<script setup>
import AppIcon from '@/components/AppIcon.vue';

defineProps({
    items: {
        type: Array,
        required: true
    },

    classes: {
        type: String,
        default: ''
    }
})
</script>
