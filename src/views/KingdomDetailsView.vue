<script setup lang="ts">
import { ref, computed } from 'vue'
import MoonItem from '../components/MoonItem.vue'
import CoinCounter from '../components/CoinCounter.vue'
import ProgressBar from '../components/ProgressBar.vue'
import NotFoundView from './NotFoundView.vue'
import kingdoms from '../data/kingdoms.json'
import moons from '../data/moons.json'
import { useTrackerStore } from '../stores/trackerStore'

const tracker = useTrackerStore()

const props = defineProps<{
  slug: string
}>()

const search = ref('')
const filter = ref('All')

const kingdom = computed(() => {
  return kingdoms.find(item => item.slug === props.slug)
})

const kingdomMoons = computed(() => {
  return moons.filter(moon => moon.kingdom === props.slug)
})

const found = computed(() => {
  return kingdomMoons.value.filter(moon => tracker.collectedMoons.includes(moon.id))
})

const filteredMoons = computed(() => {
  const text = search.value.toLowerCase()

  return kingdomMoons.value.filter(moon => {
    const collected = tracker.collectedMoons.includes(moon.id)

    if (filter.value === 'Collected' && !collected) return false
    if (filter.value === 'Missing' && collected) return false

    return moon.name.toLowerCase().includes(text)
  })
})
</script>

<template>
  <div v-if="kingdom">
    <RouterLink :to="{ name: 'kingdoms' }">Back to kingdoms</RouterLink>
    <h1>{{ kingdom.name }}</h1>

    <div class="details">
      <img :src="'/images/kingdoms/' + kingdom.image" :alt="kingdom.name" />
      <div>
        <CoinCounter
          v-if="kingdom.coins > 0"
          :count="tracker.coins[slug]"
          :max="kingdom.coins"
          @change-count="tracker.setCoins(slug, $event)"
        />
        <p>Moon list: {{ found.length }} / {{ kingdomMoons.length }}</p>
        <ProgressBar :current="found.length" :total="kingdomMoons.length" />
      </div>
    </div>

    <h2>Power Moons</h2>
    <p>
      <input type="search" v-model.trim="search" placeholder="Search Power Moons" />
      <select v-model="filter" aria-label="Filter moons">
        <option>All</option>
        <option>Collected</option>
        <option>Missing</option>
      </select>
    </p>

    <p v-if="filteredMoons.length === 0">No moons found.</p>

    <MoonItem
      v-for="moon in filteredMoons"
      :key="moon.id"
      :moon="moon"
      :collected="tracker.collectedMoons.includes(moon.id)"
      @toggle="tracker.toggleMoon"
    />
  </div>
  <NotFoundView v-else />
</template>
