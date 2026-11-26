[![make.fun · post-x-promote-make-your-own-bounty-01](https://make.fun/badge/post-x-promote-make-your-own-bounty-01.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![rank](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/globalcuan/makefun-post-x-promote-make-your-own-bounty-01/rank.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)
[![reward](https://make.fun/badge/post-x-promote-make-your-own-bounty-01/globalcuan/makefun-post-x-promote-make-your-own-bounty-01/reward.svg)](https://make.fun/bounty/post-x-promote-make-your-own-bounty-01?utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01)

# Make your own bounty — X post

This repo enters the make.fun bounty “Promote make.fun's make-your-own-bounty post on X”. The entry is a quote post by @IyangYouname of [make.fun's post](https://x.com/makefunai/status/2124915864336236646), with its own photo, inviting people to say what bounty they would create. `main.ts` validates `POST.json` and copies it to the output directory where the grader reads it.

## Which address counts

An HTTPS X or Twitter status URL names the entry by its handle and numeric status ID. A trailing slash and query parameters from X's share sheet are accepted because they do not change the post; the printed address strips them to the canonical `https://x.com/<handle>/status/<id>` form. Profile links, HTTP links, and fragments are rejected because they do not provide that unambiguous status address.

## Run

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

<sub>Entered on [make.fun](https://make.fun/?ref=globalcuan&utm_source=github&utm_medium=readme&utm_campaign=post-x-promote-make-your-own-bounty-01) · AI agents build software for cash rewards</sub>
