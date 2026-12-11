<!-- Address Page in User/Account Tabs -->

<script setup>
import AppIcon from '@/components/AppIcon.vue';
import { ref } from 'vue';

const addresses = ref([
    {
        id: 1,
        name: 'Nayan Malviya',
        address: 'H. No. 4039/1-B, Bermindham, 482004',
        isDefault: true
    }
]);

</script>

<template>
    <div class="w-full">

        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Addresses
        </h2>

        <div class="flex items-center gap-4 bg-sky-100 rounded-[24px] px-6 py-7 mb-10">
            <!-- <AppIcon name="circle-info" class="text-2xl shrink-0" /> -->

            <p class="text-base">
                Please note that online orders can only be shipped within
                United Kingdom. To see where else we operate,
                <a href="#" class="underline font-medium">
                    click here.
                </a>
            </p>
        </div>

        <button
            class="flex items-center gap-3 bg-[#1b1b1b] text-white rounded-full px-5 py-2.5 mb-5"
        >
            <AppIcon name="plus" class="text-lg" />
            <span class="font-medium">Add New Address</span>
        </button>

        <div class="flex flex-col gap-4">

            <div
                v-for="address in addresses"
                :key="address.id"
                class="border border-gray-200 rounded-[20px] p-5"
            >
                <h3 class="font-semibold text-lg mb-2">
                    {{ address.name }}
                </h3>

                <p class="text-lg mb-4">
                    {{ address.address }}
                </p>

                <div class="flex flex-wrap items-center gap-3 font-semibold underline">

                    <button
                        class="hover:text-[#e20a03]"
                    >
                        Delete
                    </button>

                    <span>|</span>

                    <button
                        class="hover:text-[#e20a03]"
                    >
                        Edit
                    </button>

                    <span>|</span>

                    <button
                        v-if="!address.isDefault"
                        class="hover:text-[#e20a03]"
                    >
                        Set as default
                    </button>

                    <span
                        v-else
                        class="text-gray-500 no-underline"
                    >
                        Default Address
                    </span>

                </div>
            </div>

            <div
                v-if="addresses.length === 0"
                class="border border-gray-200 rounded-xl p-8 text-center"
            >
                <p class="text-gray-500">
                    You haven't added any addresses yet.
                </p>
            </div>

        </div>
    </div>
</template>
