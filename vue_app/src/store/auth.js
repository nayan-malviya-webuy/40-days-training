
import { defineStore } from 'pinia'

const ACCESS_TOKEN_KEY = 'access_token'
const REFRESH_TOKEN_KEY = 'refresh_token'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        accessToken: localStorage.getItem(ACCESS_TOKEN_KEY) || '',
        refreshToken: localStorage.getItem(REFRESH_TOKEN_KEY) || '',
        user: null,
    }),

    getters: {
        isLoggedIn: (state) => !!state.accessToken,
    },

    actions: {
        setTokens(accessToken, refreshToken ) {
            this.accessToken = accessToken
            this.refreshToken = refreshToken

            localStorage.setItem(ACCESS_TOKEN_KEY, accessToken)
            localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
        },

        setUser(user) {
            this.user = user
        },

        logout() {
            this.accessToken = ''
            this.refreshToken = ''
            this.user = null

            localStorage.removeItem(ACCESS_TOKEN_KEY)
            localStorage.removeItem(REFRESH_TOKEN_KEY)
        },
    },
})
