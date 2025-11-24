import React, { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const API_BASE =
    import.meta.env.VITE_API_BASE_URL ||
    "https://breachalert-backend.onrender.com/api";

  // Restore login session on refresh
  useEffect(() => {
    const saved = localStorage.getItem("auth");
    if (saved) {
      const parsed = JSON.parse(saved);
      setUser(parsed.user);
    }
    setLoading(false);
  }, []);

  // -------------------------------
  // LOGIN
  // -------------------------------
  const login = async (email, password) => {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok)
        return { success: false, error: data.error || "Login failed" };

      const authData = {
        token: data.token,
        user: data.user,
      };

      localStorage.setItem("auth", JSON.stringify(authData));
      setUser(data.user);
      return { success: true };
    } catch (err) {
      return { success: false, error: "Network error" };
    }
  };

  // -------------------------------
  // REGISTER
  // -------------------------------
  const register = async (info) => {
    try {
      const res = await fetch(`${API_BASE}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(info),
      });

      const data = await res.json();

      if (!res.ok)
        return { success: false, error: data.error || "Registration failed" };

      const authData = {
        token: data.token,
        user: data.user,
      };

      localStorage.setItem("auth", JSON.stringify(authData));
      setUser(data.user);

      return { success: true };
    } catch (err) {
      return { success: false, error: "Network error" };
    }
  };

  const logout = () => {
    localStorage.removeItem("auth");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
