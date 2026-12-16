export interface Moon {
  id: string
  kingdom: string
  number: number
  name: string
  value: number
  location: string
}

export interface Capture {
  id: number
  name: string
  image: string
  kingdoms: string[]
}

export interface Kingdom {
  slug: string
  name: string
  image: string
  coins: number
}

export interface Coins {
  [slug: string]: number
}

export interface Progress {
  collectedMoons: string[]
  collectedCaptures: number[]
  coins: Coins
}
