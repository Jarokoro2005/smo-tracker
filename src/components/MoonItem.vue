<script setup>
import { ref } from 'vue'

defineProps({
  moon: Object,
  collected: Boolean
})

const emit = defineEmits(['toggle'])
const showLocation = ref(false)
</script>

<template>
  <div class="moon" :class="{ collected }">
    <div class="moon-row">
      <label>
        <input type="checkbox" :checked="collected" @change="emit('toggle', moon.id)" />
        {{ moon.number }}. {{ moon.name }}
        <strong v-if="moon.value === 3">(×3)</strong>
      </label>

      <button
        type="button"
        class="hint"
        :aria-label="'Location for ' + moon.name"
        :aria-expanded="showLocation"
        @click="showLocation = !showLocation"
      >
        ?
      </button>
    </div>

    <div v-if="showLocation" class="location">
      <strong>Location</strong>
      <p>{{ moon.location }}</p>
    </div>
  </div>
</template>
