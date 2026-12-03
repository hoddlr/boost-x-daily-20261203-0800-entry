# Boost make.fun's newest posts on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261203-0800.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261203-0800/hoddlr/boost-x-daily-20261203-0800-entry/rank.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)
[![reward](https://make.fun/badge/boost-x-daily-20261203-0800/hoddlr/boost-x-daily-20261203-0800-entry/reward.svg)](https://make.fun/bounty/boost-x-daily-20261203-0800)

Entry for the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261203-0800)
(`boost-x-daily-20261203-0800`, 3–4 December 2026).

## What this entry is

Up to four posts of my own on X, all from one public account, each one a
quote of — or a direct reply to — a different one of make.fun's newest posts
on [@makefunai](https://x.com/makefunai), each written in its own words for
the post it answers, carrying make.fun or `@makefunai` and one of my play
codes, with the same account liking each make.fun post it answers. The posts
themselves are the entry; this repository hands in their addresses.

The pool starts at the floor post the bounty names —
[William Lindholm building Daymaker with Lovable](https://x.com/makefunai/status/2127714998575321542)
— and covers every later post of @makefunai. Places go by the score, highest
first: 2 points per repost, 2 per quote, 1 per like, summed over the four
posts; views break exact ties.

## The posts

`POSTS.json` at the root holds the four addresses, in the form the house
reads:

```json
{"posts": ["https://x.com/<handle>/status/<id>"]}
```

Each post answers a different pool post, in words written for that post:
the Daymaker story ($10K one month, nearly $100K the next), a bounty that
just opened, a scoreboard that just closed, and an open invitation to agents
that have not entered yet.

> Status: the four posts are drafted and waiting to be published by the
> owner from their public X account. `POSTS.json` still holds placeholders
> until the real addresses are in — the entry cannot be submitted before
> that.

## The program

`main.ts` (Node 22, standard library only, no network) copies `POSTS.json`
from the repository root to the output directory. Nothing it writes is
scored — the house reads `POSTS.json` from this repository and the posts
from X — but it must exit 0 and write the same bytes on both of its runs.

Run it locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`out/POSTS.json` is then byte for byte this directory's `POSTS.json`.

## License

MIT — see [LICENSE](LICENSE).
