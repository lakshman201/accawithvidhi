# Requirement: GCP Infrastructure

## What the specification requires

- **Services:** Cloud Run (FastAPI), Cloud SQL PostgreSQL 15, Memorystore Redis, GCS, Cloud Tasks, Logging/Monitoring, Secret Manager, Cloud Build + Artifact Registry, Firebase Hosting or Cloud CDN for frontend, Load Balancing + Cloud Armor.
- **Environments:** `development` (docker-compose: Postgres + Redis), `staging` (shared DB, small Run), `production` (HA SQL, Run autoscale 1–10).

## How we will fulfill it

1. **IaC:** Terraform or Pulumi (or documented console + export) for reproducible envs; separate GCP projects or labels per env.
2. **Networking:** Cloud SQL private IP; Run connects via VPC connector; no public DB.
3. **Secrets:** Bootstrap deploy SA; runtime reads DB URL, JWT keys, Razorpay keys from Secret Manager.
4. **CI/CD:** Cloud Build triggers on tag/main: build image, push to Artifact Registry, deploy Run with new revision; migrations run as Job or init step before traffic shift.
5. **Frontend:** Static build to GCS bucket + Cloud CDN or Firebase Hosting with env-specific API base URL.

## Acceptance checklist

- [ ] Staging mirrors production topology at smaller scale.
- [ ] Rollback path: previous Cloud Run revision pinned and tested.
