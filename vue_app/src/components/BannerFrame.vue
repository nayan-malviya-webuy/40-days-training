<script setup>
import defaultFrame from '@/assets/images/banner-frame.svg' // default bg image

const {frameImage, classes} = defineProps({
    frameImage: { type: String, default: defaultFrame },
    classes: {type: String, default: ''}
})

// console.log(classes)
</script>

<template>
    <div :class="['rounded-2xl bg-cover bg-center p-2.5 h-[260px] cursor-pointer', classes]" :style="{ backgroundImage: `url(${frameImage})` }">
        <div class="h-full overflow-hidden rounded-xl">
            <slot />
        </div>
    </div>
</template>