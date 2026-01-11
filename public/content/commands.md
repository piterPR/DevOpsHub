# Commands that matter

## Linux and diagnostics
- `uptime` - quick view of host health and load average
- `ss -tulpn` - check which processes are listening on ports
- `journalctl -u nginx -n 200` - recent systemd service logs
- `du -sh * | sort -h` - find where disk space went

## Kubernetes
- `kubectl get pods -A -o wide`
- `kubectl describe pod <name>`
- `kubectl logs -f <pod> -c <container>`
- `kubectl top nodes`
- `kubectl get nodes -A`

## Networking
- `dig +short service.company.internal`
- `curl -I https://api.company.com/health`
- `traceroute -I 1.1.1.1`

```
# quick debug inside a container
kubectl run debug --rm -it --image=busybox -- sh
```
