# Tooling and stack

## CI/CD
- GitHub Actions / GitLab CI
- Canary deploys with Flagger
- Policy as code: OPA + Conftest

## IaC
- Terraform + Atlantis
- Pulumi for app teams

## Monitoring
- Grafana + Loki + Tempo
- Alertmanager with runbook links

```
# terraform quick check
terraform fmt -check
terraform validate
terraform plan
```
