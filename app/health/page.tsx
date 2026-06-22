"use client";

import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { HealthEntry } from "../../lib/types";

export default function HealthPage() {
  const result = useApiGet<Record<string, HealthEntry>>("/api/health");

  return (
    <div>
      <h1>Provider Health</h1>
      <StatusBlock
        result={result}
        render={(health) => {
          const entries = Object.entries(health);
          if (entries.length === 0) return <p className="muted">No traffic recorded yet.</p>;
          return (
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Status</th>
                  <th>Success rate</th>
                  <th>Avg latency</th>
                  <th>Circuit breaker</th>
                </tr>
              </thead>
              <tbody>
                {entries.map(([provider, h]) => (
                  <tr key={provider}>
                    <td>{provider}</td>
                    <td className={`status-${h.status}`}>{h.status}</td>
                    <td>{h.successRate}</td>
                    <td>{h.avgLatency}ms</td>
                    <td>{h.circuitBreaker}</td>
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
