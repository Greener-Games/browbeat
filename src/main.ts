import { createApp } from 'vue';
import { createPinia } from 'pinia';

import '@fontsource/passion-one/latin-400.css';
import '@fontsource/passion-one/latin-ext-400.css';
import '@fontsource-variable/sofia-sans';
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
