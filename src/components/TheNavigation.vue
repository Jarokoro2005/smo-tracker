<template>
  <nav>
    <div class="container">
      <RouterLink :to="{ name: 'home' }">Home</RouterLink>
      <RouterLink :to="{ name: 'kingdoms' }">Kingdoms</RouterLink>
      <RouterLink :to="{ name: 'captures' }">Captures</RouterLink>
    </div>
  </nav>
</template>
