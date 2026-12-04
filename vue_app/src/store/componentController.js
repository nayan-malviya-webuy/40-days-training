import { defineStore } from "pinia";

export const useComponentController = defineStore('app', {
    state: () => ({
        isSidebarOpen: false,
        activeAuthModal: '', // null | 'signin' | 'signup'
        prevOverflow: ''
    }),

    actions: {
        toggleSidebar() {
            this.isSidebarOpen = !this.isSidebarOpen
        },

        openModal(type = 'signin') {
            // pehle se khula ho to sirf type badlo, overflow dobara save mat karo
            if (!this.activeAuthModal) {
                this.prevOverflow = document.body.style.overflow
                document.body.style.overflow = 'hidden'
            }
            console.log(type)
            console.log(this.activeAuthModal)
            this.activeAuthModal = type
        },

        switchModal(type) {
            this.activeAuthModal = type
        },

        closeModal() {
            document.body.style.overflow = this.prevOverflow
            this.activeAuthModal = null
        }
    }
})