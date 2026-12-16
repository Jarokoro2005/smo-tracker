<script setup lang="ts">
import { ref, computed } from 'vue'
import CaptureCard from '../components/CaptureCard.vue'
import ProgressBar from '../components/ProgressBar.vue'
import captures from '../data/captures.json'
import { useTrackerStore } from '../stores/trackerStore'

const tracker = useTrackerStore()

const search = ref('')
const filter = ref('All')

const filteredCaptures = computed(() => {
  const text = search.value.toLowerCase()

  return captures.filter(capture => {
    const collected = tracker.collectedCaptures.includes(capture.id)

    if (filter.value === 'Collected' && !collected) return false
    if (filter.value === 'Missing' && collected) return false

    return capture.name.toLowerCase().includes(text)
  })
})
</script>

<template>
  <h1>Captures</h1>
  <p>Collected: {{ tracker.collectedCaptures.length }} / {{ captures.length }}</p>
  <ProgressBar :current="tracker.collectedCaptures.length" :total="captures.length" />

  <p>
    <input type="search" v-model.trim="search" placeholder="Search captures" />
    <select v-model="filter" aria-label="Filter captures">
      <option>All</option>
      <option>Collected</option>
      <option>Missing</option>
    </select>
  </p>

  <p v-if="filteredCaptures.length === 0">No captures found.</p>

  <div class="cards">
    <CaptureCard
      v-for="capture in filteredCaptures"
      :key="capture.id"
      :capture="capture"
      :collected="tracker.collectedCaptures.includes(capture.id)"
      @toggle="tracker.toggleCapture"
    />
  </div>
</template>
