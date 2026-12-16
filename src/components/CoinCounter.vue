<script setup lang="ts">
import { VBtn } from 'vuetify/components/VBtn'

const props = defineProps<{
  count: number
  max: number
}>()

const emit = defineEmits<{
  'change-count': [count: number]
}>()

function changeCount(event: Event) {
  const input = event.target
  if (!(input instanceof HTMLInputElement)) return

  let number = Math.floor(Number(input.value))

  if (number < 0) number = 0
  if (number > props.max) number = props.max

  input.value = String(number)
  emit('change-count', number)
}
</script>

<template>
  <div>
    <div>Regional Coins:</div>
    <v-btn
      class="coin-button"
      aria-label="Remove one coin"
      :disabled="count === 0"
      @click="emit('change-count', count - 1)"
    >
      -
    </v-btn>
    <input
      type="number"
      aria-label="Regional Coins"
      min="0"
      :max="max"
      :value="count"
      @change="changeCount"
    />
    / {{ max }}
    <v-btn
      class="coin-button"
      aria-label="Add one coin"
      :disabled="count === max"
      @click="emit('change-count', count + 1)"
    >
      +
    </v-btn>
  </div>
</template>
