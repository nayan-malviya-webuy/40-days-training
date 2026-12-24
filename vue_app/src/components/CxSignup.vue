<script setup>
import AppIcon from '@/components/AppIcon.vue'
import { reactive, ref } from 'vue'
import { useComponentController } from '@/store/componentController'
import { patterns } from '@/utils/patterns'
import { fakeAuthApi } from '@/api/fakeAuth'

const controller = useComponentController()

const form = reactive({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    countryCode: '',
    phone: '',
    emailUpdates: false,
    smsUpdates: false,
    acceptTerms: false,
})

const ValidateName = (e) => {
    e.target.value = e.target.value.replace(/[^a-zA-Z\s]/g, '')
}

const validate = (value, pattern) => {
    return pattern.test(value)
} 


// country code dynamically lana hai....
const countryCodes = [
    { label: 'IN +91', value: '+91' },
    { label: 'UK +44', value: '+44' },
    { label: 'US +1', value: '+1' },
    { label: 'AE +971', value: '+971' },
]

const showPassword = ref(false)
const loading = ref(false)
const error = ref('')
const isSignupSuccess = ref(false)

async function handleSubmit() {
    error.value = ''

    if (!form.firstName || !form.lastName || !form.email || !form.password) {
        error.value = 'Please fill in all required fields.'
        return
    }


    if(!validate(form.email, patterns.email)){
        error.value = 'Please fill a valid email'
        return
    }

    if (!validate(form.password, patterns.password)) {
        error.value = 'Password must be at least 8 characters including atlease one number, one capital and one special character.'
        return
    }

    if (form.phone && !form.countryCode) {
        error.value = 'Please select a country code.'
        return
    }

    if (!form.acceptTerms) {
        error.value = 'You must accept the Terms & Conditions to continue.'
        return
    }

    try {
        loading.value = true
        fakeAuthApi.signup({ ...form })
            .then(data => {
                if(Number(data.status) === 200){
                    isSignupSuccess.value = true
                    setTimeout(() => {
                        controller.switchModal('signin')
                    }, 3000);
                }else{
                    console.log('backene se rsp aya')
                    error.value = data.message
                }
            }).catch(err => {
                error.value = err?.response?.data?.message || err?.response?.data?.status 
                console.log(err)
            })
    } catch (e) {
        error.value = 'Could not create account. Please try again.'
    } finally {
        loading.value = false
    }
}

</script>

