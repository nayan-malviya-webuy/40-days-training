import DefaultLayout from "@/layouts/DefaultLayout.vue";
import Home from "@/pages/Home.vue";
import { createWebHistory, createRouter } from "vue-router";

const routes = [
    {
        path : '/',
        component : DefaultLayout,
        children : [
            {
                path : '',
                component : Home
            }
        ] 
    }
]

export default createRouter({history : createWebHistory(), routes})