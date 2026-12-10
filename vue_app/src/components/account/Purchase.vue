<!-- First Purchase Page in user/account -->

<script setup>
import CxTabs from '../CxTabs.vue';
import PurchaseActive from './PurchaseActive.vue';
import PurchaseCancelled from './PurchaseCancelled.vue';
import PurchaseCompleted from './PurchaseCompleted.vue';



const purchaseTabs = [
    {
        name: 'active',
        label: 'Active',
        component: PurchaseActive
    },
    {
        name : 'completed',
        label : 'Completed',
        component : PurchaseCompleted
    },
    {
        name : 'cancelled',
        label : 'Cancelled',
        component : PurchaseCancelled
    }
]
</script>



<template>
    <div>
        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Purchases
        </h2>



        <!-- cxTab -->
        <CxTabs :tabs="purchaseTabs" :active="active" />
         
    </div>

</template>

