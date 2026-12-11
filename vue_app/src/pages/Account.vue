<!-- Main and very important page in user/account visible after signing  to show left nav (sidebar) and pages -->

<script setup>
import MyAccountSideNav from '@/components/account/MyAccountSideNav.vue';
import CxBreadcrumb from '@/components/CxBreadcrumb.vue';
import { computed, defineAsyncComponent, watch } from 'vue';


const AddressPage = defineAsyncComponent(() => import('@/components/account/AddressPage.vue'));
const Cancel = defineAsyncComponent(() => import('@/components/account/Cancel.vue'));
const MemberShipPage = defineAsyncComponent(() => import('@/components/account/MemberShipPage.vue'));
const Paypal = defineAsyncComponent(() => import('@/components/account/Paypal.vue'));
const Profile = defineAsyncComponent(() => import('@/components/account/Profile.vue'));
const SavedPaymentCard = defineAsyncComponent(() => import('@/components/account/SavedPaymentCard.vue'));
const BankDetails = defineAsyncComponent(() => import('@/components/account/BankDetails.vue'));
const Purchase = defineAsyncComponent(() => import('@/components/account/Purchase.vue'));
const Sales = defineAsyncComponent(() => import('@/components/account/Sales.vue'));
const Fabourites = defineAsyncComponent(() => import('@/components/account/Fabourites.vue'));
const RecentlyViewed = defineAsyncComponent(() => import('@/components/account/RecentlyViewed.vue'));
const MembershipAbilities = defineAsyncComponent(() => import('@/components/account/MembershipAbilities.vue'));
const YourAlerts = defineAsyncComponent(() => import('@/components/account/YourAlerts.vue'));
const MessageCenter = defineAsyncComponent(() => import('@/components/account/MessageCenter.vue'));

import { useRoute, useRouter } from 'vue-router';

const route = useRoute();
const router = useRouter();

const breadcrumbItems = [
    { label: 'Home', to: '/' },
    { label: 'Account' },
];

const page = computed(() => route.query.tab);
const sloteName = computed(() => route.query.slotName);

console.log(sloteName)

watch(page, () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

if (!page.value) {
    router.replace('/');
}
</script>

<template>

    <CxBreadcrumb :items="breadcrumbItems" />

    <div class="cx-container flex flex-col md:flex-row gap-5 md:gap-6">

        <aside class="w-full md:w-[25%] lg:w-[20%] shrink-0">
            <MyAccountSideNav
                :activeTab="page"
            />
        </aside>

        <section class="w-full min-w-0 md:w-[75%] lg:w-[80%]" aria-label="account-details">
            <Purchase v-if="page === 'purchase'" />

            <Profile v-else-if="page === 'profile'" />

            <AddressPage v-else-if="page === 'address'" />

            <MemberShipPage v-else-if="page === 'membershipCard'" />

            <BankDetails v-else-if="page === 'bankDetails'" />

            <Paypal v-else-if="page === 'paypal'" />

            <Cancel v-else-if="page === 'cancel'" />

            <SavedPaymentCard v-else-if="page === 'cards'" />

            <Sales v-else-if="page === 'sales'" />

            <Fabourites v-else-if="page === 'favourites'" />

            <RecentlyViewed v-else-if="page === 'recentlyviewed'" />

            <MembershipAbilities v-else-if="page === 'membershipAbilities'" />

            <YourAlerts v-else-if="page === 'alerts'" />

            <MessageCenter v-else-if="page === 'messageCenter'" />

        </section>

    </div>

</template>
