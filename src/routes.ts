import { createRouter, createWebHistory } from "vue-router";
import Dashboard from "./views/Dashboard.vue";
import Dokter from "./views/Dokter.vue";
import Laboratorium from "./views/Laboratorium.vue";
import Farmasi from "./views/Farmasi.vue";

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/admisi/dashboard/',
			name: 'admisi-dashboard',
			component: Dashboard 
		},
		{
			path: '/dokter/dashboard/:id?',
			name: 'dokter-dashboard',
			component: Dokter
		},
		{
			path: '/laboratorium/dashboard/:id?',
			name: 'laboratorium-dashboard',
			component: Laboratorium
		},
		{
			path: '/farmasi/dashboard/:id?',
			name: 'farmasi-dashboard',
			component: Farmasi
		},
		{
			path: '/dashboard',
			redirect: '/admisi/dashboard'
		}
	]
});
