<template>
  <div v-if="event && abstracts">
    <h5 class="q-mt-none q-mb-lg">Abstract submission</h5>

    <q-banner
      v-if="event.is_open_for_abstract_submission"
      rounded
      inline-actions
      class="bg-light-green-1 text-dark q-my-lg rounded-borders"
    >
      <template #avatar>
        <q-icon name="schedule_send" color="light-green-8" />
      </template>
      <span v-if="abstractDeadline"
        >Submission deadline: <strong>{{ abstractDeadline.formatted }}</strong></span
      >
      <span v-else>Abstract submission is open.</span>
    </q-banner>

    <q-banner v-else rounded inline-actions class="bg-orange-1 text-dark q-my-lg rounded-borders">
      <template #avatar>
        <q-icon name="highlight_off" color="orange-3" />
      </template>
      Abstract submission is currently closed.
    </q-banner>

    <marked-div :text="abstracts" />
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { event, contentText, abstractDeadline } = usePlantcomp();

const abstracts = contentText('abstract_submission');
</script>
