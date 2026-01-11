<template>
  <Navbar />
  <transition name="fade" mode="out-in">
    <router-view />
  </transition>
</template>

<script setup lang="ts">
import Navbar from "./components/Navbar.vue";
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
