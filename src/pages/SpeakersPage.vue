<template>
  <div v-if="event">
    <h5 class="q-mt-none q-mb-lg">Invited speakers</h5>

    <div v-if="keynotes.length" class="row q-col-gutter-lg q-mt-lg">
      <div v-for="keynote in keynotes" :key="keynote.id" class="col-12">
        <h6 class="q-mt-none q-mb-md">{{ keynote.title }}</h6>
        <marked-div :text="keynote.description" class="people-marked" />
        <q-list v-if="keynote.files.length" dense class="text-caption">
          <q-item
            v-for="file in keynote.files"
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

const { event, keynotes } = usePlantcomp();
</script>
