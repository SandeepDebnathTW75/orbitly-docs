---
title: Devices API reference
description: REST reference for registering devices, reading telemetry, and running calibration jobs.
---

# Devices API reference

The full Devices API reference is generated from the OpenAPI 3.1 file `openapi/devices-v2.yaml` in this repository, and published with every build.

[Open the Devices API reference](pathname:///api/devices/)

## How the reference is built

1. Writers and engineers edit `openapi/devices-v2.yaml` in a pull request.
2. CI runs Spectral with the rules in `.spectral.yaml`. The check fails if an operation has no summary, description, or example.
3. The build runs `redocly build-docs` and publishes the result under `/api/devices/`.

## Base URL and authentication

| Item | Value |
| :--- | :--- |
| Base URL | `https://api.orbitly.example/v2` |
| Authentication | Bearer token in the `Authorization` header |
| Rate limit | 600 requests per minute per token |
