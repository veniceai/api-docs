---
title: Topaz Video Upscale costs less for most clips, more for 8K
date: 2026-11-25
type: pricing
areas: [video, billing]
---

Topaz Video Upscale is priced by the source video's resolution and frame count instead of a flat per-second rate, and most upscales cost less.

Some cost more: 4x upscales of 1080p and 1440p videos, any upscale of a 4K video, and very short low-resolution clips.

Before, `topaz-video-upscale` cost $0.0125 per second when the output was up to 720 pixels tall, $0.025 per second up to 1080 and $0.10 per second above 1080, doubled at 48 fps or more, with the length rounded up to a whole second.

For 10-second 16:9 clips at 30 fps, a 480p source at 2x goes from $0.25 to $0.09, 720p at 2x from $1.00 to $0.25, 1080p at 2x from $1.00 to $0.42, and 720p at 4x or 1440p at 2x from $1.00 to $0.75. A 1080p source at 4x and a 4K source at 2x or 4x go from $1.00 to $1.65, and 1440p at 4x goes from $1.00 to $2.81.

The price now follows the number of frames. A 60 fps clip still costs about twice the 30 fps price (1080p at 2x goes from $2.00 to $0.83, and at 4x from $2.00 to $3.22), and a 24 fps clip, which used to cost the same as 30 fps, now costs less in proportion to its fewer frames. Every video now costs at least $0.09, so a 3-second 480p clip at 2x goes from $0.08 to $0.09 and a 5-second 360p clip at 2x from $0.06 to $0.09.

`POST /video/quote` returns the new price when the request includes `video_url`. Without it, the quote still uses the old rate of $0.10 per second.
