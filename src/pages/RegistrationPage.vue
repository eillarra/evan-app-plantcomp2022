<template>
  <div v-if="event && registration">
    <h5 class="q-mt-none q-mb-lg">Registration</h5>

    <q-banner
      v-if="event.is_open_for_registration"
      rounded
      inline-actions
      class="bg-light-green-1 text-dark q-my-lg rounded-borders"
    >
      <template #avatar>
        <q-icon name="schedule_send" color="light-green-8" />
      </template>
      <span v-if="earlyDeadline"
        >Early registration deadline: <strong>{{ earlyDeadline }}</strong></span
      >
      <span v-else>Registration is open.</span>
      <template #action>
        <q-btn
          v-if="event.registration_url"
          flat
          color="light-green-8"
          label="Register"
          type="a"
          target="_blank"
          rel="noopener"
          :href="event.registration_url"
        />
      </template>
    </q-banner>

    <q-banner
      v-else-if="!event.is_closed"
      rounded
      inline-actions
      class="bg-light-green-1 text-dark q-my-lg rounded-borders"
    >
      <template #avatar>
        <q-icon name="pending_actions" color="light-green-8" />
      </template>
      Registrations will open on <strong>{{ registrationStartDate }}</strong>.
    </q-banner>

    <q-banner v-else rounded inline-actions class="bg-orange-1 text-dark q-my-lg rounded-borders">
      <template #avatar>
        <q-icon name="highlight_off" color="orange-3" />
      </template>
      Registration is closed.<span v-if="event.is_closed"> The workshop took place on {{ eventDates }}.</span>
    </q-banner>

    <marked-div :text="registration" />

    <q-markup-table v-if="fees.length" flat class="q-my-lg">
      <thead>
        <tr>
          <th></th>
          <th v-if="earlyFeesExist">Early registration</th>
          <th>Late registration</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="fee in fees" :key="fee.type">
          <td>{{ fee.label }}</td>
          <td v-if="earlyFeesExist" class="text-center">{{ fee.early ?? '—' }}</td>
          <td class="text-center">{{ fee.late }}</td>
        </tr>
      </tbody>
    </q-markup-table>
  </div>
</template>

<script setup lang="ts">
import { usePlantcomp } from '@/composables/usePlantcomp';

const { event, eventDates, contentText, earlyDeadline, registrationStartDate, fees, earlyFeesExist } = usePlantcomp();

const registration = contentText('registration');
</script>
