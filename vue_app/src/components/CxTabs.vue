<!--  This is a main component responsible to make tabs(slots) in pages like in Your Purchase page in user/account  
        have three tabs active, completed, cancelled   those can be create by this component by just importing
        and using where you want by providing just tabs

        const purchaseTabs = [
            {
                name: 'active',
                label: 'Active',
                component: PurchaseActive   // make these components and just provide here
            },
            {
                name : 'completed',
                label : 'Completed',
                component : PurchaseCompleted
            },
            {
                name : 'cancelled',
                label : 'Cancelled',
                component : PurchaseCancelled
            }
        ]  



        <CxTabs :tabs="purchaseTabs" />  // can be used like this
-->


<script setup>
import router from '@/router';
import { computed, ref, watch } from 'vue'

const props = defineProps({
    tabs: {
        type: Array,
        required: true
    },
    active: {
        type: String,
        default: ''
    }
})

const activeSlotName = router.currentRoute.value.query.slotName

const internalActiveTab = ref(
    props.tabs.some(tab => tab.name === props.active)
        ? props.active
        : props.tabs.some(tab => tab.name === activeSlotName)
            ? activeSlotName
            : props.tabs[0]?.name
)


watch(
    () => props.active,
    (newValue) => {
        if (newValue) {
            internalActiveTab.value = newValue
        }
    }
)

const activeTab = computed(() => {
    return props.tabs.find(
        tab => tab.name === internalActiveTab.value
    )
})

function changeTab(slotName) {
    internalActiveTab.value = slotName

    router.push({
        query: {
            ...router.currentRoute.value.query,
            'slotName': slotName
        }
    });
}
</script>

<template>
    <div class="w-full mx-2">

        <div class="flex items-center gap-7 border-b-4 border-red-100">

            <button v-for="tab in tabs" :key="tab.name" @click="changeTab(tab.name)"
                class="relative pb-2 text-md font-semibold transition-colors cursor-pointer" :class="internalActiveTab === tab.name
                    ? 'text-black'
                    : 'text-gray-600'">
                {{ tab.label }}

                <span v-if="internalActiveTab === tab.name"
                    class="absolute bottom-[-4px] left-0 h-1 w-full bg-primary"></span>
            </button>

        </div>

        <div class="mt-10">
            <component class="mx-2" v-if="activeTab" :is="activeTab.component" v-bind="activeTab.props || {}" />
        </div>

    </div>
</template>
