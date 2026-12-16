"use client";

import { createContext, useState, useEffect, ReactNode } from "react";
import {
  login as loginService,
  logout as logoutService,
} from "@/src/services/auth.service";

interface AuthContextData {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData
);

interface Props {
  children: ReactNode;
}

export function AuthProvider({ children }: Props) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");

    if (storedToken) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setToken(storedToken);
    }
  }, []);

  async function login(email: string, password: string) {
    const data = await loginService(email, password);

    localStorage.setItem("token", data.accessToken);
    localStorage.setItem("refreshToken", data.refreshToken);

    document.cookie = `token=${data.accessToken}; path=/`;

    setToken(data.accessToken);
  }

  function logout() {
    logoutService();

    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
