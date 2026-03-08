import { createRouter, createWebHistory } from "vue-router";
import { useAuthStore } from "../store/auth";

import LoginView from "../views/LoginView.vue";
import RegisterView from "../views/RegisterView.vue";
import EmployeeDashboard from "../views/EmployeeDashboard.vue";
import EmployerDashboard from "../views/EmployerDashboard.vue";
import ApplyLeave from "../views/ApplyLeave.vue";
import NotFound from "../views/NotFound.vue";

const routes = [
  { path: "/", redirect: "/login" },
  { path: "/login", component: LoginView, meta: { guest: true } },
  { path: "/register", component: RegisterView, meta: { guest: true } },
  { path: "/employee/dashboard", component: EmployeeDashboard, meta: { requiresAuth: true, role: "employee" } },
  { path: "/employee/apply", component: ApplyLeave, meta: { requiresAuth: true, role: "employee" } },
  { path: "/employer/dashboard", component: EmployerDashboard, meta: { requiresAuth: true, role: "employer" } },
  { path: "/:pathMatch(.*)*", component: NotFound },
];

const router = createRouter({ history: createWebHistory(), routes });

router.beforeEach((to, from, next) => {
  const auth = useAuthStore();
  if (to.meta.requiresAuth && !auth.isAuthenticated) return next("/login");
  if (to.meta.guest && auth.isAuthenticated) return next(auth.isEmployee ? "/employee/dashboard" : "/employer/dashboard");
  if (to.meta.role && auth.user?.role !== to.meta.role) return next(auth.isEmployee ? "/employee/dashboard" : "/employer/dashboard");
  next();
});

export default router;
