---
title: Failed scrapes return 502 with the reason
date: 2026-10-24
type: changed
areas: [search, errors]
---

`POST /augment/scrape` now returns 502 with the failure reason when a URL cannot be scraped, instead of 500.
