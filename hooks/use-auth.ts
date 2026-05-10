"use client";

import { useState, useEffect, useCallback } from "react";
import {
  login as apiLogin,
  logout as apiLogout,
  verifyToken,
  getStoredToken,
  getStoredUser,
} from "@/lib/api";

interface User {
  id: number;
  username: string;
  fullName: string;
  postCode: string;
}

export function useAuth() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Check authentication status on mount
  useEffect(() => {
    async function checkAuth() {
      const token = getStoredToken();
      if (!token) {
        setIsLoading(false);
        return;
      }

      try {
        const isValid = await verifyToken();
        if (isValid) {
          const storedUser = getStoredUser();
          if (storedUser) {
            setUser({
              id: storedUser.id,
              username: storedUser.username,
              fullName: storedUser.fullName,
              postCode: storedUser.postCode,
            });
            setIsAuthenticated(true);
          }
        }
      } catch {
        // Token invalid, clear it
        apiLogout();
      }
      setIsLoading(false);
    }

    checkAuth();
  }, []);

  const login = useCallback(
    async (username: string, password: string): Promise<boolean> => {
      setError(null);
      setIsLoading(true);

      try {
        const userData = await apiLogin(username, password);

        if (!userData?.accessToken) {
          throw new Error("Không nhận được token từ server");
        }

        // Check if user has postCode (internal user requirement)
        if (!userData.postCode) {
          apiLogout();
          throw new Error("Tài khoản chưa được gán bưu cục");
        }

        setUser({
          id: userData.id,
          username: userData.username,
          fullName: userData.fullName,
          postCode: userData.postCode,
        });
        setIsAuthenticated(true);
        return true;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Đăng nhập thất bại";
        setError(message);
        return false;
      } finally {
        setIsLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(() => {
    apiLogout();
    setIsAuthenticated(false);
    setUser(null);
    setError(null);
  }, []);

  return {
    isAuthenticated,
    isLoading,
    user,
    error,
    login,
    logout,
  };
}
