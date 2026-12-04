<script setup>
import { onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import { useComponentController } from '@/store/componentController'

const controller = useComponentController()

const form = reactive({ email: '', password: '' })
const showPassword = ref(false)
const captchaVerified = ref(true) // Turnstile integrate hone par isse token se set karna
const loading = ref(false)
const error = ref('')

async function handleSubmit() {
    error.value = ''

    if (!form.email || !form.password) {
        error.value = 'Please enter your email and password.'
        return
    }
    if (!captchaVerified.value) {
        error.value = 'Please complete the verification.'
        return
    }

    try {
        loading.value = true
        // TODO: yaha API call (login)
        // await authStore.login(form)
        controller.closeModal()
    } catch (e) {
        error.value = 'Invalid email or password.'
    } finally {
        loading.value = false
    }
}

// Esc dabane par modal band
function onKeydown(e) {
    if (e.key === 'Escape') controller.closeModal()
}
onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
    <div class="relative p-8 font-primary text-heading">

        <div class="flex items-start justify-between">
            <h2 class="text-3xl font-bold">Account sign in</h2>
            <button type="button" aria-label="Close"
                class="grid size-9 place-items-center rounded-full cursor-pointer transition"
                @click="controller.closeModal()">
                <i class="fa-solid fa-xmark text-2xl"></i>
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
                <RouterLink to="/unlock-online-access" class="font-bold underline" @click="controller.closeModal()">
                    Unlock Online Access
                </RouterLink>
            </p>
        </div>


        <form class="mt-5" novalidate @submit.prevent="handleSubmit">


            <label for="signin-email" class="mb-2 block text-sm font-semibold">Email address</label>
            <input id="signin-email" v-model.trim="form.email" type="email" autocomplete="email"
                placeholder="Email address"
                class="h-[60px] w-full rounded-full bg-surface-secondary px-5 text-base outline-none placeholder:text-muted focus:ring-2 focus:ring-primary" />


            <label for="signin-password" class="mb-2 mt-5 block text-sm font-semibold">Password</label>
            <div class="relative">
                <input id="signin-password" v-model="form.password" :type="showPassword ? 'text' : 'password'"
                    autocomplete="current-password" placeholder="Password"
                    class="h-[60px] w-full rounded-full bg-surface-secondary pl-5 pr-14 text-base outline-none placeholder:text-muted focus:ring-2 focus:ring-primary" />
                <button type="button" :aria-label="showPassword ? 'Hide password' : 'Show password'"
                    class="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center cursor-pointer"
                    @click="showPassword = !showPassword">
                    <i :class="showPassword ? 'fa-regular fa-eye' : 'fa-regular fa-eye-slash'" class="text-xl"></i>
                </button>
            </div>


            <RouterLink to="/forgot-password" class="mt-5 inline-block text-base font-bold underline"
                @click="controller.closeModal()">
                Forgot your password?
            </RouterLink>

            <!-- <div class="mt-5 flex h-[80px] items-center justify-between rounded border border-black/10 bg-surface-secondary px-3">
                <div class="flex items-center gap-3">
                    <span class="grid size-9 place-items-center rounded-full bg-green-600 text-white">
                        <i class="fa-solid fa-check"></i>
                    </span>
                    <span class="text-base">Success!</span>
                </div>
                <span class="text-xs font-bold tracking-widest text-gray-700">CLOUDFLARE</span>
            </div> -->

            <p v-if="error" class="mt-4 text-sm font-semibold text-primary" role="alert">{{ error }}</p>


            <button type="submit" :disabled="loading"
                class="mt-5 h-[58px] w-full rounded-full bg-primary text-lg font-bold text-white cursor-pointer transition">
                {{ loading ? 'Signing in...' : 'Sign in' }}
            </button>
        </form>
    </div>
</template>