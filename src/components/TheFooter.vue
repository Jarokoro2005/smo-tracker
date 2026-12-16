<script setup lang="ts">
function scrollToTop() {
  window.scrollTo(0, 0)
}
</script>

<template>
  <footer>
    <div class="container">
      <strong>
        <img src="/images/moon.png" alt="" />
        SMO Tracker
      </strong>
      <button type="button" @click="scrollToTop">Back to top ↑</button>
    </div>
  </footer>
</template>
