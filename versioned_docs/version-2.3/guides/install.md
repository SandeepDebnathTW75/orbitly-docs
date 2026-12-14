---
title: Install the agent
description: System requirements and installation options for the Orbitly Edge agent.
tags: [gateway, install]
---

# Install the agent

The Orbitly Edge agent runs on the gateway and forwards sensor readings to the cloud.

## System requirements

| Item | Requirement |
| :--- | :--- |
| Operating system | Ubuntu 22.04 or 24.04, or Debian 12 |
| CPU | 2 cores, x86_64 or arm64 |
| Memory | 1 GB minimum |
| Disk | 2 GB free |

## Install with the script

```bash
curl -sSL https://get.orbitly.example/install.sh | sudo sh
```

## Install from the package repository

```bash
sudo apt-get update
sudo apt-get install orbitly-agent
sudo systemctl enable --now orbitly-agent
```

## Check the installation

```bash
orbitly-agent --version
systemctl status orbitly-agent
```

The status shows `active (running)`. If it does not, see [Gateway is offline](../troubleshooting/gateway-offline.md).
