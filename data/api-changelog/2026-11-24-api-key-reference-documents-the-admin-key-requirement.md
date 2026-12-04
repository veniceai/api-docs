---
title: API key reference documents the Admin key requirement
date: 2026-11-24
type: fixed
areas: [api-keys]
---

The API reference says the API key management endpoints need an Admin key and return 401 to an Inference key.

The endpoints are `GET /api_keys`, `POST /api_keys`, `PATCH /api_keys`, `DELETE /api_keys`, `GET /api_keys/{id}` and `GET /api_keys/rate_limits/log`, and an Inference key gets 401 `Admin API key required`. The reference also marks `id` as required on `DELETE /api_keys`. `DELETE /api_keys` returns 400 without an `id`, which can be sent as the `id` query parameter or in the request body. The API's behavior did not change.
