import type { RouteRecordRaw } from 'vue-router';

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('pages/HomePage.vue'),
      },
      {
        path: '/registration/',
        name: 'registration',
        component: () => import('pages/RegistrationPage.vue'),
      },
      {
        path: '/abstract-submission/',
        name: 'abstracts',
        component: () => import('pages/AbstractsPage.vue'),
      },
      {
        path: '/frontiers/',
        name: 'frontiers',
        component: () => import('pages/FrontiersPage.vue'),
      },
      {
        path: '/program/',
        name: 'program',
        component: () => import('pages/ProgramPage.vue'),
      },
      {
        path: '/speakers/',
        name: 'speakers',
        component: () => import('pages/SpeakersPage.vue'),
      },
      {
        path: '/workshops/',
        name: 'workshops',
        component: () => import('pages/WorkshopsPage.vue'),
      },
      {
        path: '/venue/',
        name: 'venue',
        component: () => import('pages/VenuePage.vue'),
      },
      {
        path: '/accommodation/',
        name: 'accommodation',
        component: () => import('pages/AccommodationPage.vue'),
      },
      {
        path: '/transportation/',
        name: 'transportation',
        component: () => import('pages/TransportationPage.vue'),
      },
      {
        path: '/organisers/',
        name: 'organisers',
        component: () => import('pages/OrganisersPage.vue'),
      },
      {
        path: '/photos/',
        name: 'photos',
        component: () => import('pages/PhotosPage.vue'),
      },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    name: 'not-found',
    component: () => import('pages/ErrorNotFound.vue'),
  },
];

export default routes;
