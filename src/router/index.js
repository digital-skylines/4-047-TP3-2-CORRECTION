import { createRouter, createWebHistory } from 'vue-router';
import TodosPage from '@/pages/TodosPage.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'todos', component: TodosPage },
        { path: '/taches/nouvelle', name: 'todo-create', component: () => import('@/pages/TodoCreatePage.vue') },
        { path: '/taches/:id', name: 'todo-detail', component: () => import('@/pages/TodoDetailPage.vue'), props: (route) => ({ id: Number(route.params.id) }) },
        { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('@/pages/NotFoundPage.vue') },
    ],
});

export default router;
