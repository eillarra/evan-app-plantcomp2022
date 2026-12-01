<template>
  <router-view />
</template>

<script setup lang="ts">
import { Loading } from 'quasar';
import { watchEffect } from 'vue';

import { useEventStore } from '@evan/stores/event';
import { setupDates } from '@evan/utils/dates';

import { EVAN_EVENT_CODE, EVAN_EVENT_IS_VIRTUAL, EVAN_EVENT_TIMEZONE } from '@/constants';

setupDates(EVAN_EVENT_TIMEZONE, EVAN_EVENT_IS_VIRTUAL);

Loading.show({ delay: 1000 });

const eventStore = useEventStore();

// Static archive build: serve event data from /data/ instead of the Evan API.
if (process.env.ARCHIVED) {
  eventStore.setArchived(true);
}

eventStore
  .init(EVAN_EVENT_CODE)
  .then(() => eventStore.fetchProgramData())
  .catch((error: unknown) => {
    console.error('Failed to load the PlantComp event', error);
    eventStore.error = error instanceof Error ? error.message : 'Failed to load the PlantComp event';
    Loading.hide();
  });

watchEffect(() => {
  if (eventStore._loaded) {
    Loading.hide();
  }
});
</script>
