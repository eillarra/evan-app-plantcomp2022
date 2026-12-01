import { defineBoot } from '#q-app';

import MarkedDiv from '@evan/components/MarkedDiv.vue';

export default defineBoot(({ app }) => {
  app.component('MarkedDiv', MarkedDiv);
});
