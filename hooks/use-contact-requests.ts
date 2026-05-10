"use client";

import { useState, useEffect, useCallback } from "react";
import { getStoredToken } from "@/lib/api";

const CMS_API = process.env.NEXT_PUBLIC_CMS_API || "http://localhost:8080";

export interface ContactRequest {
  id: number;
  name: string;
  phone: string;
  email: string;
  content: string;
  contactStatus: number;
  createdAt: string;
}

export function useContactRequests() {
  const [contacts, setContacts] = useState<ContactRequest[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchContacts = useCallback(async () => {
    const token = getStoredToken();
    if (!token) return;

    setIsLoading(true);
    try {
      const response = await fetch(
        `${CMS_API}/contact-request/list?version=1.0`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      if (response.ok) {
        const result = await response.json();
        setContacts(result.data?.data || []);
      }
    } catch (error) {
      console.error("Failed to fetch contacts:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateStatus = async (id: number, status: number) => {
    const token = getStoredToken();
    if (!token) return false;

    try {
      const response = await fetch(
        `${CMS_API}/contact-request/${id}/status?status=${status}&version=1.0`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        },
      );
      if (response.ok) {
        setContacts((prev) =>
          prev.map((c) => (c.id === id ? { ...c, contactStatus: status } : c)),
        );
        return true;
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
    return false;
  };

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  return {
    contacts,
    isLoading,
    updateStatus,
    refetch: fetchContacts,
  };
}
