<template>
    <OfflineNotification />
    <NearestStoreBanner />
    <CxHeader />
    <LeftDrawer />
    <!-- <AuthModal /> -->
    <main>
        <RouterView />
    </main>
    <CxFooter />
</template>

<script setup>
import CxHeader from '@/components/CxHeader.vue';
import CxFooter from '@/components/CxFooter.vue';
import OfflineNotification from '@/components/OfflineNotification.vue';
import NearestStoreBanner from '@/components/NearestStoreBanner.vue';
import LeftDrawer from '@/components/LeftDrawer.vue';
import AuthModal from '@/components/AuthModal.vue';
</script>