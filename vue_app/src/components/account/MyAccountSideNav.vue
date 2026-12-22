<!-- main Sidemenu(left sidebar) in user/account responsible for switching pages in user/account -->

<script setup>
import AppIcon from '@/components/AppIcon.vue';
import router from '@/router';
import { useAuthStore } from '@/store/auth';
import { computed, watch } from 'vue';
import { useRoute } from 'vue-router';

const {activeTab} = defineProps({
    activeTab: {
        type: String,
        default: 'profile'
    }
});

const route = useRoute()

const authStore = useAuthStore()
const currentActiveTab = computed(() => route.query.tab || activeTab)


async function changeTab(tab) {

    // console.log("something ")
    if (tab === 'logout') {
        authStore.logout()

        await router.replace({
            path: '/',
            replace: true
        })

        return
    }

    router.push({
        path: '/user/account',
        query: {
            tab
        }
    });
}

const navigationGroups = [
    {
        type: 'quick',
        links: [
            { label: 'Your Purchase', value: 'purchase', icon: 'cube' },
            { label: 'Your Sales', value: 'sales', icon: 'tag' },
            { label: 'Favourites', value: 'favourites', icon: 'heart' },
            { label: 'Recently Viewed', value: 'recentlyviewed', icon: 'clock-rotate-left' }
        ]
    },
    {
        links: [
            { label: 'Your Profile', value: 'profile' },
            { label: 'Your Address', value: 'address' }
        ]
    },
    {
        links: [
            { label: 'Your Membership Card', value: 'membershipCard' },
            { label: 'Membership Abilities', value: 'membershipAbilities' },
            { label: 'Your Alerts', value: 'alerts' }
        ]
    },
    {
        links: [
            { label: 'Message Center', value: 'messageCenter' },
            { label: 'Your Saved Payment Cards', value: 'cards' },
            { label: 'Your Bank Details', value: 'bankDetails' },
            { label: 'Your Paypal Account Details', value: 'paypal' },
            { label: 'Cancel My Account', value: 'cancel' },
            { label: 'Log Out', value: 'logout' }
        ]
    }
];
</script>

<template>
    <aside class="min-h-[200px] border border-gray-300 rounded-xl">
        <h2 class="font-semibold text-2xl m-4 mb-2">
            Hi Nayan
        </h2>

        <div class="flex flex-col m-4 text-base">
            <strong class="font-semibold">Account Number:</strong>
            <span>9029 0212 7737 7089 88</span>
        </div>

        <div v-for="(group, index) in navigationGroups" :key="index" :class="group.type === 'quick'
            ? 'flex flex-col mt-8'
            : 'border-t border-gray-300'">
            <button v-for="link in group.links" @click="changeTab(link.value)" :key="link.value" :class="[
                'w-full border-0 outline-none px-[30px] py-[18px] flex items-center gap-3 text-left cursor-pointer transition-colors duration-200',
                group.type === 'quick'
                    ? 'text-base font-black'
                    : 'text-sm font-semibold',
                currentActiveTab === link.value
                    ? 'bg-[#e20a03] text-white'
                    : 'bg-transparent text-black hover:bg-[#e20a03] hover:text-white'
            ]">
                <span v-if="link.icon"
                    class="shrink-0 rounded-[6px] bg-black text-white flex items-center justify-center py-1 px-3">
                    <AppIcon :name="link.icon" />
                </span>

                {{ link.label }}
            </button>
        </div>
    </aside>
</template>
