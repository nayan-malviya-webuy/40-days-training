<script setup>
import { computed } from 'vue';

const props = defineProps({
    name: {
        type: String,
        required: true
    }
});


const ICONS = {
    'bars-staggered': {
        stroke: true,
        paths: ['M3 6h14', 'M7 12h14', 'M3 18h14']
    },
    search: {
        stroke: true,
        paths: ['M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14z', 'M20 20l-3.85-3.85']
    },
    user: {
        stroke: true,
        paths: ['M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2', 'M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z']
    },
    basket: {
        stroke: true,
        paths: [
            'M5 11h14l-1.5 8.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L5 11z',
            'M3 11h18',
            'M9 11l3-6',
            'M15 11l-3-6',
            'M10 15v2',
            'M14 15v2'
        ]
    },
    xmark: {
        stroke: true,
        paths: ['M18 6L6 18', 'M6 6l12 12']
    },
    'chevron-up': {
        stroke: true,
        paths: ['M18 15l-6-6-6 6']
    },
    'chevron-down': {
        stroke: true,
        paths: ['M6 9l6 6 6-6']
    },
    'chevron-right': {
        stroke: true,
        paths: ['M9 18l6-6-6-6']
    },
    check: {
        stroke: true,
        paths: ['M20 6L9 17l-5-5']
    },
    plus: {
        stroke: true,
        paths: ['M12 5v14', 'M5 12h14']
    },
    eye: {
        stroke: true,
        paths: [
            'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z',
            'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'
        ]
    },
    'eye-slash': {
        stroke: true,
        paths: [
            'M17.94 17.94A10.07 10.07 0 0 1 12 19c-6.5 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94',
            'M9.9 5.24A9.12 9.12 0 0 1 12 5c6.5 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19',
            'M14.12 14.12a3 3 0 1 1-4.24-4.24',
            'M2 2l20 20'
        ]
    },
    heart: {
        stroke: true,
        paths: [
            'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
        ]
    },
    'heart-solid': {
        stroke: false,
        paths: [
            'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z'
        ]
    },
    'star-solid': {
        stroke: false,
        paths: [
            'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z'
        ]
    },
    store: {
        stroke: true,
        paths: [
            'M3 9l1.5-5h15L21 9',
            'M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0',
            'M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8',
            'M10 21v-5h4v5'
        ]
    },
    'circle-exclamation': {
        stroke: false,
        paths: [
            'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 5h2v7h-2V7zm0 9h2v2h-2v-2z'
        ]
    },
    'circle-info': {
        stroke: true,
        paths: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 16v-4', 'M12 8h.01']
    },
    cube: {
        stroke: true,
        paths: [
            'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z',
            'M3.27 6.96L12 12.01l8.73-5.05',
            'M12 22.08V12'
        ]
    },
    tag: {
        stroke: true,
        paths: [
            'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z',
            'M7 7h.01'
        ]
    },
    'clock-rotate-left': {
        stroke: true,
        paths: ['M3 12a9 9 0 1 0 3-6.7L3 8', 'M3 3v5h5', 'M12 7v5l3 2']
    },
    truck: {
        stroke: true,
        paths: [
            'M1 3h15v13H1z',
            'M16 8h4l3 3v5h-7V8z',
            'M5.5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
            'M18.5 16a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z'
        ]
    },
    'shield-halved': {
        stroke: true,
        paths: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M12 2v20']
    },
    instagram: {
        stroke: false,
        paths: [
            'M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'
        ]
    },
    facebook: {
        stroke: false,
        paths: [
            'M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z'
        ]
    },
    youtube: {
        stroke: false,
        paths: [
            'M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.54 12 3.54 12 3.54s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z'
        ]
    },
    'x-twitter': {
        stroke: false,
        paths: [
            'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z'
        ]
    },
    apple: {
        stroke: false,
        paths: [
            'M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z'
        ]
    },
    'google-play': {
        stroke: false,
        paths: [
            'M3.61 1.814L13.793 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .61-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z'
        ]
    }
};

const icon = computed(() => ICONS[props.name] || { stroke: false, paths: [] });
</script>

<template>
    <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        :fill="icon.stroke ? 'none' : 'currentColor'"
        :stroke="icon.stroke ? 'currentColor' : 'none'"
        :stroke-width="icon.stroke ? 2 : undefined"
        :stroke-linecap="icon.stroke ? 'round' : undefined"
        :stroke-linejoin="icon.stroke ? 'round' : undefined"
        class="inline-block h-[1em] w-[1em] shrink-0 align-[-0.125em]"
    >
        <path v-for="(d, index) in icon.paths" :key="index" :d="d" />
    </svg>
</template>
