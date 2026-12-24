<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { reactive, ref } from 'vue'
import { useComponentController } from '@/store/componentController'
import router from '@/router'
import { fakeAuthApi } from '@/api/fakeAuth'
import { useAuthStore } from '@/store/auth'

const controller = useComponentController()

const form = reactive({ email: '', password: '' })
const showPassword = ref(false)
const loading = ref(false)
const error = ref('')


const auth = useAuthStore()

async function handleSubmit() {
    error.value = ''

    if (!form.email || !form.password) {
        error.value = 'Please enter your email and password.'
        return
    }

    try {
        loading.value = true



        fakeAuthApi.login({ email: form.email, password: form.password })
            .then(data => {
                if(Number(data.status) === 200){
                    auth.setTokens(data.accessToken, data.refreshToken)
                    controller.closeModal()
                    router.push('/')
                }else{
                    error.value = data.message
                }
            }).catch(err => {
                error.value = err?.response?.data?.message || err?.response?.data?.status 
                console.log(err)
            })

    } catch (e) {
        error.value = 'Invalid email or password.'
    } finally {
        loading.value = false
    }
}

</script>

<template>
    <div class="relative p-8 font-primary text-heading">

        <div class="flex items-start justify-between">
            <h2 class="text-3xl font-bold">Account sign in</h2>
            <button type="button" aria-label="Close"
                class="grid size-9 place-items-center rounded-full cursor-pointer transition"
                @click="controller.closeModal()">
                <AppIcon name="xmark" class="text-2xl" />
            </button>
        </div>

        <div class="mt-6 space-y-3 text-base">
            <p class="flex flex-wrap items-center gap-x-3">
                <span>Don’t have an account?</span>
                <button type="button" class="font-bold underline cursor-pointer"
                    @click="controller.switchModal('signup')">
                    Create an account
                </button>
            </p>
            <p class="flex flex-wrap items-center gap-x-3">
                <span>Already signed up in-store?</span>
                <RouterLink to="/" class="font-bold underline" @click="controller.closeModal()">
                    Unlock Online Access
                </RouterLink>
            </p>
        </div>


        <form class="mt-5" novalidate @submit.prevent="handleSubmit">


            <label for="signin-email" class="mb-2 block text-sm font-semibold">Email address</label>
            <input id="signin-email" v-model.trim="form.email" type="email" autocomplete="email"
                placeholder="Email address"
                class="h-[60px] w-full rounded-full bg-surface-secondary px-5 text-base outline-none placeholder:text-muted " />


            <label for="signin-password" class="mb-2 mt-5 block text-sm font-semibold">Password</label>
            <div class="relative">
                <input id="signin-password" v-model="form.password" :type="showPassword ? 'text' : 'password'"
                    autocomplete="current-password" placeholder="Password"
                    class="h-[60px] w-full rounded-full bg-surface-secondary pl-5 pr-14 text-base outline-none placeholder:text-muted" />
                <button type="button" :aria-label="showPassword ? 'Hide password' : 'Show password'"
                    class="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center cursor-pointer"
                    @click="showPassword = !showPassword">
                    <AppIcon :name="showPassword ? 'eye' : 'eye-slash'" class="text-xl" />
                </button>
            </div>


            <RouterLink class="mt-5 inline-block text-base font-bold underline"
                @click="controller.closeModal()">
                Forgot your password?
            </RouterLink>

            <p v-if="error" class="mt-4 text-sm font-semibold text-primary" role="alert">{{ error }}</p>


            <button type="submit" :disabled="loading"
                class="mt-5 h-[58px] w-full rounded-full bg-primary text-lg font-bold text-white cursor-pointer transition">
                {{ loading ? 'Signing in...' : 'Sign in' }}
            </button>
        </form>
    </div>
</template>