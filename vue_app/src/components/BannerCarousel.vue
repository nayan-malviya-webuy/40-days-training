<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import BannerFrame from './BannerFrame.vue'

// banners: [{ src: '', alt: '', href: '' }]
const props = defineProps({
  banners: { type: Array, required: true },
  frameImage: { type: String, default: undefined }, // undefined => BannerFrame ki default image
  autoplay: { type: Boolean, default: true },
  interval: { type: Number, default: 3000 },
  classes : {type: String, default: ''}
})

const track = ref(null)
const index = ref(0) // slides ke hisaab se position (clone included)
const isCarousel = computed(() => props.banners.length > 1)
const total = computed(() => props.banners.length)

// carousel me last ke baad first ki clone slide lagti hai
const slides = computed(() =>
  isCarousel.value ? [...props.banners, props.banners[0]] : props.banners
)

// dots ke liye real index (clone par bhi 0 dikhaye)
const current = computed(() => (total.value ? index.value % total.value : 0))

let isJumping = false

function scrollToIndex(i, smooth = true) {
  const el = track.value
  if (!el) return
  el.scrollTo({ left: i * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
}

function next() {
  if (!isCarousel.value) return
  // index <= total tak jaayega (total = clone slide)
  if (index.value >= total.value) return
  index.value++
  scrollToIndex(index.value)
}

function prev() {
  if (!isCarousel.value) return
  if (index.value === 0) {
    // first se peeche: chupke se clone par jump, phir last tak smooth left move
    jumpTo(total.value)
    index.value = total.value - 1
    requestAnimationFrame(() => scrollToIndex(index.value))
    return
  }
  index.value--
  scrollToIndex(index.value)
}

function goTo(i) {
  index.value = i
  scrollToIndex(i)
}

function jumpTo(i) {
  isJumping = true
  scrollToIndex(i, false)
  requestAnimationFrame(() => (isJumping = false))
}

let scrollEndTimer = null
function onScroll() {
  const el = track.value
  if (!el || isJumping) return
  index.value = Math.round(el.scrollLeft / el.clientWidth)

  // scroll rukne ke baad check: agar clone par hain to asli first par jump
  clearTimeout(scrollEndTimer)
  scrollEndTimer = setTimeout(() => {
    if (isCarousel.value && index.value >= total.value) {
      index.value = 0
      jumpTo(0)
    }
  }, 120)
}

let timer = null
function start() {
  if (!props.autoplay || !isCarousel.value || timer) return
  timer = setInterval(next, props.interval)
}
function stop() {
  if (timer) clearInterval(timer)
  timer = null
}

onMounted(start)
onBeforeUnmount(() => {
  stop()
  clearTimeout(scrollEndTimer)
})
</script>

<template>
  <BannerFrame :frame-image="frameImage" @mouseenter="stop" @mouseleave="start" :classes="props.classes">
    <div class="relative h-full">
      <!-- track: native swipe via scroll-snap -->
      <div
        ref="track"
        class="no-scrollbar flex h-full snap-x snap-mandatory"
        :class="isCarousel ? 'overflow-x-auto' : 'overflow-hidden'"
        @scroll.passive="onScroll"
      >
        <component
          :is="b.href ? 'a' : 'div'"
          v-for="(b, i) in slides"
          :key="b.src + i"
          :href="b.href"
          class="group h-full w-full shrink-0 snap-center overflow-hidden"
        >
          <img
            :src="b.src"
            :alt="b.alt ?? ''"
            class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-115"
          />
        </component>
      </div>

      <template v-if="isCarousel">
        <button
          class="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white shadow"
          aria-label="Previous banner"
          @click="prev"
        >
          <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          class="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-full bg-white shadow"
          aria-label="Next banner"
          @click="next"
        >
          <svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <div class="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-2">
          <button
            v-for="(_, i) in banners"
            :key="i"
            :aria-label="`Go to banner ${i + 1}`"
            class="size-2.5 rounded-full border border-black/30"
            :class="i === current ? 'bg-black' : 'bg-white'"
            @click="goTo(i)"
          />
        </div>
      </template>
    </div>
  </BannerFrame>
</template>

<style scoped>
.no-scrollbar { scrollbar-width: none; }
.no-scrollbar::-webkit-scrollbar { display: none; }
</style>