import { defineRouter } from '#q-app';
import { createMemoryHistory, createRouter, createWebHashHistory, createWebHistory } from 'vue-router';

import routes from './routes';

export default defineRouter(function () {
  const createHistory = import.meta.env.QUASAR_SERVER
    ? createMemoryHistory
    : import.meta.env.QUASAR_VUE_ROUTER_MODE === 'history'
      ? createWebHistory
      : createWebHashHistory;

  const router = createRouter({
    scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { left: 0, top: 0 },
    routes,
    history: createHistory(import.meta.env.QUASAR_VUE_ROUTER_BASE),
  });

  router.beforeEach((to) => {
    // The legacy site used hash routing, e.g. /#/abstract-submission/. Translate
    // those old links to the new history-mode paths instead of dropping them.
    if (to.hash.startsWith('#/')) {
      return { path: to.hash.slice(1), hash: '' };
    }

    if (to.path !== '/' && !to.path.endsWith('/')) {
      return { path: `${to.path}/`, query: to.query, hash: to.hash };
    }

    return true;
  });

  return router;
});
