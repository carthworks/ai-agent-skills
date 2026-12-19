---
name: observability-and-logging
description: |
  Guides production observability: structured JSON logging, correlation and trace
  IDs, OpenTelemetry instrumentation, RED/USE metrics, PII/secret redaction,
  health/readiness probes, and SLO-oriented alerting. Use when adding logging,
  tracing, metrics, error tracking, or debugging telemetry in backend services
  and APIs. Do NOT use for browser console branding (use
  developer-console-signature) or frontend UI toast notifications.
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - observability
    - logging
    - opentelemetry
    - tracing
    - monitoring
    - devops
---

# Observability & Structured Logging

## The Three Pillars

1. **Logs**: Structured JSON events explaining *what happened* with contextual fields (never free-form string concatenation).
2. **Metrics**: Aggregatable numbers tracking **RED** (Rate, Errors, Duration) for services and **USE** (Utilization, Saturation, Errors) for infrastructure.
3. **Traces**: Distributed spans (OpenTelemetry) linking requests across services via W3C `traceparent` headers.

## Structured JSON Log Format

Emit consistent single-line JSON to `stdout` / `stderr` (let the platform ship/index logs):

```json
{
  "timestamp": "2026-12-20T00:00:00.000Z",
  "level": "info",
  "service": "orders-api",
  "requestId": "req_01J...",
  "traceId": "4bf92f3577b34da6a3ce929d0e0e4736",
  "event": "order.created",
  "durationMs": 42,
  "statusCode": 201
}
```

### Log Level Discipline

| Level | Use for |
|---|---|
| `debug` | Local/temporary diagnostics (disabled by default in production) |
| `info` | High-value business/lifecycle events (`order.created`, `job.completed`) |
| `warn` | Recoverable anomalies (retry triggered, degraded fallback, approaching quota) |
| `error` | Failed operation requiring attention (unhandled exception, upstream outage) |

## PII & Secret Redaction (Mandatory)

Never log: passwords, API keys, `Authorization` / `Cookie` headers, session tokens, full credit card numbers, SSNs, or raw request bodies containing PII. Configure an explicit redaction list in the logger (e.g., `pino` `redact` paths or a structlog processor).

```ts
import pino from 'pino';

export const logger = pino({
  level: process.env.LOG_LEVEL ?? 'info',
  redact: {
    paths: ['req.headers.authorization', 'req.headers.cookie', '*.password', '*.token', '*.apiKey'],
    censor: '[REDACTED]',
  },
});
```

## Health & Readiness Probes

Expose separate lightweight endpoints:
- **`/healthz` (liveness)**: Process is alive and event loop responsive. Never call external DBs here (avoids cascading restarts).
- **`/readyz` (readiness)**: Verifies required dependencies (DB pool, critical queue) with short timeouts before accepting traffic.

## Alerting Principles

- Alert on **symptoms** (error rate burn, p95/p99 latency SLO breach, queue backlog) rather than noisy causes (single CPU spike).
- Every alert must be actionable and link to a runbook or clear owner.
- Use bounded metric label cardinality — **never** put `userId`, `requestId`, or raw URL paths with IDs into metric labels.

## Checklist

- [ ] Logs emit structured JSON to `stdout`/`stderr` with `timestamp`, `level`, `service`, and `requestId`/`traceId`.
- [ ] Sensitive headers, tokens, passwords, and PII are redacted at the logger layer.
- [ ] Log levels are used consistently (no `error` for expected 4xx validation responses).
- [ ] OpenTelemetry propagates trace context across outbound HTTP/RPC/queue calls.
- [ ] Separate `/healthz` (liveness) and `/readyz` (readiness) endpoints exist.
- [ ] Metric labels avoid high-cardinality values (`userId`, `orderId`, raw paths).
- [ ] Alerts target user-facing SLOs and avoid noisy false positives.
