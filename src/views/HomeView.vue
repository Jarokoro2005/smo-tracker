<script setup lang="ts">
import { computed } from 'vue'
import StatCard from '../components/StatCard.vue'
import ProgressBar from '../components/ProgressBar.vue'
import { useTrackerStore } from '../stores/trackerStore'
import moons from '../data/moons.json'
import kingdoms from '../data/kingdoms.json'
import captures from '../data/captures.json'

const tracker = useTrackerStore()

let totalMoons = 0
for (const moon of moons) {
  totalMoons += moon.value
}

let totalCoins = 0
for (const kingdom of kingdoms) {
  totalCoins += kingdom.coins
}

let totalCaptures = 0
for (const capture of captures) {
  totalCaptures += 1
}

const total = totalMoons + totalCoins + totalCaptures
const collected = computed(() => {
  return tracker.moonCount + tracker.coinCount + tracker.collectedCaptures.length
})
</script>

<template>
  <h1>Super Mario Odyssey Tracker</h1>
  <p>Overall progress: {{ collected }} / {{ total }}</p>
  <ProgressBar :current="collected" :total="total" />

  <div class="cards">
    <StatCard
      title="Power Moons"
      image="moon.png"
      :current="tracker.moonCount"
      :total="totalMoons"
      page="kingdoms"
    />
    <StatCard
      title="Regional Coins"
      image="coin.png"
      :current="tracker.coinCount"
      :total="totalCoins"
      page="kingdoms"
    />
    <StatCard
      title="Captures"
      image="captures/01.png"
      :current="tracker.collectedCaptures.length"
      :total="totalCaptures"
      page="captures"
    />
  </div>
</template>
