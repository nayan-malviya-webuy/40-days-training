<!-- Main and very important page in user/account visible after signing  to show left nav (sidebar) and pages -->

<script setup>
import AddressPage from '@/components/account/AddressPage.vue';
import Cancel from '@/components/account/Cancel.vue';
import MemberShipPage from '@/components/account/MemberShipPage.vue';
import MyAccountSideNav from '@/components/account/MyAccountSideNav.vue';
import Paypal from '@/components/account/Paypal.vue';
import Profile from '@/components/account/Profile.vue';
import SavedPaymentCard from '@/components/account/SavedPaymentCard.vue';
import CxBreadcrumb from '@/components/CxBreadcrumb.vue';
import BankDetails from '@/components/account/BankDetails.vue';

import { computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Purchase from '@/components/account/Purchase.vue';
import Sales from '@/components/account/Sales.vue';
import Fabourites from '@/components/account/Fabourites.vue';
import RecentlyViewed from '@/components/account/RecentlyViewed.vue';
import MembershipAbilities from '@/components/account/MembershipAbilities.vue';
import YourAlerts from '@/components/account/YourAlerts.vue';
import MessageCenter from '@/components/account/MessageCenter.vue';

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

        <main class="w-full min-w-0 md:w-[75%] lg:w-[80%]">
            <Purchase v-if="page === 'purchase'" :activeSlotName="tab" />

            <Profile v-if="page === 'profile'" />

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

        </main>

    </div>

</template>
