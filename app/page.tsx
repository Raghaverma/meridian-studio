"use client";

import { useState } from "react";
import { apiPost, useApiGet } from "../lib/api";
import { useConnection } from "../lib/connection";
import { StatusBlock } from "../components/StatusBlock";
import type { RecordingStatus } from "../lib/types";

const PANELS = [
  { href: "/health", label: "Health", desc: "Per-provider status, success rate, latency" },
  { href: "/circuit-breakers", label: "Circuit Breakers", desc: "State, failure counts, next attempt" },
  { href: "/costs", label: "Costs", desc: "Estimated spend by provider" },
  { href: "/failovers", label: "Failovers", desc: "Failover hops from a recorded session" },
  { href: "/replay", label: "Replay", desc: "Full reliability timelines" },
  { href: "/schema-drift", label: "Schema Drift", desc: "Versioned response-schema history" },
];

export default function OverviewPage() {
  const { apiUrl, token } = useConnection();
  const recording = useApiGet<RecordingStatus>("/api/recording/status");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    try {
      await apiPost(apiUrl, token, "/api/recording/start", name ? { name } : {});
      recording.refetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to start recording");
    } finally {
      setBusy(false);
    }
  }

  async function stop() {
    setBusy(true);
    try {
      await apiPost(apiUrl, token, "/api/recording/stop", {});
      recording.refetch();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to stop recording");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <h1>Overview</h1>

      <div className="panel-grid">
        {PANELS.map((p) => (
          <a key={p.href} className="panel-card" href={p.href}>
            <span className="label">{p.label}</span>
            <span className="desc">{p.desc}</span>
          </a>
        ))}
      </div>

      <h1>Recording</h1>
      <StatusBlock
        result={recording}
        render={(status) => (
          <div>
            {status.active ? (
              <p>
                Recording <strong>{status.sessionName}</strong> —{" "}
                <button type="button" className="secondary" disabled={busy} onClick={stop}>
                  Stop
                </button>{" "}
                (view it under Replay / Failovers once stopped)
              </p>
            ) : (
              <p>
                <input
                  placeholder="session name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />{" "}
                <button type="button" className="secondary" disabled={busy} onClick={start}>
                  Start recording
                </button>
              </p>
            )}
          </div>
        )}
      />
    </div>
  );
}
