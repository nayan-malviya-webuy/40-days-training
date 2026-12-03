import { defineStore } from "pinia";

export const useComponentController = defineStore('app', {
    state: () =>  ({
        isSidebarOpen: false,
        activeAuthModal: false
    }),

    actions: {
        toggleSidebar(){
            this.isSidebarOpen = !this.isSidebarOpen
        },

        openModal(){
            this.activeAuthModal = true;
        },

        closeModal(){
            this.activeAuthModal = false;
        }
    }
})