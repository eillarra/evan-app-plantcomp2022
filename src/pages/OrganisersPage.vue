<template>
  <div v-if="organisers">
    <h5 class="q-mt-none q-mb-lg">Organisers</h5>
    <marked-div :text="organisers" class="people-marked" />
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { contentText } = usePlantcomp();

const organisers = contentText('organisers');
</script>
