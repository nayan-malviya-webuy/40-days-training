
<script setup>
import { useComponentController } from '@/store/componentController'
import CxSignin from './CxSignin.vue'
import CxSignup from './CxSignup.vue'

const controller = useComponentController()
</script>

<template>
    <div v-if="controller.activeAuthModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        tabindex="-1"
        @keydown.esc="controller.closeModal"
        @wheel.stop>

        <div
            class="w-full sm:w-[85%] md:w-[65%] lg:w-[42%] max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl bg-white scrollbar-none">

            <CxSignin v-if="controller.activeAuthModal === 'signin'" />
            <CxSignup v-else-if="controller.activeAuthModal === 'signup'" />

        </div>
    </div>
</template>
