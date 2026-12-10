<!-- in user/account pages  message and buttons if content not there... like you have no items to show -->

<script setup>
defineProps({
    message: {
        type: String,
        default: 'No purchases yet'
    },
    buttonText: {
        type: String,
        default: 'Start Shopping'
    }
})

const emit = defineEmits(['click'])
</script>

<template>
    <div class="w-full">

        <!-- Empty Message Frops -->
        <p class="text-base font-normal text-[#171717]">
            {{ message }}
        </p>

        <!-- Action Button From Props -->
        <button
            @click="emit('click')"
            class="mt-5 rounded-full bg-[#e20a03] px-4 py-1 text-base font-medium text-white cursor-pointer"
        >
            {{ buttonText }}
        </button>

    </div>
</template>
