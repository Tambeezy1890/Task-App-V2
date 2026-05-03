import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api.js";

const AuthContext = createContext();

export const useAuthContext = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);
  const checkAuth = async () => {
    try {
      const res = await api.get("/auth/get-user");
      setUser(res.data.user);
    } catch (err) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (userData) => {
    try {
      setLoading(true);
      setMessage(null);

      const res = await api.post("/auth/login", userData);
      const { token, newUser, message } = res.data;

      setMessage({
        text: message,
        id: Date.now(),
      });

      localStorage.setItem("token", token);
      setUser(newUser);

      return res.data;
    } catch (err) {
      console.error(err.response?.data);

      setUser(null); // important

      setMessage({
        text: err.response?.data?.message || "Login failed",
        id: Date.now(),
      });

      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setLoading(true);
    localStorage.removeItem("token");
    setMessage({
      text: "Logged out successfully",
      id: Date.now(),
    });
    const timer = setTimeout(() => {
      setLoading(null);
    }, 4000);
    return () => clearTimeout(timer);
  };

  const signup = async () => {};

  const isAuthorised = !!user;

  return (
    <AuthContext.Provider
      value={{
        login,
        user,
        message,
        isAuthorised,
        logout,
        loading,
        setMessage,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
