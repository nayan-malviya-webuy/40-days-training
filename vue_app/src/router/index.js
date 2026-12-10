import DefaultLayout from "@/layouts/DefaultLayout.vue";
import Account from "@/pages/Account.vue";
import Home from "@/pages/Home.vue";
import ProductDetails from "@/pages/ProductDetails.vue";
import Search from "@/pages/Search.vue";
import Supercat from "@/pages/Supercat.vue";
import { createWebHistory, createRouter } from "vue-router";

const routes = [
    {
        path : '/',
        component : DefaultLayout,
        children : [
            {
                path : '',
                component : Home
            },
            {
                path : 'supercat',
                component : Supercat
            },
            {
                path : 'search',
                component : Search
            },
            {
                path : 'product/:id',
                component : ProductDetails
            },
            {
                path : 'user/account',
                component : Account
            }
        ] 
    }
]

export default createRouter({history : createWebHistory(), routes})