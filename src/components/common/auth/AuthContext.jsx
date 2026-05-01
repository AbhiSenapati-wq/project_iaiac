import { createContext, useContext, useState, useEffect } from "react";
import api from "../../../api/axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ============================================================
  // LOAD SESSION FROM LOCALSTORAGE
  // ============================================================
  useEffect(() => {
    try {
      const token = localStorage.getItem("token");
      const storedUser = localStorage.getItem("currentUser");

      if (token && storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (err) {
      console.error("? Failed to restore session:", err);
      localStorage.removeItem("token");
      localStorage.removeItem("currentUser");
    } finally {
      setLoading(false);
    }
  }, []);

  // ============================================================
  // REGISTER
  // ============================================================
  const register = async (formData) => {
    setError(null);

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        password: formData.password,
        education: formData.education,
      };

      console.log("?? REGISTER PAYLOAD:", payload);

      const res = await api.post("/auth/register", payload);

      console.log("? REGISTER RESPONSE:", res.data);

      // Backend returns: { status, message, user }
      if (res.data?.status !== "success") {
        throw new Error(res.data?.message || "Registration failed");
      }

      return {
        success: true,
        message: res.data.message || "Registration successful",
        user: res.data.user,
      };

    } catch (err) {
      console.error("? REGISTER ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Registration failed";

      setError(message);

      return { success: false, message };
    }
  };

  // ============================================================
  // LOGIN (Phone-based)
  // ============================================================
  const login = async (phone, password) => {
    setError(null);

    try {
      const res = await api.post("/auth/login", { phone, password });

      console.log("?? LOGIN RESPONSE:", res.data);

      // Backend returns: { status, message, access_token, user }
      if (res.data?.status !== "success") {
        throw new Error(res.data?.message || "Login failed");
      }

      const { access_token, user } = res.data;

      if (!access_token || !user) {
        throw new Error("Invalid login response from server");
      }

      localStorage.setItem("token", access_token);
      localStorage.setItem("currentUser", JSON.stringify(user));
      setUser(user);

      return { success: true, user };

    } catch (err) {
      console.error("? LOGIN ERROR:", err);

      const message =
        err.response?.data?.message ||
        err.message ||
        "Invalid credentials";

      setError(message);

      return { success: false, message };
    }
  };

  // ============================================================
  // LOGOUT
  // ============================================================
  const logout = async () => {
    try {
      // Optional future backend logout:
      // await api.post("/auth/logout");
    } catch (err) {
      console.warn("?? Backend logout failed:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("currentUser");
      setUser(null);
      setError(null);
    }
  };

  // ============================================================
  // UPDATE PROFILE IMAGE
  // ============================================================
  const updateProfileImage = async (imageBase64) => {
    if (!user) return { success: false, message: "No user logged in" };

    try {
      const updatedUser = { ...user, profileImage: imageBase64 };

      setUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));

      try {
        await api.put("/students/me/avatar", { avatar: imageBase64 });
      } catch (syncErr) {
        console.warn("?? Avatar sync failed:", syncErr);
      }

      return { success: true, user: updatedUser };

    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Failed to update profile image";

      setError(message);
      return { success: false, message };
    }
  };

  // ============================================================
  // UPDATE PROFILE
  // ============================================================
  const updateProfile = async (updateData) => {
    if (!user) return { success: false, message: "No user logged in" };

    try {
      const res = await api.put("/students/me", updateData);

      const updatedUser = { ...user, ...res.data?.user };

      setUser(updatedUser);
      localStorage.setItem("currentUser", JSON.stringify(updatedUser));

      return { success: true, user: updatedUser };

    } catch (err) {
      const message =
        err.response?.data?.message ||
        "Failed to update profile";

      setError(message);
      return { success: false, message };
    }
  };

  // ============================================================
  // HELPERS
  // ============================================================
  const isAuthenticated = () => {
    return !!localStorage.getItem("token") && !!user;
  };

  const getToken = () => localStorage.getItem("token");

  const value = {
    user,
    setUser,
    register,
    login,
    logout,
    updateProfileImage,
    updateProfile,
    isAuthenticated,
    getToken,
    loading,
    error,
    clearError: () => setError(null),
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

// ============================================================
// HOOK
// ============================================================
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
