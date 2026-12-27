import type { RouteRecordRaw } from 'vue-router';
import { createRouter, createWebHistory } from 'vue-router';
import { useDecksStore } from '@/stores/decks.store';
import { useGameStore } from '@/stores/game.store';

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
  {
    path: '/decks/:id',
    name: 'setup',
    component: () => import('@/views/SetupView.vue'),
    props: true,
    beforeEnter: (to) =>
      useDecksStore().findDeck(String(to.params.id)) !== undefined || { name: 'home' },
  },
  {
    path: '/play',
    name: 'play',
    component: () => import('@/views/PlayView.vue'),
    beforeEnter: () => useGameStore().deck !== null || { name: 'home' },
  },
  {
    path: '/results',
    name: 'results',
    component: () => import('@/views/ResultsView.vue'),
    beforeEnter: () => useGameStore().results !== null || { name: 'home' },
  },
  // Every costume and mood on one page, for working on the mascot. Left out of the real build.
  ...(import.meta.env.DEV
    ? [{ path: '/mascot', name: 'mascot', component: () => import('@/views/MascotView.vue') }]
    : []),
  { path: '/:pathMatch(.*)*', redirect: { name: 'home' } },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior: (_to, _from, savedPosition) => savedPosition ?? { top: 0 },
});

export default router;
