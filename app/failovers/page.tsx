"use client";

import { useEffect, useState } from "react";
import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { ReplaySummary } from "../../lib/types";

export default function FailoversPage() {
  const sessions = useApiGet<{ sessions: string[] }>("/api/replay/sessions");
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    if (sessions.status === "ok" && !selected && sessions.data.sessions.length > 0) {
      setSelected(sessions.data.sessions[sessions.data.sessions.length - 1] ?? null);
    }
  }, [sessions, selected]);

  const summary = useApiGet<ReplaySummary>(
    selected ? `/api/replay/sessions/${encodeURIComponent(selected)}` : null,
  );

  return (
    <div>
      <h1>Failovers</h1>
      <p className="muted">
        Derived from a recorded reliability session — a failed call on one provider immediately
        followed by an attempt of the same endpoint on another. Start a recording from Overview to
        capture live failovers.
      </p>

      <StatusBlock
        result={sessions}
        render={(s) =>
          s.sessions.length === 0 ? (
            <p className="muted">No recorded sessions yet.</p>
          ) : (
            <p>
              Session:{" "}
              <select value={selected ?? ""} onChange={(e) => setSelected(e.target.value)}>
                {s.sessions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </p>
          )
        }
      />

      <StatusBlock
        result={summary}
        render={(sum) =>
          sum.failovers.length === 0 ? (
            <p className="muted">No failover hops in this session.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>From</th>
                  <th>To</th>
                  <th>Endpoint</th>
                  <th>Offset</th>
                </tr>
              </thead>
              <tbody>
                {sum.failovers.map((f, i) => (
                  <tr key={i}>
                    <td>{f.from}</td>
                    <td>{f.to}</td>
                    <td>{f.endpoint}</td>
                    <td>{f.offsetMs}ms</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        }
      />
    </div>
  );
}
