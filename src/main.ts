import { createApp } from 'vue';
import { createPinia } from 'pinia';

import '@fontsource-variable/unbounded';
import '@fontsource-variable/figtree';
import '@/assets/main.css';

import App from '@/App.vue';
import router from '@/router';
import { logger } from '@/utils/logger';

const app = createApp(App);

app.config.errorHandler = (error, _instance, info) => {
  logger.error(`Unhandled error in ${info}`, error);
};

app.use(createPinia());
app.use(router);
app.mount('#app');
