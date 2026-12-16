<script setup>
const props = defineProps({
  count: Number,
  max: Number
})

const emit = defineEmits(['change-count'])

function changeCount(event) {
  let number = Math.floor(event.target.value)

  if (number < 0) number = 0
  if (number > props.max) number = props.max

  event.target.value = number
  emit('change-count', number)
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
      @change="changeCount"
    />
    / {{ max }}
    <button :disabled="count === max" @click="emit('change-count', count + 1)">+</button>
  </div>
</template>
