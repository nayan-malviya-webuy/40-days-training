<script setup>
import AppIcon from '@/components/AppIcon.vue';
import { useAuthStore } from '@/store/auth';
import { useCmsStore } from '@/store/cms';
import { useComponentController } from '@/store/componentController'
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

const controller = useComponentController();
const cms = useCmsStore();

const route = useRoute();
const router = useRouter();

const catPages = cms.getNameAndIdOfCats();

const auth = useAuthStore()

const stext = ref('');

const handleSearch = () => {
    // console.log('kuchh to search krne kee kosis kee jaa rhee hai')
    const searchText = stext.value.trim();

    // console.log(searchText + ' search krne kee kosis kee jaa rhee hai')

    if (!searchText) return;

    if (route.path === '/search') {
        router.replace({
            query: {
                ...route.query,
                stext: searchText
            }
        });
    } else {
        router.push({
            path: '/search',
            query: {
                stext: searchText
            }
        });
    }
}
</script>


<template>
    <header class="w-full bg-primary text-white font-primary">

        <!-- Main Header -->
        <div class="mx-auto flex min-h-[100px] max-w-[1556px] justify-between items-center gap-1 md:gap-10 px-2 sm:px-8">

            <!-- Left Section: Menu + Logo -->
            <div class="flex shrink-0 items-center gap-2 md:gap-8">

                <!-- Menu -->
                <button class="flex w-14 flex-col items-center justify-center gap-1 cursor-pointer"
                    @click="controller.toggleSidebar()">
                    <AppIcon name="bars-staggered" class="text-[34px]" />
                    <span class="text-base font-semibold hidden md:inline">Menu</span>
                </button>

                <!-- Logo -->
                <RouterLink to="/" class="flex shrink-0 items-center">
                    <img src="../assets/images/logo.png" alt="CeX" class="h-[45px] md:h-[52px] w-auto object-contain" />
                </RouterLink>

            </div>

            <!-- Search Section -->
            <form @submit.prevent="handleSearch" 
                class="flex h-[52px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-white hidden lg:flex">
                <input v-model="stext" type="search" placeholder="What do you want to buy?"
                    class="h-full w-full min-w-0 bg-transparent px-5 text-[17px] text-heading outline-none placeholder:text-muted" />

                <button type="submit"
                    class="flex h-full w-[60px] shrink-0 items-center justify-center text-heading transition hover:text-primary">
                    <AppIcon name="search" class="text-xl" />
                </button>
            </form>

            <!-- Right Section -->
            <div class="flex shrink-0 items-center gap-4 md:gap-8">

                <!-- Account -->
                <button class="flex flex-col items-center justify-center gap-1 cursor-pointer"
                    @click="auth.isLoggedIn ? router.push('/user/account?tab=address') : controller.openModal()">
                    <AppIcon name="user" class="text-[30px]" />
                    <span class="text-base font-semibold hidden md:inline">Account</span>
                </button>

                <!-- Basket -->
                <RouterLink to="/" class="flex flex-col items-center justify-center gap-1 no-underline">
                    <AppIcon name="basket" class="text-[30px]" />
                    <span class="text-base font-semibold hidden md:inline">Basket</span>
                </RouterLink>

                <!-- Sell Button -->
                <RouterLink to="/"
                    class="flex h-[54px] px-4 shrink-0 items-center justify-center rounded-full bg-white text-sm base:text-base font-bold text-heading no-underline transition hover:bg-surface-secondary">
                    Sell to CeX
                </RouterLink>

            </div>

        </div>

        <form @submit.prevent="handleSearch" 
                class="flex h-[52px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-white lg:hidden mx-20 md:mx-30 my-3">
                <input v-model="stext" type="search" placeholder="What do you want to buy?"
                    class="h-full w-full min-w-0 bg-transparent px-5 text-[17px] text-heading outline-none placeholder:text-muted" />

                <button type="submit"
                    class="flex h-full w-[60px] shrink-0 items-center justify-center text-heading transition hover:text-primary">
                    <AppIcon name="search" class="text-xl" />
                </button>
            </form>

        <!-- Navigation -->
        <nav class="min-h-[49px]" aria-label="Main Navigation (Pages)">
            <div class="mx-auto flex max-w-[1556px] items-center justify-center gap-6 overflow-x-auto px-5 py-3">

                <RouterLink to="/" class="whitespace-nowrap text-sm font-semibold">Home</RouterLink>

                <RouterLink v-for="catPage in catPages" :key="catPage.catPageId" :to="{
                    path: '/supercat',
                    query: {
                        superCatId: catPage.catPageId,
                        superCatName: catPage.catPageName,
                    },
                }" class="whitespace-nowrap text-sm font-semibold cursor-pointer">
                    {{ catPage.catPageName }}
                </RouterLink>
            </div>
        </nav>

    </header>
</template>
