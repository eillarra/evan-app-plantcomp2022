<template>
  <div v-if="frontiers">
    <h5 class="q-mt-none q-mb-lg">Special Issue in <em>Frontiers in Plant Science</em></h5>
    <img src="/frontiers.svg" alt="Frontiers in Plant Science" class="frontiers float-right q-ml-lg q-mb-lg" />
    <marked-div :text="frontiers" />
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { contentText } = usePlantcomp();

const frontiers = contentText('frontiers');
</script>
