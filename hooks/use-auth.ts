"use client";

import { useCallback } from "react";

interface User {
  id: number;
  username: string;
  fullName: string;
  postCode: string;
}

const FAKE_USER: User = {
  id: 1,
  username: "admin",
  fullName: "Administrator",
  postCode: "HN001",
};

export function useAuth() {
  const login = useCallback(async (_username: string, _password: string): Promise<boolean> => {
    return true;
  }, []);

  const logout = useCallback(() => {}, []);

  return {
    isAuthenticated: true,
    isLoading: false,
    user: FAKE_USER,
    error: null,
    login,
    logout,
  };
}
