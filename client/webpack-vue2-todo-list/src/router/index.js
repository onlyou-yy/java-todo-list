import Vue from "vue";
import VueRouter from "vue-router";

Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    redirect: "/login",
  },
  {
    path: "/login",
    component: () => import("../pages/Login.vue"),
  },
  {
    path: "/todo",
    component: () => import("../pages/TodoList.vue"),
  },
];

export default new VueRouter({
  routes,
});
