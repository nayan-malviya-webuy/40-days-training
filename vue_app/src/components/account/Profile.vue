<!-- Profile page in user/Account -->

<script setup>
import AppIcon from '@/components/AppIcon.vue';

const profileSections = [
    {
        title: 'Personal Info',
        action: 'Edit',
        fields: [
            { label: 'First Name', value: 'Nayan' },
            { label: 'Last Name', value: 'Malviya' }
        ]
    },
    {
        title: 'Email Address',
        action: 'Edit',
        fields: [
            { label: 'Email Address', value: 'nayanmalviya75@gmail.com' }
        ]
    },
    {
        title: 'Contact Number',
        action: 'Add',
        fields: []
    },
    {
        title: 'Password',
        action: null,
        fields: []
    },
    {
        title: 'Marketing Preferences',
        action: 'Edit',
        fields: [
            { label: 'Keep me up to date via email.' },
            { label: 'Keep me up to date via SMS and Whatsapp.' }
        ]
    }
];
</script>

<template>
    <div class="">
        <h2 class="text-2xl md:text-3xl font-semibold mb-10">
            Your Profile
        </h2>

        <div class="flex flex-col gap-5">

            <section
                v-for="section in profileSections"
                :key="section.title"
                class="border border-gray-300 rounded-[20px] p-5"
            >
                <div class="flex items-center justify-between mb-5">
                    <h3 class="text-2xl font-semibold">
                        {{ section.title }}
                    </h3>

                    <button
                        v-if="section.action"
                        class="bg-[#1b1b1b] text-white rounded-full px-5 py-1.5 text-sm font-medium"
                    >
                        {{ section.action }}
                    </button>
                </div>

                <div
                    v-if="section.fields.length && section.title !== 'Marketing Preferences'"
                    class="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                    <div
                        v-for="field in section.fields"
                        :key="field.label"
                        class="flex flex-col gap-2"
                    >
                        <span class="font-semibold">
                            {{ field.label }}
                        </span>

                        <span class="text-lg">
                            {{ field.value }}
                        </span>
                    </div>
                </div>

                <div v-if="section.title === 'Password'">
                    <button class="font-semibold underline text-base">
                        Reset Password
                    </button>
                </div>

                <div
                    v-if="section.title === 'Marketing Preferences'"
                    class="flex flex-col gap-4"
                >
                    <div
                        v-for="field in section.fields"
                        :key="field.label"
                        class="flex items-center gap-3"
                    >
                        <AppIcon name="xmark" class="text-sm" />
                        <span class="text-lg">
                            {{ field.label }}
                        </span>
                    </div>
                </div>

            </section>

        </div>
    </div>
</template>
