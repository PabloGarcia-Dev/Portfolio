---
# ── Required ──────────────────────────────────────────
title: Project Name
summary: One sentence a client would care about (shows on the card)
role: What you personally did, e.g. Design and development
type: client            # client | hackathon | personal | university | club
stack: ["Tool 1", "Tool 2", "Tool 3"]   # first 4 show on the card; names must match the skill filters
cover: ./cover.png      # 16:10 works best, at least 1400px wide
order: 9                # sort position on both grids

# ── Optional ──────────────────────────────────────────
status: in-progress     # leave out when finished (defaults to completed)
featured: false         # true = shows on the homepage
coverCaption: What the cover image shows
team:
  - name: Teammate Name
    url: https://www.linkedin.com/in/profile
  - Teammate no link

liveUrl: https://example.com            # "Visit live site" button
repoUrl: https://github.com/user/repo   # "View code" button
prototypeUrl: https://figma.com/proto/...  # "Try the prototype" button

gallery:
  - src: ./screenshot.png               # image next to this file
    caption: What this image shows
  - video: /videos/project/demo.mp4     # self-hosted video, file goes in public/
    poster: ./demo-poster.jpg
    caption: What the video shows
  - embed: https://www.youtube-nocookie.com/embed/VIDEO_ID  # YouTube or Vimeo
    caption: Demo video
---

## The problem
What the client or user needed, and why. 2–3 sentences.

## What I built
- Feature, described by what it lets people do
- Feature
- Feature

## Challenges
**Short headline.** The problem, what you did, and how it turned out.

**Another headline.** Same format.

## Result
What changed, with numbers if you have them.

> "A quote from the client or a user."
>
> — Name, their role