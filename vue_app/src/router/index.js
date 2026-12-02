import DefaultLayout from "@/layouts/DefaultLayout.vue";
import Home from "@/pages/Home.vue";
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
            }
        ] 
    }
]

export default createRouter({history : createWebHistory(), routes})