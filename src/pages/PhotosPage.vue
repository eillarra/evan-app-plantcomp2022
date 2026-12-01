<template>
  <div v-if="photosText || photoFiles.length">
    <h5 class="q-mt-none q-mb-lg">Photos</h5>
    <marked-div v-if="photosText" :text="photosText" class="people-marked" />

    <div v-if="photoFiles.length" class="row q-col-gutter-md">
      <div v-for="(photo, index) in photoFiles" :key="photo.id" class="col-12 col-md-6">
        <a :href="photo.file" target="_blank" rel="noopener">
          <q-img
            :src="photo.file"
            :alt="photo.description || `PlantComp 2022 photo ${index + 1}`"
            :ratio="16 / 9"
            loading="lazy"
            class="rounded-borders full-width"
          />
        </a>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { contentText, contentFilesRef } = usePlantcomp();

const photosText = contentText('photos');
const photoFiles = contentFilesRef('photos');
</script>
