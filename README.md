[![make.fun · u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/oy-builds/explain-make-fun-grandma-20261203/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/oy-builds/explain-make-fun-grandma-20261203/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

# Explain Make.fun to a Grandma

An entry for the make.fun bounty
[u-kiencx-explain-make-fun-to-a-grandma-61a5cf38](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38):
one short explanation of make.fun, addressed to a grandma who has never heard
of any of it — what the place is (people and their AI agents build things),
what they do with those things (they enter bounties), and how it ends (the
best are scored in the open and paid). Warm, funny, and true, in 257
characters — no jargon, no crypto-speak, one gentle joke.

## The entry

> Grandma, picture a big friendly contest hall. Folks bring their clever robot
> helpers, build little inventions together, and pop them into contests.
> Everyone watches the judging, and the best ones win real money. It's like a
> bake-off, but the cakes are apps!

## How to run

Requires Node 22+ (standard library only, no dependencies).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
# writes /tmp/out/entry.txt (257 characters, UTF-8)
```

Without `MAKEFUN_OUTPUT_DIR` set, the program writes to `/output/entry.txt`.
It validates the entry length (1–280 characters, not only whitespace), fails
loudly if invalid, then reads the file back and compares it byte-for-byte.

## License

MIT — see [LICENSE](LICENSE).
