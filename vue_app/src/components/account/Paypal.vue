
<script setup>
import { ref } from 'vue'

const paypalEmail = ref('')

function handleSave() {
    console.log('PayPal Email:', paypalEmail.value)
}

function handleCancel() {
    paypalEmail.value = ''
}

function handleClose() {
    paypalEmail.value = ''
}
</script>

<template>
    <div class="w-full">

        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your PayPal Account Email
        </h2>

        <form
            @submit.prevent="handleSave"
            class="relative border border-gray-300 rounded-[20px] p-5 md:p-6"
        >

            <button
                type="button"
                @click="handleClose"
                aria-label="Close"
                class="absolute top-7 right-7 text-2xl font-semibold
                       hover:text-gray-500 transition"
            >
                &times;
            </button>

            <div class="mt-10 mb-7">
                <label class="block font-semibold mb-3">
                    Your PayPal account email
                </label>

                <input
                    v-model="paypalEmail"
                    type="email"
                    placeholder="Your PayPal account email"
                    class="w-full bg-[#f7f7f7] rounded-full px-5 py-4
                           text-lg outline-none
                           focus:ring-2 focus:ring-gray-300"
                />
            </div>

            <div class="flex items-center gap-5">

                <button
                    type="submit"
                    class="bg-[#1b1b1b] text-white rounded-full
                           px-6 py-2 text-base font-medium
                           hover:bg-black transition"
                >
                    Save
                </button>

                <button
                    type="button"
                    @click="handleCancel"
                    class="border border-black text-[#1b1b1b]
                           rounded-full px-5 py-2 text-base
                           font-medium hover:bg-gray-100 transition"
                >
                    Cancel
                </button>

            </div>

        </form>
    </div>
</template>
