<script setup lang="ts">
import { useTrackerStore } from '../stores/trackerStore'

defineProps<{
  darkMode: boolean
}>()

const emit = defineEmits(['toggle-theme'])
const tracker = useTrackerStore()

function confirmReset() {
  if (window.confirm('Reset all Power Moons, Regional Coins and Captures in every kingdom? This cannot be undone.')) {
    tracker.resetProgress()
  }
}
</script>

<template>
  <nav>
    <div class="container">
      <div class="nav-links">
        <RouterLink :to="{ name: 'home' }">
          <img src="/images/cappy.png" alt="" />
          Home
        </RouterLink>
        <RouterLink :to="{ name: 'kingdoms' }">Kingdoms</RouterLink>
        <RouterLink :to="{ name: 'captures' }">Captures</RouterLink>
      </div>

      <div class="nav-actions">
        <button type="button" @click="emit('toggle-theme')">
          {{ darkMode ? 'Light mode' : 'Dark mode' }}
        </button>
        <button type="button" class="reset-button" @click="confirmReset">
          Reset progress
        </button>
      </div>
    </div>
  </nav>
</template>
