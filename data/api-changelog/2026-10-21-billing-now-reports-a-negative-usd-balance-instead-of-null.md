---
title: Billing reports a negative USD balance instead of null
date: 2026-10-21
type: changed
areas: [billing]
---

`GET /billing/balance` returns a negative `balances.usd` instead of `null` when the account owes USD.

It is also negative while amounts reserved for running requests exceed the posted USD balance. The field is `null` only when the balance is zero.
