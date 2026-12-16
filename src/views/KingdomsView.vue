<script setup lang="ts">
import { ref, computed } from 'vue'
import KingdomCard from '../components/KingdomCard.vue'
import kingdoms from '../data/kingdoms.json'

const search = ref('')

const filteredKingdoms = computed(() => {
  const text = search.value.toLowerCase()
  return kingdoms.filter(kingdom => kingdom.name.toLowerCase().includes(text))
})
</script>

<template>
  <h1>Kingdoms</h1>
  <input type="search" v-model.trim="search" placeholder="Search kingdoms" />

  <p v-if="filteredKingdoms.length === 0">No kingdoms found.</p>

  <div class="cards">
    <KingdomCard
      v-for="kingdom in filteredKingdoms"
      :key="kingdom.slug"
      :kingdom="kingdom"
    />
  </div>
</template>
