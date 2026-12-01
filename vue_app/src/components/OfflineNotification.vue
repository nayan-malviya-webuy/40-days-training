
<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isOffline = ref(!navigator.onLine);
const isDismissed = ref(false);

function checkNetworkStatus() {
    isOffline.value = !navigator.onLine;
    isDismissed.value = false;
}

function closeBanner() {
    isDismissed.value = true;
}

onMounted(() => {
    window.addEventListener("online", checkNetworkStatus);
    window.addEventListener("offline", checkNetworkStatus);
});

onUnmounted(() => {
    window.removeEventListener("online", checkNetworkStatus);
    window.removeEventListener("offline", checkNetworkStatus);
});
</script>

<template>
    <div
        v-if="isOffline && !isDismissed"
        class="cx-offline-banner"
        role="alert"
        aria-live="assertive"
    >
        <div class="cx-offline-message">
            <i class="fa-solid fa-circle-exclamation"></i>

            <p>
                <strong>You are currently offline</strong>
                <span>• Browse seamlessly once you are back online.</span>
            </p>
        </div>

        <button
            class="cx-offline-close"
            type="button"
            aria-label="Close offline banner"
            @click="closeBanner"
        >
            <i class="fa-solid fa-xmark"></i>
        </button>
    </div>
</template>

<style scoped>
.cx-offline-banner {
    width: 100%;
    min-height: 62px;
    background-color: #ffc400;
    color: #000;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 4.2%;
    gap: 15px;
}

.cx-offline-message {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
}

.cx-offline-message > i {
    font-size: 19px;
}

.cx-offline-message p {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 4px;
    margin: 0;
}

.cx-offline-message strong {
    font-weight: 600;
}

.cx-offline-close {
    width: 21px;
    height: 21px;
    border: none;
    border-radius: 50%;
    background-color: #000;
    color: #fff;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    flex-shrink: 0;
    font-size: 12px;
}

@media (max-width: 600px) {
    .cx-offline-banner {
        padding: 12px 16px;
    }

    .cx-offline-message {
        font-size: 13px;
    }

    .cx-offline-message > i {
        font-size: 16px;
    }
}
</style>
