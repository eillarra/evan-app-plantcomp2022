<template>
  <div v-if="event">
    <h5 class="q-mt-none q-mb-lg">Introduction workshops</h5>
    <marked-div v-if="workshopsIntro" :text="workshopsIntro" class="q-mb-lg" />

    <div v-if="workshops.length" class="row q-col-gutter-lg q-mt-lg">
      <div v-for="workshop in workshops" :key="workshop.id" class="col-12">
        <h6 class="q-mt-none q-mb-md">{{ workshop.title }}</h6>
        <q-chip outline color="grey-8" text-color="grey-8" icon="event" class="float-right q-ml-lg q-mb-md">
          {{ formatSessionDate(workshop.start_at) }}
        </q-chip>
        <marked-div :text="workshop.description" />
        <q-list v-if="workshop.files.length" dense class="text-caption">
          <q-item
            v-for="file in workshop.files"
            :key="file.id"
            clickable
            v-ripple
            tag="a"
            :href="file.file"
            target="_blank"
            rel="noopener"
          >
            <q-item-section avatar>
              <q-icon size="xs" name="file_present" />
            </q-item-section>
            <q-item-section>{{ file.description || fileName(file.file) }}</q-item-section>
          </q-item>
        </q-list>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';
import { fileName } from '@/utils/content';
import { formatSessionDate } from '@/utils/dates';

const { event, workshops, contentText } = usePlantcomp();

const workshopsIntro = contentText('program.workshops');
</script>
