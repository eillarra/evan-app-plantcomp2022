<template>
  <div class="flex flex-center" style="min-height: 60vh">
    <div class="text-center">
      <h4 class="q-mt-none q-mb-md">Page not found</h4>
      <p>The page you are looking for does not exist.</p>
      <q-btn color="primary" label="Back to home" :to="{ name: 'home' }" />
    </div>
  </div>
</template>

<script setup lang="ts"></script>
