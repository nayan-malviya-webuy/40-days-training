<!-- Bank Details page in user/account tabs -->


<script setup>
import { reactive } from 'vue'

const bankDetails = reactive({
    accountHolderName: '',
    sortCode: ['', '', ''],
    accountNumber: '',
    rollNumber: ''
})

function handleSave() {
    console.log('Bank Details:', bankDetails)
}

function handleCancel() {
    bankDetails.accountHolderName = ''
    bankDetails.sortCode = ['', '', '']
    bankDetails.accountNumber = ''
    bankDetails.rollNumber = ''
}
</script>

<template>
    <div class="w-full">

        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Bank Details
        </h2>

        <form
            @submit.prevent="handleSave"
            class="border border-gray-300 rounded-[20px] p-5 md:p-6"
        >

            <div class="mb-8">
                <label class="block font-semibold mb-3">
                    Account holder's name
                </label>

                <input
                    v-model="bankDetails.accountHolderName"
                    type="text"
                    placeholder="Account holder's name"
                    class="w-full bg-[#f7f7f7] rounded-full px-5 py-4
                           text-lg outline-none focus:ring-2
                           focus:ring-gray-300"
                />
            </div>

            <div class="mb-8">
                <label class="block font-semibold mb-3">
                    Sort Code
                </label>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                        v-for="(_, index) in bankDetails.sortCode"
                        :key="index"
                        v-model="bankDetails.sortCode[index]"
                        type="text"
                        maxlength="2"
                        inputmode="numeric"
                        placeholder="Sort Code"
                        class="w-full min-w-0 bg-[#f7f7f7] rounded-full
                               px-5 py-4 text-lg outline-none
                               focus:ring-2 focus:ring-gray-300"
                    />
                </div>
            </div>

            <div class="mb-8">
                <label class="block font-semibold mb-3">
                    Account Number
                </label>

                <input
                    v-model="bankDetails.accountNumber"
                    type="text"
                    inputmode="numeric"
                    placeholder="Account Number"
                    class="w-full bg-[#f7f7f7] rounded-full px-5 py-4
                           text-lg outline-none focus:ring-2
                           focus:ring-gray-300"
                />
            </div>

            <div class="mb-3">
                <label class="block font-semibold mb-3">
                    Roll Number (optional)
                </label>

                <input
                    v-model="bankDetails.rollNumber"
                    type="text"
                    placeholder="Roll Number"
                    class="w-full bg-[#f7f7f7] rounded-full px-5 py-4
                           text-lg outline-none focus:ring-2
                           focus:ring-gray-300"
                />

                <p class="text-gray-600 mt-2">
                    **Only Required for some building society accounts
                </p>
            </div>

            <div class="flex items-center gap-5 mt-8">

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
