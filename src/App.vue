<template>
  <NavBar />
  <div class="container mt-4">
    <RouterView />
  </div>
</template>

<script setup lang="ts">
import NavBar from './components/NavBar.vue'
</script>