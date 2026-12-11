<template>
    <OfflineNotification />
    <NearestStoreBanner />
    <CxHeader />
    <LeftDrawer v-if="controller.isSidebarOpen" />
    <CxModal v-if="controller.activeAuthModal" />
    <main>
        <RouterView />
    </main>
    <CxFooter />
</template>

<script setup>
import { defineAsyncComponent } from 'vue';

import CxHeader from '@/components/CxHeader.vue';
import CxFooter from '@/components/CxFooter.vue';
import OfflineNotification from '@/components/OfflineNotification.vue';
import NearestStoreBanner from '@/components/NearestStoreBanner.vue';
import { useComponentController } from '@/store/componentController';

const controller = useComponentController()

const LeftDrawer = defineAsyncComponent(() => import('@/components/LeftDrawer.vue'))
const CxModal = defineAsyncComponent(() => import('@/components/CxModal.vue'))

</script>