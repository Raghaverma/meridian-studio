"use client";

import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { CircuitBreakerStatus } from "../../lib/types";

export default function CircuitBreakersPage() {
  const result = useApiGet<Record<string, CircuitBreakerStatus | null>>("/api/circuit-breakers");

  return (
    <div>
      <h1>Circuit Breakers</h1>
      <StatusBlock
        result={result}
        render={(breakers) => {
          const entries = Object.entries(breakers);
          if (entries.length === 0) return <p className="muted">No providers configured.</p>;
          return (
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>State</th>
                  <th>Failures</th>
                  <th>Successes</th>
                  <th>Last failure</th>
                  <th>Next attempt</th>
                </tr>
              </thead>
              <tbody>
                {entries.map(([provider, b]) => (
                  <tr key={provider}>
                    <td>{provider}</td>
                    <td>{b?.state ?? "—"}</td>
                    <td>{b?.failures ?? "—"}</td>
                    <td>{b?.successes ?? "—"}</td>
                    <td>{b?.lastFailure ?? "—"}</td>
                    <td>{b?.nextAttempt ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }}
      />
    </div>
  );
}
