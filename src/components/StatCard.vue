<script setup>
import ProgressBar from './ProgressBar.vue'

defineProps({
  title: String,
  image: String,
  current: Number,
  total: Number,
  page: String
})
</script>

<template>
  <RouterLink class="card" :to="{ name: page }">
    <img :src="'/images/' + image" alt="" class="stat-image" />
    <h2>{{ title }}</h2>
    <p>{{ current }} / {{ total }}</p>
    <ProgressBar :current="current" :total="total" />
  </RouterLink>
</template>
