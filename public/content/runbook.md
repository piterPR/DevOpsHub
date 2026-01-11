# Runbook: incident response

## Intake
- Confirm the alert in monitoring
- Check the latest deploys
- Assess impact and communicate status

## Analysis
- Review logs and metrics for the last 30 minutes
- Collect context from the trace id
- Decide on quick fix vs rollback

```
# example rollback in helm
helm rollback api-gateway 24
```

## Closure
- Postmortem within 48 hours
- Tasks for hardening and automation
