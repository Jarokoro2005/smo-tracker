<script setup lang="ts">
import TheNavigation from './components/TheNavigation.vue'
import TheFooter from './components/TheFooter.vue'
</script>

<template>
  <TheNavigation />

  <main class="container">
    <RouterView />
  </main>

  <TheFooter />
</template>
