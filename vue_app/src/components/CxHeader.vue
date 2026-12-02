
<template>
    <header class="w-full bg-primary text-white font-primary">

        <!-- Main Header -->
        <div class="mx-auto flex min-h-[100px] max-w-[1556px] items-center gap-10 px-5">

            <!-- Left Section: Menu + Logo -->
            <div class="flex shrink-0 items-center gap-8">

                <!-- Menu -->
                <button class="flex w-14 flex-col items-center justify-center gap-1 cursor-pointer" @click="controller.toggleSidebar()">
                    <i class="fa-solid fa-bars-staggered text-[27px]"></i>
                    <span class="text-base font-semibold">Menu</span>
                </button>

                <!-- Logo -->
                <a href="/" class="flex shrink-0 items-center">
                    <img
                        src="../assets/images/logo.png"
                        alt="CeX"
                        class="h-[52px] w-auto object-contain"
                    />
                </a>

            </div>

            <!-- Search Section -->
            <form
                class="flex h-[52px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-white"
            >
                <input
                    type="search"
                    placeholder="What do you want to buy?"
                    class="h-full w-full min-w-0 bg-transparent px-5 text-[17px] text-heading outline-none placeholder:text-muted"
                />

                <button
                    type="submit"
                    class="flex h-full w-[60px] shrink-0 items-center justify-center text-heading transition hover:text-primary"
                >
                    <i class="fa-solid fa-magnifying-glass text-xl"></i>
                </button>
            </form>

            <!-- Right Section -->
            <div class="flex shrink-0 items-center gap-10">

                <!-- Account -->
                <button
                    class="flex min-w-[65px] flex-col items-center justify-center gap-1 cursor-pointer"
                >
                    <i class="fa-regular fa-user text-[25px]"></i>
                    <span class="text-base font-semibold">Account</span>
                </button>

                <!-- Basket -->
                <a
                    href="/basket"
                    class="flex min-w-[65px] flex-col items-center justify-center gap-1 no-underline"
                >
                    <i class="fa-solid fa-basket-shopping text-[25px]"></i>
                    <span class="text-base font-semibold">Basket</span>
                </a>

                <!-- Sell Button -->
                <a
                    href="/sell"
                    class="flex h-[54px] w-[155px] shrink-0 items-center justify-center rounded-full bg-white text-base font-bold text-heading no-underline transition hover:bg-surface-secondary"
                >
                    Sell to CeX
                </a>

            </div>

        </div>

        <!-- Navigation -->
        <nav class="min-h-[49px]">
            <div class="mx-auto flex max-w-[1556px] items-center justify-center gap-9 overflow-x-auto px-5 py-3">

                <a href="/" class="whitespace-nowrap text-base font-semibold">Home</a>

                <a href="/gaming" class="whitespace-nowrap text-base font-semibold">Gaming</a>

                <a href="/phones" class="whitespace-nowrap text-base font-semibold">Phones</a>
            </div>
        </nav>

    </header>
</template>


<script setup>
import {useComponentController} from '@/store/componentController'
const controller = useComponentController();

</script>