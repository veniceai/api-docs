---
title: x402 wallets no longer spend staked DIEM
date: 2026-11-07
type: removed
areas: [x402, billing]
breaking: true
---

x402 wallet requests are paid only from the wallet's prepaid x402 credit, not from a linked account's staked DIEM.

An EVM wallet linked to an account can no longer spend that account's staked DIEM, and `GET /x402/balance/{walletAddress}` no longer returns `diemBalanceUsd`. Before, a request signed by such a wallet without a payment header was charged in DIEM while the linked account had DIEM left, and `canConsume` on the balance endpoint was `true` whenever that DIEM balance was positive. These requests now need x402 credit: below the minimum balance they get 402 with top-up instructions, and `canConsume` reflects the credit balance only. Requests made with an API key still spend DIEM first.
