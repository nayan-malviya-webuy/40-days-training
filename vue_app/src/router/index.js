import DefaultLayout from "@/layouts/DefaultLayout.vue";
import { createWebHistory, createRouter } from "vue-router";

const routes = [
    {
        path : '/',
        component : DefaultLayout,
        children : [
            {
                path : '',
                component : () => import("@/pages/Home.vue")
            },
            {
                path : 'supercat',
                component : () => import("@/pages/Supercat.vue")
            },
            {
                path : 'search',
                component : () => import("@/pages/Search.vue")
            },
            {
                path : 'product/:id',
                component : () => import("@/pages/ProductDetails.vue")
            },
            {
                path : 'user/account',
                component : () => import("@/pages/Account.vue")
            }
        ] 
    }
]

export default createRouter({history : createWebHistory(), routes})