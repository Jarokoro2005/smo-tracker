<script setup lang="ts">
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

  if (event.type === 'input' && !input.validity.valid) return

  let number = Math.floor(Number(input.value))

  if (number < 0) number = 0
  if (number > props.max) number = props.max

  if (event.type === 'change') input.value = String(number)
  if (number !== props.count) emit('change-count', number)
}
</script>

<template>
  <div>
    <div>Regional Coins:</div>
    <button :disabled="count === 0" @click="emit('change-count', count - 1)">-</button>
    <input
      type="number"
      aria-label="Regional Coins"
      min="0"
      :max="max"
      :value="count"
      @input="changeCount"
      @change="changeCount"
    />
    / {{ max }}
    <button :disabled="count === max" @click="emit('change-count', count + 1)">+</button>
  </div>
</template>
