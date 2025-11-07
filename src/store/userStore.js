import { create } from "zustand";

const useUserStore = create((set) => ({
  username: "",
  password: "",
  theme: "light",

  setCredentials: (username, password) => set({ username, password }),
  clearUser: () => set({ username: "", password: "" }),
  toggleTheme: () => set((s) => ({ theme: s.theme === "light" ? "dark" : "light" })),
}));

export default useUserStore;
