<template>
  <div v-if="event && mainVenue">
    <h5 class="q-mt-none q-mb-lg">Venue: {{ mainVenue.name }}</h5>

    <q-btn
      v-if="venueMapUrl"
      outline
      type="a"
      :href="venueMapUrl"
      target="_blank"
      rel="noopener"
      color="primary"
      label="View on Google Maps"
      class="float-right q-ml-lg q-mb-lg"
    />

    <marked-div :text="mainVenue.presentation" class="q-mb-lg" />
    <marked-div v-if="venueReach" :text="venueReach" class="q-mb-lg" />

    <q-responsive :ratio="$q.screen.lt.md ? 1 : 2" class="q-mt-xl">
      <q-img src="/de-krook.jpg" alt="De Krook" class="rounded-borders" />
    </q-responsive>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { event, mainVenue, venueMapUrl, contentText } = usePlantcomp();

const venueReach = contentText('venue.reach');
</script>
