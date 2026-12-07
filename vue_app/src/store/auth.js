import { defineStore } from "pinia";

const TOKEN_KEY = 'token'

export const useAuthStore = defineStore('auth', {
    state : () => ({
        token: localStorage.getItem(TOKEN_KEY) || '',
        user: null
    }),

    getters: {
        isLoggedIn: (state) => !!state.token
    },

    actions:{
        setToken(token){
            this.token = token
            localStorage.setItem(TOKEN_KEY, token)
        },

        setUser(user){
            this.user = user
        },

        logout(){
            this.token = ''
            this.user = null
            localStorage.removeItem(TOKEN_KEY)
        }
    }
})