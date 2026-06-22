"use client";

import Link from "next/link";
import { useState } from "react";
import { useConnection } from "../lib/connection";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/health", label: "Health" },
  { href: "/circuit-breakers", label: "Circuit Breakers" },
  { href: "/costs", label: "Costs" },
  { href: "/failovers", label: "Failovers" },
  { href: "/replay", label: "Replay" },
  { href: "/schema-drift", label: "Schema Drift" },
];

export function Nav() {
  const { apiUrl, token, setApiUrl, setToken } = useConnection();
  const [editing, setEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState(apiUrl);
  const [draftToken, setDraftToken] = useState(token);

  return (
    <header className="nav">
      <div className="nav-links">
        <span className="brand">Meridian Studio</span>
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>
            {l.label}
          </Link>
        ))}
      </div>
      <div className="connection">
        {editing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setApiUrl(draftUrl);
              setToken(draftToken);
              setEditing(false);
            }}
          >
            <input
              value={draftUrl}
              onChange={(e) => setDraftUrl(e.target.value)}
              placeholder="API URL"
              size={26}
            />
            <input
              value={draftToken}
              onChange={(e) => setDraftToken(e.target.value)}
              placeholder="Token (optional)"
              type="password"
              size={14}
            />
            <button type="submit">Save</button>
          </form>
        ) : (
          <button type="button" className="connection-pill" onClick={() => setEditing(true)}>
            {apiUrl}
          </button>
        )}
      </div>
    </header>
  );
}
