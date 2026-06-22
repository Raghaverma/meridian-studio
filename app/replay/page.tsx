"use client";

import { useEffect, useState } from "react";
import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { ReplaySummary } from "../../lib/types";

export default function ReplayPage() {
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
      <h1>Replay</h1>
      <StatusBlock
        result={sessions}
        render={(s) =>
          s.sessions.length === 0 ? (
            <p className="muted">
              No recorded sessions yet — start one from the Overview page or call{" "}
              <code>meridian.startRecording()</code>.
            </p>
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
        render={(sum) => (
          <>
            <table>
              <tbody>
                <tr>
                  <th>Requests</th>
                  <td>{sum.requests}</td>
                </tr>
                <tr>
                  <th>Succeeded</th>
                  <td>{sum.succeeded}</td>
                </tr>
                <tr>
                  <th>Failed</th>
                  <td>{sum.failed}</td>
                </tr>
                <tr>
                  <th>Total retries</th>
                  <td>{sum.totalRetries}</td>
                </tr>
                <tr>
                  <th>Window</th>
                  <td>{sum.windowMs}ms</td>
                </tr>
                <tr>
                  <th>Avg / max latency</th>
                  <td>
                    {sum.latency.avgMs}ms / {sum.latency.maxMs}ms
                  </td>
                </tr>
              </tbody>
            </table>

            <h1>By provider</h1>
            <table>
              <thead>
                <tr>
                  <th>Provider</th>
                  <th>Requests</th>
                  <th>Failed</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(sum.providers).map(([p, v]) => (
                  <tr key={p}>
                    <td>{p}</td>
                    <td>{v.requests}</td>
                    <td>{v.failed}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <h1>Circuit breaker transitions</h1>
            {sum.breakerTransitions.length === 0 ? (
              <p className="muted">None.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Provider</th>
                    <th>From</th>
                    <th>To</th>
                    <th>Offset</th>
                  </tr>
                </thead>
                <tbody>
                  {sum.breakerTransitions.map((t, i) => (
                    <tr key={i}>
                      <td>{t.provider}</td>
                      <td>{t.from}</td>
                      <td>{t.to}</td>
                      <td>{t.offsetMs}ms</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </>
        )}
      />
    </div>
  );
}
