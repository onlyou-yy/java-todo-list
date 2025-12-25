import { createWebHashHistory, createRouter } from "vue-router";

const routes = [
  // {
  //   path: "/",
  //   redirect: "/login",
  // },
  {
    path: "/login",
    component: () => import("../pages/Login.vue"),
  },
  {
    path: "/todo",
    component: () => import("../pages/TodoList.vue"),
  },
];

export default createRouter({
  history: createWebHashHistory(),
  routes,
});
