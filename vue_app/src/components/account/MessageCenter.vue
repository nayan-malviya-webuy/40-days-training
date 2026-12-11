<!-- Message Center Page user/account -->


<script setup lang="ts">
import CxTabs from '../CxTabs.vue';
import MessageCenterAllMessagesTab from './MessageCenterAllMessagesTab.vue';

const msgCenterTabs = [
    {
        name: 'allMessages',
        label: 'All Messages',
        component: MessageCenterAllMessagesTab
    },
    {
        name: 'directMessages',
        label: 'Direct Messages',
        component: MessageCenterAllMessagesTab
    }
]

</script>

<template>
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
        Message Center
    </h2>

    <CxTabs :tabs="msgCenterTabs" />
</template>