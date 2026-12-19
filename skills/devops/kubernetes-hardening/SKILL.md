---
name: kubernetes-hardening
description: |
  Guides production security and reliability hardening for Kubernetes manifests
  and Helm charts. Covers Pod Security Standards (restricted profile), non-root
  execution, read-only root filesystems, capability drops, resource limits,
  probes, default-deny NetworkPolicies, least-privilege RBAC, and external
  secrets. Use when creating or auditing Kubernetes YAML manifests or Helm
  templates. Do NOT use for Dockerfiles or docker-compose (use
  dockerfile-best-practices).
license: Apache-2.0
metadata:
  version: v1
  publisher: carthworks
  tags:
    - kubernetes
    - k8s
    - containers
    - security
    - devops
    - infra
---

# Kubernetes Hardening & Production Standards

## Non-Negotiables (Restricted Pod Security Standard)

1. Run containers **non-root** (`runAsNonRoot: true`, explicit numeric `runAsUser`).
2. Set `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, and `capabilities.drop: ["ALL"]`.
3. Enable `seccompProfile.type: RuntimeDefault`.
4. Always specify CPU/memory `requests` and `limits`, plus readiness/liveness probes.

## Hardened Pod / Container Baseline

```yaml
spec:
  automountServiceAccountToken: false
  securityContext:
    runAsNonRoot: true
    runAsUser: 10001
    runAsGroup: 10001
    fsGroup: 10001
    seccompProfile:
      type: RuntimeDefault
  containers:
    - name: app
      image: ghcr.io/org/app@sha256:<pinned-digest>
      securityContext:
        allowPrivilegeEscalation: false
        readOnlyRootFilesystem: true
        capabilities:
          drop: ["ALL"]
      resources:
        requests:
          cpu: "100m"
          memory: "128Mi"
        limits:
          cpu: "500m"
          memory: "256Mi"
      ports:
        - containerPort: 8080
      readinessProbe:
        httpGet: { path: /readyz, port: 8080 }
        initialDelaySeconds: 5
        periodSeconds: 10
      livenessProbe:
        httpGet: { path: /healthz, port: 8080 }
        initialDelaySeconds: 15
        periodSeconds: 20
      volumeMounts:
        - name: tmp
          mountPath: /tmp
  volumes:
    - name: tmp
      emptyDir: {}
```

## Network & Access Control

- **Default-deny `NetworkPolicy`** per namespace, then explicitly allow only required ingress/egress (DNS port 53 + required upstream services/DBs).
- **RBAC**: Bind dedicated `ServiceAccount` per workload (never `default`). Grant minimal verbs/resources — avoid `cluster-admin` or wildcard `*` permissions.
- **Secrets**: Never store plaintext credentials in manifests or Git. Use External Secrets Operator, Sealed Secrets, or cloud KMS/CSI secret drivers. Enable etcd encryption at rest.
- **Disruption & Availability**: Set `PodDisruptionBudget` (`minAvailable` / `maxUnavailable`) and `replicas >= 2` with `topologySpreadConstraints` for critical services.
- **Namespace Enforcement**: Label namespaces with `pod-security.kubernetes.io/enforce: restricted`.

## Audit Checklist

- [ ] Namespace enforces `restricted` Pod Security Standard.
- [ ] Images pinned by version/digest (never `:latest`).
- [ ] `runAsNonRoot`, `allowPrivilegeEscalation: false`, `readOnlyRootFilesystem: true`, `capabilities.drop: [ALL]`, and `seccompProfile: RuntimeDefault` set.
- [ ] `automountServiceAccountToken: false` unless the workload explicitly calls the Kubernetes API.
- [ ] CPU/memory `requests` and `limits` configured on every container.
- [ ] Liveness, readiness (and startup for slow boots) probes configured.
- [ ] Default-deny `NetworkPolicy` applied with explicit allow rules.
- [ ] Zero plaintext secrets in YAML manifests or Helm `values.yaml` committed to Git.
- [ ] `PodDisruptionBudget` defined for production deployments.
