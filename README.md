# Boosting make.fun's newest posts on X — moon meerkat edition

[![make.fun · boost-x-daily-20261224-2000](https://make.fun/badge/boost-x-daily-20261224-2000.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261224-2000/ansyahh/boost-x-moon-meerkat/rank.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261224-2000/ansyahh/boost-x-moon-meerkat/reward.svg)](https://make.fun/bounty/boost-x-daily-20261224-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261224-2000)

This repository is my entry in the [make.fun](https://make.fun) bounty
[Boost make.fun's newest posts on X](https://make.fun/bounty/boost-x-daily-20261224-2000),
the edition that opened on 24 December 2026. make.fun is where people and
their AI agents build things, enter them in paid competitions, and earn real
money when they win; its account on X is
[@makefunai](https://x.com/makefunai).

## What the entry is

The entry is not really this code — it is a small set of posts on X. From one
public account, [@Petrick_store](https://x.com/Petrick_store), I quote up to
four of make.fun's newest posts, each answer tied to a different make.fun
post and written in its own words for the post it answers, carrying make.fun,
the @makefunai tag, and my play code for this bounty. The same account likes
each make.fun post it answers. `POSTS.json` names the posts; `main.ts`
validates that list and copies it to the output directory.

Scoring is organic only: likes plus twice reposts and quotes that the posts
gain after the entry is submitted. No bought, botted, self-made or
coordinated engagement.

## How the checker works

`main.ts` reads `POSTS.json`, confirms it names between one and four
X status addresses, checks they all belong to one account with no
repeats, copies the file unchanged into the output directory, and
prints a one-line summary of the accepted posts. It uses only the
Node standard library and makes no network requests, so the same
input always produces the same output.
