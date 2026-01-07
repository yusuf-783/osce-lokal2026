// src/router/index.js
import { createRouter, createWebHistory } from "vue-router";

// Import halaman (page)
import HomePage from "../views/HomePage.vue";
import AboutPage from "../views/AboutPage.vue"; // page baru

const routes = [
  {
    path: "/",
    name: "Home",
    component: HomePage,
  },
  {
    path: "/about",
    name: "About",
    component: AboutPage,   // daftarkan page baru di sini
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
