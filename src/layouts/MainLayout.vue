<template>
  <q-layout view="lHh LpR lff">
    <q-drawer
      v-if="event"
      v-model="drawer"
      show-if-above
      side="left"
      :width="250"
      content-class="bg-grey-1 text-weight-medium"
    >
      <q-scroll-area class="fit">
        <div class="q-pt-xl q-pl-sm">
          <router-link :to="{ name: 'home' }">
            <img src="/logo.svg" alt="PlantComp 2022" class="plantcomp q-ma-sm" />
          </router-link>

          <q-list dense>
            <q-separator class="q-my-md bg-white" />

            <q-item clickable :to="{ name: 'home' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="home" /></q-item-section>
              <q-item-section>Home</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'registration' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="drive_file_rename_outline" /></q-item-section>
              <q-item-section>Registration</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'abstracts' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="send" /></q-item-section>
              <q-item-section>Abstract submission</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'frontiers' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="feed" /></q-item-section>
              <q-item-section>Special Issue</q-item-section>
            </q-item>

            <q-separator class="q-my-md bg-white" />

            <q-item clickable :to="{ name: 'program' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="view_week" /></q-item-section>
              <q-item-section>Program</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'speakers' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="campaign" /></q-item-section>
              <q-item-section>Invited speakers</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'workshops' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="dashboard" /></q-item-section>
              <q-item-section>Workshops</q-item-section>
            </q-item>

            <q-separator class="q-my-md bg-white" />

            <q-item clickable :to="{ name: 'venue' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="place" /></q-item-section>
              <q-item-section>Venue</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'accommodation' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="hotel" /></q-item-section>
              <q-item-section>Accommodation</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'transportation' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="tram" /></q-item-section>
              <q-item-section>Transportation</q-item-section>
            </q-item>
            <q-item
              clickable
              tag="a"
              href="https://visit.gent.be/en/good-know/practical-information/why-ghent"
              target="_blank"
              rel="noopener"
            >
              <q-item-section avatar><q-icon name="holiday_village" /></q-item-section>
              <q-item-section>About Ghent</q-item-section>
              <q-item-section side><q-icon name="launch" size="xs" class="text-grey-5" /></q-item-section>
            </q-item>

            <q-separator class="q-my-md bg-white" />

            <q-item clickable :to="{ name: 'organisers' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="groups" /></q-item-section>
              <q-item-section>Organisers</q-item-section>
            </q-item>
            <q-item clickable :to="{ name: 'photos' }" exact active-class="text-primary">
              <q-item-section avatar><q-icon name="crop_original" /></q-item-section>
              <q-item-section>Photos</q-item-section>
            </q-item>
          </q-list>
        </div>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <q-page :class="$q.screen.gt.sm ? 'q-py-lg q-px-xl' : 'q-pa-md'">
        <div v-if="event">
          <div class="row">
            <div class="col-12 col-md-10 col-lg-9">
              <q-banner v-if="error" class="bg-orange-1 text-dark q-mb-lg" rounded>
                <template #avatar>
                  <q-icon name="highlight_off" color="orange-3" />
                </template>
                Some event data could not be loaded. Please refresh to try again.
              </q-banner>

              <h5 v-if="$q.screen.lt.md" class="q-mt-md q-mb-none">
                <q-btn
                  flat
                  round
                  dense
                  icon="menu"
                  class="menu-icon"
                  aria-label="Toggle navigation"
                  @click="drawer = !drawer"
                />
                <span>{{ event.name }}</span>
              </h5>
              <h4 v-else class="q-mt-sm q-mb-none">{{ event.name }}</h4>
              <h5 class="text-body1 q-mt-xs q-mb-xl text-weight-medium">
                {{ event.full_name }}<br />
                <strong class="text-weight-bold">{{ eventDates }}</strong>, {{ event.city }}, {{ event.country.name }}
              </h5>

              <router-view />
            </div>
          </div>
        </div>

        <div v-else-if="error" class="app-container">
          <q-banner class="bg-orange-1 text-dark q-mt-xl" rounded>
            <template #avatar>
              <q-icon name="highlight_off" color="orange-3" />
            </template>
            Could not load the PlantComp event. Please try again later.
          </q-banner>
        </div>
      </q-page>
    </q-page-container>

    <q-footer
      v-if="event"
      class="app-footer bg-transparent text-dark"
      :class="$q.screen.gt.sm ? 'q-py-lg q-px-xl' : 'q-pa-md'"
    >
      <div class="app-container">
        <div
          v-if="sponsors.length"
          class="row items-center q-col-gutter-y-lg q-mb-xl q-pt-lg"
          :class="$q.screen.gt.sm ? 'q-col-gutter-x-xl' : 'q-col-gutter-x-md'"
        >
          <div v-for="sponsor in sponsors" :key="sponsor.id" class="col-3 col-md-2 text-center">
            <a :href="sponsor.website" target="_blank" rel="noopener">
              <img :src="sponsor.logo" :alt="sponsor.name" :title="sponsor.name" class="logo" />
            </a>
          </div>
        </div>

        <div class="row justify-between text-caption">
          <div class="col-12 col-md-9">
            <p>
              © 2022 Ghent University. The images on this web site are reproduced with the permission of the copyright
              owner,
              <a href="https://stad.gent/ghent-international" target="_blank" rel="noopener" class="inherit"
                >Stad Gent</a
              >.
            </p>
          </div>
          <div class="col-12 col-md-3" :class="{ 'text-right': $q.screen.gt.sm }">
            <div class="q-gutter-x-md">
              <a href="https://evan.ugent.be/privacy/" target="_blank" rel="noopener" class="inherit">Privacy</a>
              <a :href="contactHref" class="inherit"> <q-icon name="email" class="q-mr-xs" />Contact </a>
            </div>
          </div>
        </div>
      </div>
    </q-footer>
  </q-layout>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { storeToRefs } from 'pinia';

import { useEventStore } from '@evan/stores/event';

import { usePlantcomp } from '@/composables/usePlantcomp';

const eventStore = useEventStore();
const { error } = storeToRefs(eventStore);
const { event, eventDates, sponsors, contactHref } = usePlantcomp();

// On mobile the drawer starts closed; `show-if-above` keeps it open on desktop.
const drawer = ref(false);
</script>
