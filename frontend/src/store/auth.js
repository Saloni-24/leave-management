import { defineStore } from "pinia";
import { authAPI } from "../api";

export const useAuthStore = defineStore("auth", {
  state: () => ({
    user: JSON.parse(localStorage.getItem("user") || "null"),
    token: localStorage.getItem("token") || null,
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: (state) => !!state.token,
    isEmployee: (state) => state.user?.role === "employee",
    isEmployer: (state) => state.user?.role === "employer",
  },
  actions: {
    async register(payload) {
      this.loading = true; this.error = null;
      try {
        const { data } = await authAPI.register(payload);
        this._setSession(data); return data;
      } catch (err) {
        this.error = err.response?.data?.message || "Registration failed."; throw err;
      } finally { this.loading = false; }
    },
    async login(payload) {
      this.loading = true; this.error = null;
      try {
        const { data } = await authAPI.login(payload);
        this._setSession(data); return data;
      } catch (err) {
        this.error = err.response?.data?.message || "Login failed."; throw err;
      } finally { this.loading = false; }
    },
    logout() {
      this.user = null; this.token = null;
      localStorage.removeItem("token"); localStorage.removeItem("user");
    },
    _setSession({ token, user }) {
      this.token = token; this.user = user;
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    },
  },
});
