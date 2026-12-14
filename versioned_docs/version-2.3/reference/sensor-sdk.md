---
title: Sensor SDK reference
description: C reference for the Orbitly Sensor SDK, generated with Doxygen.
---

# Sensor SDK reference

The C reference is generated with Doxygen from the comments in `sdk/include/orbitly_sensor.h`, and published with every build.

[Open the Sensor SDK reference](pathname:///sdk/c/index.html)

## How the reference is built

- Doxygen reads only the public headers in `sdk/include`.
- `WARN_IF_UNDOCUMENTED` and `WARN_AS_ERROR` are on, so CI fails if a public function, parameter, or return code has no description.
- The HTML output goes to `build/sdk/c` inside the site build.

## Comment conventions

| Tag | Rule |
| :--- | :--- |
| `@brief` | One sentence, verb first, present tense |
| `@param[in]` or `@param[out]` | Direction, meaning, and unit for every parameter |
| `@retval` | Every return code, with what the caller should do |
| `@pre` | Conditions that must be true before the call |
| `@see` | Related functions and the task guide |
