---
title: Earned credits are spent on API usage after DIEM
date: 2026-10-01
type: changed
areas: [billing]
---

Earned credits are now spent on API usage after DIEM and before bundled credits and USD.

`GET /billing/balance` adds `balances.earnedCredits` and `balances.bundledCredits`, and `consumptionCurrency` names the first currency in that order with a positive balance (`DIEM`, `EARNED_CREDITS`, `BUNDLED_CREDITS` or `USD`). `canConsume` is true when the combined spendable balance is at least $0.10. `GET /billing/usage-history` accepts and returns the `EARNED_CREDITS` currency.
