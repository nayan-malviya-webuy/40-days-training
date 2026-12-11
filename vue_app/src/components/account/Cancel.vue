<!-- This is a Cancel Account page in user/account tabs -->

<script setup>
function handleCancelAccount() {
    console.log('Cancel account clicked')
}
</script>

<template>
    <div class="w-full">

        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Cancel My Account
        </h2>

        <section
            class="border border-gray-300 rounded-[20px] p-5"
        >

            <p class="text-base md:text-xl mb-7">
                You can cancel your CeX account if you no longer wish to trade
                (buy or sell) with CeX.
            </p>

            <button
                type="button"
                @click="handleCancelAccount"
                class="bg-[#e10600] hover:bg-[#c90000]
                       text-white font-semibold text-base md:text-lg
                       rounded-full px-8 py-4
                       transition-colors duration-200"
            >
                Cancel My Account
            </button>

        </section>
    </div>
</template>
