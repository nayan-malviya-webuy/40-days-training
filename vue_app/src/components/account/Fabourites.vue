<!-- Fabourites Page in user/account -->



<script setup>
import CxTabs from '../CxTabs.vue';
import FavouritesMyList from './FavouritesMyList.vue';

const fabsTabs = [
    {
        name: 'mylist',
        label: 'My List',
        component: FavouritesMyList
    }
]



</script>

<template>
    <h2 class="text-2xl md:text-3xl font-semibold mb-10">
        Favourites
    </h2>

    <CxTabs :tabs="fabsTabs" />
</template>