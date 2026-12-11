<template>
    <!-- key badalte hi poora andar ka content destroy hoke naya ban jaata hai -->
    <div v-if="catPageData" :key="superCatPageId">
        <CxBreadcrumb :items="breadcrumbItems" />

        <BannerCarousel
            v-if="banner?.enable"
            class="cx-container mt-1 h-[250px]"
            :banners="banner.bannerImages"
            :frame-image="banner.frameImage"
            :is-lcp="true"
        />

        <CXCarouselSection
            v-for="section in sections"
            :key="section.endpoint"
            class="my-20 me-0 mt-2"
            :title="section.title"
            :endpoint="section.endpoint"
        />
    </div>

    <p v-else class="cx-container">Category not found</p>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BannerCarousel from '@/components/BannerCarousel.vue'
import CxBreadcrumb from '@/components/CxBreadcrumb.vue'
import CXCarouselSection from '@/components/CXCarouselSection.vue'
import { useCmsStore } from '@/store/cms'

const cms = useCmsStore()
const route = useRoute()

const superCatPageId = computed(() => Number.parseInt(route.query.superCatId))
const superCatName = computed(() => route.query.superCatName)

const catPageData = computed(() => cms.findCatPage(superCatPageId.value))

const banner = computed(() => catPageData.value?.content?.banner)
const sections = computed(
    () => catPageData.value?.content?.sections?.filter(s => s.enable) ?? []
)

const breadcrumbItems = computed(() => [
    { label: 'Home', to: '/' },
    // URL ka name pehle, na ho to data ka name
    { label: superCatName.value || catPageData.value?.superCatName, to: '' },
])
</script>