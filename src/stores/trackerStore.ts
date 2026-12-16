import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type { Coins, Progress } from '../types'
import moons from '../data/moons.json'
import kingdoms from '../data/kingdoms.json'

const storageKey = 'smo-tracker-progress'

function loadProgress(): Partial<Progress> {
  try {
    const text = localStorage.getItem(storageKey)
    if (text === null) return {}

    const data = JSON.parse(text)

    if (data) {
      return data
    } else {
      return {}
    }
  } catch {
    return {}
  }
}

export const useTrackerStore = defineStore('tracker', () => {
  const saved = loadProgress()
  const collectedMoons = ref<string[]>([])
  const collectedCaptures = ref<number[]>([])
  const coins = ref<Coins>({})

  if (Array.isArray(saved.collectedMoons)) {
    collectedMoons.value = saved.collectedMoons
  }

  if (Array.isArray(saved.collectedCaptures)) {
    collectedCaptures.value = saved.collectedCaptures
  }

  const savedCoins: Coins = saved.coins || {}

  for (const kingdom of kingdoms) {
    const count = savedCoins[kingdom.slug]
    coins.value[kingdom.slug] = 0

    if (Number.isInteger(count) && count >= 0 && count <= kingdom.coins) {
      coins.value[kingdom.slug] = count
    }
  }

  watch([collectedMoons, collectedCaptures, coins], () => {
    const progress: Progress = {
      collectedMoons: collectedMoons.value,
      collectedCaptures: collectedCaptures.value,
      coins: coins.value
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify(progress))
    } catch {
      return
    }
  }, { deep: true })

  const moonCount = computed(() => {
    let count = 0
    for (const moon of moons) {
      if (collectedMoons.value.includes(moon.id)) {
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

  function toggleMoon(id: string) {
    if (collectedMoons.value.includes(id)) {
      collectedMoons.value = collectedMoons.value.filter(item => item !== id)
    } else {
      collectedMoons.value.push(id)
    }
  }

  function toggleCapture(id: number) {
    if (collectedCaptures.value.includes(id)) {
      collectedCaptures.value = collectedCaptures.value.filter(item => item !== id)
    } else {
      collectedCaptures.value.push(id)
    }
  }

  function resetProgress() {
    collectedMoons.value = []
    collectedCaptures.value = []

    for (const kingdom of kingdoms) {
      coins.value[kingdom.slug] = 0
    }
  }

  function setCoins(slug: string, count: number) {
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
    resetProgress,
    setCoins
  }
})
