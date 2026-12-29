<script setup>
import { RouterView } from 'vue-router';
import Sidebar from './components/sidebar/Sidebar.vue';
</script>
<template>
  <div class="flex min-h-screen flex-col md:flex-row">
    <Sidebar />
    <main class="min-w-0 flex-1">
      <RouterView />
    </main>
  </div>
</template>