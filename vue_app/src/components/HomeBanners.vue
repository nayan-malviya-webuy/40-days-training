<script setup>
import BannerCarousel from './BannerCarousel.vue'
import SellBanner from './SellBanner.vue'

const homeBanners = [
  { src: 'https://images.openai.com/static-rsc-4/vcp7HWSBwY9-b8dP9XULqrbAUiErL7Wu1BLQK68ONl-XPVXkwt9H9XrMSJ3klH8OUGfWYPa-9nqKVtKBobGKudWmFvG7QN0DelDp1Pwjgd81wi3P3OP6lZwN_4l_kVHZWzBLeqI0DiqJ7G39iL6WLDyXiHauslCnjB4Bxir_5--de5YsQ7jiinASQeCiLIFC?purpose=fullsize' },
  { src: 'https://images.openai.com/static-rsc-4/8RhWS-4GHUvtnjUqS4vEfAszWCzHz4e20wN_9JIc4_Dz00396kYsg8aePURBSu-bdFWwCz2wTjlJeoWTSbJ8JOndNKyKu7HzsQ26qseXAy2YexzHdvCt01IESypo7kJMo4g1n6Y50gKFVyusFpKlvtJQHkPMumCGJwNl-GMOYhw?purpose=inline' },
  { src: 'https://images.openai.com/static-rsc-4/8qyYBkQ5nWLJJJ7LmrIhKoiy3yHSTlsvPh1I3O9rqBk3xAQuN8Guhk_7bqZCN-LG617-FeTLjhxfbrwYEMoXND2t_N9RfYzIODWkE1WyG1N_fNO-fk2edyJiGXBTJSVX8RyEa9vrKKKZD7a6JRWmkxghNB6FHD0Th11NHwh0HL9JHyi8D3KkvdVZx5vwxqZI?purpose=fullsize' },
]

</script>

<template>
  <section class="cx-container flex flex-col-reverse gap-8 md:h-[250px] md:flex-row">
    <BannerCarousel :banners="homeBanners" :is-lcp="true" />
    <SellBanner />
  </section>
</template>