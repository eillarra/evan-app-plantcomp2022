<template>
  <div v-if="transportation">
    <h5 class="q-mt-none q-mb-lg">Transportation</h5>

    <div class="row justify-between q-mb-xl" :class="$q.screen.gt.sm ? 'q-col-gutter-xl' : 'q-col-gutter-md'">
      <div class="col-12 col-md-6">
        <marked-div :text="transportation" />
      </div>
      <div class="col-12 col-md-5">
        <q-btn
          outline
          type="a"
          href="https://visit.gent.be/en/good-know/practical-information/how-reach-ghent"
          target="_blank"
          rel="noopener"
          color="primary"
          label="More info at visit.gent"
          class="full-width"
        />
        <q-responsive :ratio="1" class="q-mt-xl">
          <q-img src="/transport.jpg" alt="Transportation in Ghent" class="rounded-borders" />
        </q-responsive>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { contentText } = usePlantcomp();

const transportation = contentText('venue.transportation');
</script>
