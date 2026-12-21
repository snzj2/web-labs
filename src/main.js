import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router/index.js';
import { useTasksStore, subscribeTasks } from './stores/collection.js';
import { useCatalogStore } from './stores/catalog.js';
import './assets/scss/main.scss';

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);

subscribeTasks(useTasksStore(pinia), useCatalogStore(pinia));
app.mount('#app');
