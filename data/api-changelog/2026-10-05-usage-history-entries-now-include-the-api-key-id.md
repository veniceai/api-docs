---
title: See which API key each usage history entry was charged to
date: 2026-10-05
type: new
areas: [billing, api-keys]
---

Each `GET /billing/usage-history` entry now includes `apiKeyId`, the ID of the API key it was charged to.

`apiKeyId` is `null` for web app usage and for entries that are not usage, such as purchases and grants. CSV exports add a trailing `apiKeyId` column.
