---
title: Restrict API keys to specific IP addresses
date: 2026-10-05
type: new
areas: [api-keys]
---

Set `ipAllowlist` on a key to accept requests only from up to 100 IP addresses or CIDR ranges; requests from anywhere else get a 403.

`POST /api_keys`, `PATCH /api_keys` and `POST /api_keys/generate_web3_key` accept `ipAllowlist`, a list of up to 100 public IPv4 or IPv6 addresses or CIDR ranges, and key responses return it in CIDR notation. Requests from any other source IP get 403 `This API key is restricted to configured IP addresses, and this request's source IP is not allowed`, and an empty list allows every IP.
