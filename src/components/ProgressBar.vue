<script setup lang="ts">
import { computed } from 'vue'
import { VProgressLinear } from 'vuetify/components/VProgressLinear'

const props = defineProps<{
  current: number
  total: number
}>()

const percent = computed(() => {
  return (props.current / props.total * 100).toFixed(1)
})
</script>

<template>
  <div class="progress">
    <v-progress-linear
      aria-label="Progress"
      :model-value="current"
      :max="total"
      color="var(--progress)"
      height="10"
      rounded
    />
    {{ percent }} %
  </div>
</template>
