"use client";

import { createContext, type ReactNode, useContext, useEffect, useState } from "react";

const DEFAULT_API_URL = "http://127.0.0.1:4243";
const STORAGE_KEY_URL = "meridian-studio-api-url";
const STORAGE_KEY_TOKEN = "meridian-studio-token";

interface ConnectionState {
  apiUrl: string;
  token: string;
  setApiUrl: (url: string) => void;
  setToken: (token: string) => void;
}

const ConnectionContext = createContext<ConnectionState | null>(null);

export function ConnectionProvider({ children }: { children: ReactNode }) {
  const [apiUrl, setApiUrlState] = useState(DEFAULT_API_URL);
  const [token, setTokenState] = useState("");

  // Read persisted settings after mount — localStorage isn't available during SSR.
  useEffect(() => {
    setApiUrlState(localStorage.getItem(STORAGE_KEY_URL) ?? DEFAULT_API_URL);
    setTokenState(localStorage.getItem(STORAGE_KEY_TOKEN) ?? "");
  }, []);

  const setApiUrl = (url: string) => {
    setApiUrlState(url);
    localStorage.setItem(STORAGE_KEY_URL, url);
  };
  const setToken = (next: string) => {
    setTokenState(next);
    localStorage.setItem(STORAGE_KEY_TOKEN, next);
  };

  return (
    <ConnectionContext.Provider value={{ apiUrl, token, setApiUrl, setToken }}>
      {children}
    </ConnectionContext.Provider>
  );
}

export function useConnection(): ConnectionState {
  const ctx = useContext(ConnectionContext);
  if (!ctx) throw new Error("useConnection must be used within a ConnectionProvider");
  return ctx;
}
