<script setup>
import { computed } from 'vue'

const props = defineProps({
  current: Number,
  total: Number
})

const percent = computed(() => {
  return (props.current / props.total * 100).toFixed(1)
})
</script>

<template>
  <span>
    <progress aria-label="Progress" :value="current" :max="total"></progress>
    {{ percent }} %
  </span>
</template>
