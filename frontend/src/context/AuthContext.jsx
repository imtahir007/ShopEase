import { createContext, useContext, useMemo, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const token = localStorage.getItem("shopease_token");
    const user = JSON.parse(localStorage.getItem("shopease_user") || "null");
    return token && user ? user : null;
  } catch {
    return null;
  }
}

function saveSession(data) {
  if (!data?.token || !data?.user) throw new Error("The server returned an invalid login response.");
  localStorage.setItem("shopease_token", data.token);
  localStorage.setItem("shopease_user", JSON.stringify(data.user));
  return data.user;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  async function login(email, password) {
    const { data } = await api.post("/auth/login", { email: email.trim(), password });
    setUser(saveSession(data));
  }

  async function signup(name, email, password) {
    const { data } = await api.post("/auth/signup", {
      name: name.trim(), email: email.trim(), password,
    });
    setUser(saveSession(data));
  }

  function logout() {
    localStorage.removeItem("shopease_token");
    localStorage.removeItem("shopease_user");
    setUser(null);
  }

  const value = useMemo(() => ({ user, login, signup, logout, isAuthenticated: Boolean(user) }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}
