import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import moons from '../data/moons.json'
import kingdoms from '../data/kingdoms.json'

export const useTrackerStore = defineStore('tracker', () => {
  // State – ID získaných položiek a počet mincí v každom kráľovstve
  const collectedMoons = ref([])
  const collectedCaptures = ref([])
  const coins = ref({})

  for (const kingdom of kingdoms) {
    coins.value[kingdom.slug] = 0
  }

  // Getters – súčty vypočítané zo stavu
  const moonCount = computed(() => {
    let count = 0
    for (const moon of moons) {
      if (collectedMoons.value.includes(moon.id)) {
        // Bežný mesiac má hodnotu 1, Multi Moon má hodnotu 3.
        count += moon.value
      }
    }
    return count
  })

  const coinCount = computed(() => {
    let count = 0
    for (const kingdom of kingdoms) {
      count += coins.value[kingdom.slug]
    }
    return count
  })

  // Actions – funkcie, ktoré menia stav
  function toggleMoon(id) {
    if (collectedMoons.value.includes(id)) {
      collectedMoons.value = collectedMoons.value.filter(item => item !== id)
    } else {
      collectedMoons.value.push(id)
    }
  }

  function toggleCapture(id) {
    if (collectedCaptures.value.includes(id)) {
      collectedCaptures.value = collectedCaptures.value.filter(item => item !== id)
    } else {
      collectedCaptures.value.push(id)
    }
  }

  function setCoins(slug, count) {
    coins.value[slug] = count
  }

  return {
    collectedMoons,
    collectedCaptures,
    coins,
    moonCount,
    coinCount,
    toggleMoon,
    toggleCapture,
    setCoins
  }
})
