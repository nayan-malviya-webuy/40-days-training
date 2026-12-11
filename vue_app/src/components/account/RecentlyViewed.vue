<!-- Recently Viewed page in user/account -->

<script setup>
import CxTabs from '../CxTabs.vue';
import RecentlyViewedRVItems from './RecentlyViewedRVItems.vue';



const rvTabs = [
    {
        name: 'mylist',
        label: 'Your Recently Viewed Items',
        component: RecentlyViewedRVItems
    }
]

</script>


<template>
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
        Recently Viewed
    </h2>


    <CxTabs :tabs="rvTabs" />
</template>