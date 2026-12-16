<script setup lang="ts">
import { computed } from 'vue'
import type { Kingdom } from '../types'
import { useTrackerStore } from '../stores/trackerStore'
import moons from '../data/moons.json'

const tracker = useTrackerStore()

const props = defineProps<{
  kingdom: Kingdom
}>()

const kingdomMoons = computed(() => {
  return moons.filter(moon => moon.kingdom === props.kingdom.slug)
})

const found = computed(() => {
  return kingdomMoons.value.filter(moon => tracker.collectedMoons.includes(moon.id))
})
</script>

<template>
  <RouterLink
    class="card"
    :to="{ name: 'kingdom-details', params: { slug: kingdom.slug } }"
  >
    <img class="landscape" :src="'/images/kingdoms/' + kingdom.image" alt="" />
    <h2>{{ kingdom.name }}</h2>
    <p>Moon list: {{ found.length }} / {{ kingdomMoons.length }}</p>
    <p v-if="kingdom.coins > 0">
      Coins: {{ tracker.coins[kingdom.slug] }} / {{ kingdom.coins }}
    </p>
  </RouterLink>
</template>
