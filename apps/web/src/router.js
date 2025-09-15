import { createRouter, createWebHistory } from "vue-router";
export const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: "/", redirect: "/home" },
        { path: "/home", component: () => import("./views/HomeView.vue") },
        { path: "/login", name: "login", component: () => import("./views/LoginView.vue") },
        { path: "/403", name: "forbidden", component: () => import("./views/ForbiddenView.vue") }
    ]
});
