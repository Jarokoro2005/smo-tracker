<script setup lang="ts">
import ProgressBar from './ProgressBar.vue'

defineProps<{
  title: string
  image: string
  current: number
  total: number
  page: 'kingdoms' | 'captures'
}>()
</script>

<template>
  <RouterLink class="card" :to="{ name: page }">
    <img :src="'/images/' + image" alt="" class="stat-image" />
    <h2>{{ title }}</h2>
    <p>{{ current }} / {{ total }}</p>
    <ProgressBar :current="current" :total="total" />
  </RouterLink>
</template>
