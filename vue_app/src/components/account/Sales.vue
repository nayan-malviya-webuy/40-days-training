<!-- Sales page in user/account -->

<script setup lang="ts">
import CxTabs from '../CxTabs.vue';
import SalesActive from './SalesActive.vue';
import SalesCancelled from './SalesCancelled.vue';
import SalesCompleted from './SalesCompleted.vue';
import SalesDropNGo from './SalesDropNGo.vue';

const salesTabs = [
    {
        name: 'active',
        label: 'Active',
        component: SalesActive
    },
    {
        name: 'completed',
        label: 'Completed',
        component: SalesCompleted
    },
    {
        name: 'dropNGo',
        label: 'Drop & Go',
        component: SalesDropNGo
    },
    {
        name: 'cancelled',
        label: 'Sales Cancelled',
        component: SalesCancelled
    }
]

</script>

<template>
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
        Your Sales
    </h2>


    <CxTabs :tabs="salesTabs" /> 
</template>