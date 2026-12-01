<template>
  <div v-if="accommodation">
    <h5 class="q-mt-none q-mb-lg">Accommodation</h5>

    <div class="row justify-between q-mb-xl" :class="$q.screen.gt.sm ? 'q-col-gutter-xl' : 'q-col-gutter-md'">
      <div class="col-12 col-md-6">
        <marked-div :text="accommodation" />
      </div>
      <div class="col-12 col-md-5">
        <q-btn
          outline
          type="a"
          href="https://visit.gent.be/en/overnight-stay"
          target="_blank"
          rel="noopener"
          color="primary"
          label="More info at visit.gent"
          class="full-width"
        />
      </div>
    </div>

    <q-responsive :ratio="2">
      <iframe
        src="https://www.google.com/maps/d/embed?mid=1BYF5e5fV7JUjB3iOUk9hUtGyIcXGVyU"
        width="640"
        height="480"
        class="no-border rounded-borders"
        title="Map with hotels near De Krook"
        loading="lazy"
      />
    </q-responsive>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { contentText } = usePlantcomp();

const accommodation = contentText('venue.accommodation');
</script>
