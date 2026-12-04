<script setup>
import { useToast } from '@/store/useToast';



const { toasts, remove } = useToast()

const positions = {
    'top-left': 'top-5 left-5 items-start',
    'top-center': 'top-5 left-1/2 -translate-x-1/2 items-center',
    'top-right': 'top-5 right-5 items-end',
    'bottom-left': 'bottom-5 left-5 items-start',
    'bottom-center': 'bottom-5 left-1/2 -translate-x-1/2 items-center',
    'bottom-right': 'bottom-5 right-5 items-end',
}

const types = {
    default: 'bg-primary text-white',
    success: 'bg-green-600 text-white',
    error: 'bg-red-800 text-white',
    info: 'bg-heading text-white',
}
</script>

<template>
    <Teleport to="body">
        <div
            v-for="(posClass, pos) in positions"
            :key="pos"
            class="pointer-events-none fixed z-[60] flex w-full max-w-sm flex-col gap-3 px-4 sm:px-0"
            :class="posClass"
        >
            <TransitionGroup name="toast">
                <div
                    v-for="t in toasts.filter(x => x.position === pos)"
                    :key="t.id"
                    role="status"
                    aria-live="polite"
                    class="pointer-events-auto cursor-pointer rounded-2xl px-5 py-4 text-lg font-primary shadow-lg"
                    :class="[types[t.type] ?? types.default, t.class]"
                    @click="remove(t.id)"
                >
                    {{ t.message }}
                </div>
            </TransitionGroup>
        </div>
    </Teleport>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
    transition: all 0.25s ease;
}
.toast-enter-from,
.toast-leave-to {
    opacity: 0;
    transform: translateY(12px) scale(0.96);
}
.toast-leave-active {
    position: absolute; /* neeche wale toast smoothly upar slide karein */
}
</style>