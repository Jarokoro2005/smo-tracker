import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import KingdomsView from "../views/KingdomsView.vue";
import KingdomDetailsView from "../views/KingdomDetailsView.vue";
import CapturesView from "../views/CapturesView.vue";
import NotFoundView from "../views/NotFoundView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: "/", name: "home", component: HomeView },
    { path: "/kingdoms", name: "kingdoms", component: KingdomsView },
    {
      path: "/kingdoms/:slug",
      name: "kingdom-details",
      component: KingdomDetailsView,
      props: true,
    },
    { path: "/captures", name: "captures", component: CapturesView },
    { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView },
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition || { top: 0 };
  },
});

export default router;