<template>
    <div class="relative p-8 font-primary text-heading">

        <!-- Header -->
        <div class="flex items-start justify-between">
            <h2 class="text-3xl font-bold">Sign Up</h2>
            <button
                type="button"
                aria-label="Close"
                class="grid size-9 place-items-center rounded-full cursor-pointer transition"
                @click="controller.closeModal()"
            >
                <AppIcon name="xmark" class="text-2xl" />
            </button>
        </div>

        <!-- Signup Successfull -->
         <div v-if="isSignupSuccess" class="mt-3 bg-green-100 text-center rounded-xl py-2">
            Signup Successfull.. you can login to access account
         </div>


        <!-- Links -->
        <div class="mt-3 text-base">
            <p class="flex flex-wrap items-center gap-x-3">
                <span>Already have an account?</span>
                <button type="button" class="font-bold underline cursor-pointer" @click="controller.switchModal('signin')">
                    Login here
                </button>
            </p>
            <p class="flex flex-wrap items-center gap-x-3">
                <span>Already signed up in-store?</span>
                <RouterLink to="/" class="font-bold underline" @click="controller.closeModal()">
                    Unlock Online Access
                </RouterLink>
            </p>
        </div>

        <!-- Form -->
        <form class="mt-3" novalidate @submit.prevent="handleSubmit">

            <div class="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">

                <!-- First name -->
                <div>
                    <label for="signup-first" class="mb-2 block text-sm font-semibold">First name</label>
                    <input
                        id="signup-first"
                        v-model.trim="form.firstName"
                        type="text"
                        autocomplete="given-name"
                        placeholder="First name"
                        class="h-[60px] w-full rounded-full bg-surface-secondary px-5 text-base outline-none placeholder:text-muted"
                        @input="ValidateName"  
                    />
                </div>

                <!-- Last name -->
                <div>
                    <label for="signup-last" class="mb-2 block text-sm font-semibold">Last name</label>
                    <input
                        id="signup-last"
                        v-model.trim="form.lastName"
                        type="text"
                        autocomplete="family-name"
                        placeholder="Last name"
                        class="h-[60px] w-full rounded-full bg-surface-secondary px-5 text-base outline-none placeholder:text-muted"
                        @input="ValidateName"
                    />
                </div>

                <!-- Email -->
                <div>
                    <label for="signup-email" class="mb-2 block text-sm font-semibold">Email address</label>
                    <input
                        id="signup-email"
                        v-model.trim="form.email"
                        type="email"
                        autocomplete="email"
                        placeholder="Email address"
                        class="h-[60px] w-full rounded-full bg-surface-secondary px-5 text-base outline-none placeholder:text-muted"
                    />
                </div>

                <!-- Password -->
                <div>
                    <label for="signup-password" class="mb-2 block text-sm font-semibold">Password</label>
                    <div class="relative">
                        <input
                            id="signup-password"
                            v-model="form.password"
                            :type="showPassword ? 'text' : 'password'"
                            autocomplete="new-password"
                            placeholder="Password"
                            class="h-[60px] w-full rounded-full bg-surface-secondary pl-5 pr-14 text-base outline-none placeholder:text-muted"
                        />
                        <button
                            type="button"
                            :aria-label="showPassword ? 'Hide password' : 'Show password'"
                            class="absolute right-4 top-1/2 grid size-9 -translate-y-1/2 place-items-center cursor-pointer"
                            @click="showPassword = !showPassword"
                        >
                            <AppIcon :name="showPassword ? 'eye' : 'eye-slash'" class="text-xl" />
                        </button>
                    </div>
                </div>

                <!-- Contact number -->
                <div class="sm:col-span-1">
                    <label for="signup-phone" class="mb-2 block text-sm font-semibold">Contact number(optional)</label>
                    <div class="flex h-[60px] items-center overflow-hidden rounded-full bg-surface-secondary">
                        <div class="relative h-full shrink-0 border-r border-black/10">
                            <select
                                v-model="form.countryCode"
                                aria-label="Country code"
                                class="h-full w-[110px] cursor-pointer appearance-none bg-transparent pl-5 pr-8 text-base outline-none"
                                :class="form.countryCode ? '' : 'text-muted'"
                            >
                                <option value="" disabled>CC ##</option>
                                <option v-for="c in countryCodes" :key="c.label" :value="c.value">{{ c.label }}</option>
                            </select>
                            <AppIcon name="chevron-down" class="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm" />
                        </div>
                        <input
                            id="signup-phone"
                            v-model.trim="form.phone"
                            type="tel"
                            inputmode="numeric"
                            autocomplete="tel-national"
                            placeholder="00000000000"
                            class="h-full min-w-0 flex-1 bg-transparent px-4 text-base outline-none placeholder:text-muted"
                        />
                    </div>
                </div>
            </div>

            <!-- Checkboxes -->
            <div class="mt-6 space-y-3 text-base">
                <label class="flex cursor-pointer items-center gap-3">
                    <input v-model="form.emailUpdates" type="checkbox" class="size-5 shrink-0 cursor-pointer rounded border-2 border-black/60 accent-primary" />
                    <span>Keep me up to date via email.</span>
                </label>

                <label class="flex cursor-pointer items-center gap-3">
                    <input v-model="form.smsUpdates" type="checkbox" class="size-5 shrink-0 cursor-pointer rounded border-2 border-black/60 accent-primary" />
                    <span>Keep me up to date via SMS and Whatsapp.</span>
                </label>

                <label class="flex cursor-pointer items-start gap-3">
                    <input v-model="form.acceptTerms" type="checkbox" class="mt-0.5 size-5 shrink-0 cursor-pointer rounded border-2 border-black/60 accent-primary" />
                    <span>
                        I confirm that I am 13 years of age or older and I accept the
                        <RouterLink to="/terms" class="underline" @click="controller.closeModal()">Terms &amp; Conditions</RouterLink>
                        and
                        <RouterLink to="/privacy" class="underline" @click="controller.closeModal()">Privacy Policy</RouterLink>.
                    </span>
                </label>
            </div>

            <!-- Error -->
            <p v-if="error" class="mt-4 text-sm font-semibold text-primary" role="alert">{{ error }}</p>

            <!-- Submit -->
            <button
                type="submit"
                :disabled="loading"
                class="mt-3 h-[58px] w-full rounded-full bg-primary text-lg font-bold text-white cursor-pointer transition disabled:cursor-not-allowed disabled:opacity-60"
            >
            Create Account
            </button>
        </form>
    </div>
</template>