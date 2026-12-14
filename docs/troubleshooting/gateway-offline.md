---
title: Gateway is offline
description: Find and fix the cause when a gateway shows Offline in the console.
tags: [gateway, troubleshooting]
---

# Gateway is offline

The gateway shows **Offline** in the console for more than two minutes.

| Cause | How to check | Fix |
| :--- | :--- | :--- |
| Agent is not running | `systemctl status orbitly-agent` | `sudo systemctl restart orbitly-agent` |
| Port 8883 is blocked | `nc -vz mqtt.orbitly.example 8883` | Allow outbound TCP 8883 on the site firewall |
| Clock is wrong, so TLS fails | `timedatectl` | Turn on NTP: `sudo timedatectl set-ntp true` |
| Certificate expired | `orbitly-agent cert status` | `orbitly-agent cert renew` |

If none of these fix the problem, collect the agent log and contact support:

```bash
journalctl -u orbitly-agent --since "1 hour ago" > orbitly-agent.log
```
