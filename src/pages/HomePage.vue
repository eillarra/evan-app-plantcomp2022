<template>
  <div v-if="event">
    <div class="row q-mb-lg" :class="$q.screen.gt.sm ? 'q-col-gutter-y-md q-col-gutter-x-xl' : 'q-col-gutter-md'">
      <div class="col-12 col-md-7 col-lg-8">
        <marked-div :text="event.presentation" />
      </div>

      <div v-if="importantDates.length" class="col-12 col-md-5 col-lg-4 text-body2">
        <blockquote>
          <strong>Important dates</strong>
          <ul class="q-pl-md">
            <li v-for="date in importantDates" :key="date.label">
              <span class="text-weight-medium" :class="{ 'text-strike': date.isPast }">{{ date.formatted }}:</span>
              {{ date.label }}
            </li>
          </ul>
        </blockquote>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { event, importantDates } = usePlantcomp();
</script>
