import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import Login from "../views/Login.vue";
import Signup from "../views/Signup.vue";
import Cart from "../views/Cart.vue";
import MyOrders from "../views/MyOrders.vue";
import Admin from "../views/Admin.vue";

const isAuthenticated = () => !!localStorage.getItem("token");
const isAdmin = () => localStorage.getItem("role") === "admin";

const routes = [
  { path: "/", component: Home },

  {
    path: "/login",
    component: Login,
    meta: { guestOnly: true }
  },
  {
    path: "/signup",
    component: Signup,
    meta: { guestOnly: true }
  },
  { path: "/cart", component: Cart },
  { path: "/my-orders", component: MyOrders },

  {
    path: "/admin",
    component: Admin,
    meta: { adminOnly: true }
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

// 🔐 ROUTE GUARDS
router.beforeEach((to, _from, next) => {
  const loggedIn = isAuthenticated();

  if (to.meta.guestOnly && loggedIn) {
    return next("/");
  }

  if (to.meta.adminOnly && !isAdmin()) {
    return next("/");
  }

  next();
});

export default router;
