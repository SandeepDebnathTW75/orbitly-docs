---
title: Release notes
description: Changes in each Orbitly Edge release, with upgrade steps.
slug: /release-notes
---

# Release notes

## 2.4.0

### New

- **Two-point calibration (beta):** calibrate temperature sensors from the SDK, Python, or the REST API. See [Calibrate sensors](guides/calibrate-sensors.mdx).
- **Bulk device registration:** register up to 100 devices in one `POST /v2/devices` request.

### Changed

- The console menu **Devices > Gateways > Add gateway** is now **Fleet > Gateways > Register**.
- The rate-limit response header is now `X-RateLimit-Remaining`.

### Upgrade steps

```bash
sudo apt-get update && sudo apt-get install --only-upgrade orbitly-agent
```

## 2.3.0

- Added certificate renewal from the agent CLI.
