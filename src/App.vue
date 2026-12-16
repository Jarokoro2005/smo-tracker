<script setup lang="ts">
import { ref } from 'vue'
import TheNavigation from './components/TheNavigation.vue'
import TheFooter from './components/TheFooter.vue'

const themeKey = 'smo-tracker-theme'
const darkMode = ref(true)

try {
  darkMode.value = localStorage.getItem(themeKey) !== 'light'
} catch {
  darkMode.value = true
}

function toggleTheme() {
  darkMode.value = !darkMode.value

  try {
    localStorage.setItem(themeKey, darkMode.value ? 'dark' : 'light')
  } catch {
    return
  }
}
</script>

<template>
  <div class="page" :class="{ light: !darkMode }">
    <TheNavigation :dark-mode="darkMode" @toggle-theme="toggleTheme" />

    <main class="container">
      <RouterView />
    </main>

    <TheFooter />
  </div>
</template>
