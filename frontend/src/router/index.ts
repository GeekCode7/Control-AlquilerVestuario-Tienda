import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import InventarioView from '../views/InventarioView.vue';
import AlquilerView from '../views/AlquilerView.vue';
import ConsultasView from '../views/ConsultasView.vue';
import LavanderiaView from '../views/LavanderiaView.vue';
import RegistroPersonasView from '../views/RegistroPersonasView.vue';

import HomeView from '../views/HomeView.vue';

const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        name: 'Home',
        component: HomeView
    },
    {
        path: '/prendas',
        name: 'prendas',
        component: InventarioView
    },
    {
        path: '/alquiler',
        name: 'alquiler',
        component: AlquilerView
    },
    {
        path: '/consultas',
        name: 'consultas',
        component: ConsultasView
    },
    {
        path: '/lavanderia',
        name: 'lavanderia',
        component: LavanderiaView
    },
    {
        path: '/personas',
        name: 'personas',
        component: RegistroPersonasView
    }
];

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
});

export default router;
