<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

const DEFAULT_SLUG = 'novogodnee-vesele-ot-kompanii-bsk-kak-proshla-yelkabsk-v-2023-godu'
const router = useRouter()

onMounted(() => {
  try {
    router.replace(`/news/${DEFAULT_SLUG}`)
  } catch (e) {
    window.location.href = `/news/${DEFAULT_SLUG}`
  }
})
</script>

<template>
  <div />
</template>

<style scoped></style>