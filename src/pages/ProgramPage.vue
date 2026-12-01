<template>
  <div v-if="event">
    <h5 class="q-mt-none q-mb-lg">Program</h5>
    <marked-div v-if="programIntro" :text="programIntro" class="q-mb-lg" />

    <div class="row q-col-gutter-xl">
      <div v-for="day in programDays" :key="day.date" class="col-12 col-md-6">
        <h6 class="text-body1 text-weight-bold">{{ day.label }}</h6>
        <q-list separator dense>
          <q-item v-for="session in day.sessions" :key="session.id">
            <q-item-label>{{ session.time }}: {{ session.title }}</q-item-label>
          </q-item>
        </q-list>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { event, programDays, contentText } = usePlantcomp();

const programIntro = contentText('program.intro');
</script>
