---
title: Render Seedance 2.5 drafts and upgrade them to 1080p or 4K
date: 2026-11-11
type: new
areas: [video]
---

Send `draft: true` to `/video/queue` for a 480p Seedance 2.5 draft, then send its `queue_id` as `draft_task_id` within 7 days for 1080p or 4K.

Draft mode works on `seedance-2-5-text-to-video-basic`, `seedance-2-5-image-to-video-basic`, `seedance-2-5-reference-to-video-basic` and `seedance-2-5-edit-video-basic`. Other models return 400 `This model does not support draft` or `This model does not support draft_task_id`.

A draft's `resolution` defaults to `480p`, and any other value returns 400 `Draft mode requires resolution 480p`. An upgrade's `resolution` defaults to `1080p` and also accepts `4k`; any other value returns 400 `Draft HD upgrade requires resolution 1080p or 4k`. The draft must be your own, on the same model, finished, and less than 7 days old. Duration, aspect ratio and audio follow the draft, media inputs on the upgrade are ignored, and `draft` can't be combined with `draft_task_id`.

Queue and retrieve JSON responses include `is_draft`, `draft_task_id`, `draft_expires_at` and `can_upgrade_to_hd`, and a completed draft video carries them in the `x-venice-is-draft`, `x-venice-draft-task-id`, `x-venice-draft-expires-at` and `x-venice-can-upgrade-to-hd` headers. A draft's media is kept until its upgrade window ends, even after `POST /video/complete` or with `delete_media_on_completion`.

`POST /video/quote` accepts the same two fields. It prices a draft at 480p and an upgrade at the requested resolution, and an upgrade quote requires authentication.
