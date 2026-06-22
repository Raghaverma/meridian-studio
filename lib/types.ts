export interface HealthEntry {
  status: "healthy" | "degraded" | "down";
  successRate: string;
  avgLatency: number;
  circuitBreaker: string;
}

export interface CircuitBreakerStatus {
  state: string;
  failures: number;
  successes: number;
  lastFailure: string | null;
  nextAttempt: string | null;
}

export interface ProviderInfo {
  name: string;
  capabilities: string[];
}

export interface CostEntry {
  requests: number;
  costPerRequest: number;
  estimatedSpend: number;
}

export interface CostReport {
  providers: Record<string, CostEntry>;
  total: { requests: number; estimatedSpend: number };
  since: string;
  currency: string;
}

export interface RecordingStatus {
  active: boolean;
  sessionName: string | null;
}

export interface BreakerTransition {
  provider: string;
  from: string;
  to: string;
  offsetMs: number;
}

export interface FailoverHop {
  from: string;
  to: string;
  endpoint: string;
  offsetMs: number;
}

export interface ReplaySummary {
  name: string;
  events: number;
  windowMs: number;
  requests: number;
  succeeded: number;
  failed: number;
  totalRetries: number;
  breakerTransitions: BreakerTransition[];
  failovers: FailoverHop[];
  latency: { avgMs: number; maxMs: number };
  providers: Record<string, { requests: number; failed: number }>;
}

export interface SchemaDrift {
  type: string;
  field: string;
  severity: "INFO" | "WARN" | "ERROR";
  oldValue?: unknown;
  newValue?: unknown;
}

export interface DriftEvent {
  fromVersion: number;
  toVersion: number;
  at: string;
  drifts: SchemaDrift[];
}

export interface EndpointReport {
  endpoint: string;
  versions: number;
  latestVersion: number;
  lastCapturedAt: string;
  driftEvents: number;
  breakingEvents: number;
}

export interface RegistryReport {
  provider: string;
  endpoints: EndpointReport[];
  generatedAt: string;
}
