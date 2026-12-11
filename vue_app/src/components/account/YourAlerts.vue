<!-- Your Alerts Page in user/account  using cxtabs but not showing any label -->

<script setup>
import CxTabs from '../CxTabs.vue';
import YourAlertsTab from './YourAlertsTab.vue';

const allertTabs = [
    {
        name: 'alerts',
        label: '',
        component: YourAlertsTab
    }
]
</script>

<template>
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
        Your Alerts
    </h2>

    <CxTabs :tabs="allertTabs" />
</template>