"use client";

import { useCallback, useEffect, useState } from "react";
import { useConnection } from "./connection";

export type ApiResult<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "error"; error: string; httpStatus?: number }
  | { status: "ok"; data: T };

/**
 * Fetches `path` against the configured API URL, re-running when connection
 * settings or `path` change. Pass `null` to skip fetching (e.g. no session
 * selected yet) — resolves to `{ status: "idle" }` without a network call.
 */
export function useApiGet<T>(path: string | null): ApiResult<T> & { refetch: () => void } {
  const { apiUrl, token } = useConnection();
  const [result, setResult] = useState<ApiResult<T>>({ status: "loading" });
  const [tick, setTick] = useState(0);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (path === null) {
      setResult({ status: "idle" });
      return;
    }
    let cancelled = false;
    setResult({ status: "loading" });
    fetch(`${apiUrl}${path}`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {},
    })
      .then(async (res) => {
        const body = await res.json().catch(() => ({}));
        if (cancelled) return;
        if (!res.ok) {
          setResult({
            status: "error",
            error: typeof body.error === "string" ? body.error : res.statusText,
            httpStatus: res.status,
          });
          return;
        }
        setResult({ status: "ok", data: body as T });
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setResult({
          status: "error",
          error: err instanceof Error ? err.message : "Network error",
        });
      });
    return () => {
      cancelled = true;
    };
  }, [apiUrl, token, path, tick]);

  return { ...result, refetch };
}

export async function apiPost<T>(
  apiUrl: string,
  token: string,
  path: string,
  body?: unknown,
): Promise<T> {
  const res = await fetch(`${apiUrl}${path}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : res.statusText);
  return data as T;
}
