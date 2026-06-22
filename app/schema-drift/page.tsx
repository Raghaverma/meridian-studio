"use client";

import { useEffect, useState } from "react";
import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { DriftEvent, RegistryReport } from "../../lib/types";

export default function SchemaDriftPage() {
  const providers = useApiGet<{ providers: string[] }>("/api/registry/providers");
  const [provider, setProvider] = useState<string | null>(null);
  const [endpoint, setEndpoint] = useState<string | null>(null);

  useEffect(() => {
    if (providers.status === "ok" && !provider && providers.data.providers.length > 0) {
      setProvider(providers.data.providers[0] ?? null);
    }
  }, [providers, provider]);

  const report = useApiGet<RegistryReport>(provider ? `/api/registry/${provider}` : null);
  const history = useApiGet<{ history: DriftEvent[] }>(
    provider && endpoint
      ? `/api/registry/${provider}?endpoint=${encodeURIComponent(endpoint)}`
      : null,
  );

  return (
    <div>
      <h1>Schema Drift</h1>

      <StatusBlock
        result={providers}
        render={(p) =>
          p.providers.length === 0 ? (
            <p className="muted">
              No schema snapshots yet — capture one with{" "}
              <code>meridian.registry.snapshot(provider, endpoint, sampleResponse)</code>.
            </p>
          ) : (
            <p>
              Provider:{" "}
              <select
                value={provider ?? ""}
                onChange={(e) => {
                  setProvider(e.target.value);
                  setEndpoint(null);
                }}
              >
                {p.providers.map((name) => (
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
        result={report}
        render={(r) => (
          <table>
            <thead>
              <tr>
                <th>Endpoint</th>
                <th>Latest version</th>
                <th>Drift events</th>
                <th>Breaking</th>
                <th>Last captured</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {r.endpoints.map((e) => (
                <tr key={e.endpoint}>
                  <td>{e.endpoint}</td>
                  <td>v{e.latestVersion}</td>
                  <td>{e.driftEvents}</td>
                  <td>{e.breakingEvents}</td>
                  <td>{e.lastCapturedAt}</td>
                  <td>
                    <button type="button" className="secondary" onClick={() => setEndpoint(e.endpoint)}>
                      History
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      />

      {endpoint && (
        <>
          <h1>Drift history — {endpoint}</h1>
          <StatusBlock
            result={history}
            render={(h) =>
              h.history.length === 0 ? (
                <p className="muted">No drift recorded for this endpoint.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>At</th>
                      <th>v{"{from}"} → v{"{to}"}</th>
                      <th>Drifts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {h.history.map((event, i) => (
                      <tr key={i}>
                        <td>{event.at}</td>
                        <td>
                          v{event.fromVersion} → v{event.toVersion}
                        </td>
                        <td>
                          {event.drifts.map((d, j) => (
                            <div key={j}>
                              [{d.severity}] {d.type} {d.field}
                            </div>
                          ))}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )
            }
          />
        </>
      )}
    </div>
  );
}
