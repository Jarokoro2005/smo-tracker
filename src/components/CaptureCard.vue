<script setup lang="ts">
import { ref } from 'vue'
import type { Capture } from '../types'

defineProps<{
  capture: Capture
  collected: boolean
}>()

const emit = defineEmits<{
  toggle: [id: number]
}>()
const showKingdoms = ref(false)
</script>

<template>
  <div class="card capture" :class="{ collected }">
    <label>
      <img :src="'/images/captures/' + capture.image" alt="" />
      <input type="checkbox" :checked="collected" @change="emit('toggle', capture.id)" />
      {{ capture.id }}. {{ capture.name }}
    </label>

    <button
      type="button"
      class="hint"
      :aria-label="'Kingdoms for ' + capture.name"
      :aria-expanded="showKingdoms"
      @click="showKingdoms = !showKingdoms"
    >
      ?
    </button>

    <div v-if="showKingdoms" class="location">
      <strong>Kingdoms</strong>
      <ul>
        <li v-for="kingdom in capture.kingdoms" :key="kingdom">{{ kingdom }}</li>
      </ul>
    </div>
  </div>
</template>
