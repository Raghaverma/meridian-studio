"use client";

import { useApiGet } from "../../lib/api";
import { StatusBlock } from "../../components/StatusBlock";
import type { CostReport } from "../../lib/types";

export default function CostsPage() {
  const result = useApiGet<CostReport>("/api/cost");

  return (
    <div>
      <h1>Costs</h1>
      <StatusBlock
        result={result}
        render={(report) => {
          const entries = Object.entries(report.providers);
          return (
            <>
              <p className="muted">
                Since {report.since} — {report.total.requests} requests,{" "}
                {report.currency} {report.total.estimatedSpend.toFixed(2)} estimated
              </p>
              {entries.length === 0 ? (
                <p className="muted">No traffic recorded yet.</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Provider</th>
                      <th>Requests</th>
                      <th>Cost / request</th>
                      <th>Estimated spend</th>
                    </tr>
                  </thead>
                  <tbody>
                    {entries.map(([provider, c]) => (
                      <tr key={provider}>
                        <td>{provider}</td>
                        <td>{c.requests}</td>
                        <td>
                          {report.currency} {c.costPerRequest}
                        </td>
                        <td>
                          {report.currency} {c.estimatedSpend.toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </>
          );
        }}
      />
    </div>
  );
}
