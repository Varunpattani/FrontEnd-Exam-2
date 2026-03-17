import { createContext, useContext, useEffect, useState, useMemo } from "react";
import { getUserData, getToken } from "../services/authService";

const AuthCtx = createContext(null);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function init() {
      try {
        const token = getToken();

        if (token) {
          const userInfo = getUserData();
          setCurrentUser(userInfo);
        }
      } catch (err) {
        console.error("init auth failed", err);
      } finally {
        setIsLoading(false);
      }
    }

    init();
  }, []);

  const login = (data) => {
    setCurrentUser(data);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const ctxValue = useMemo(() => {
    return {
      user: currentUser,
      loading: isLoading,
      loginAuth: login,
      logoutAuth: logout,
      isAuthenticated: !!currentUser
    };
  }, [currentUser, isLoading]);

  return (
    <AuthCtx.Provider value={ctxValue}>
      {children}
    </AuthCtx.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthCtx);

  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return ctx;
};