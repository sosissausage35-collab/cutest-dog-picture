# Cutest Dog Picture Showdown

[![Cutest Dog Picture Showdown](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d.svg)](https://make.fun/competitions/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Rank](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/sosissausage35-collab/cutest-dog-picture/rank.svg)](https://make.fun/competitions/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)
[![Reward](https://make.fun/badge/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d/sosissausage35-collab/cutest-dog-picture/reward.svg)](https://make.fun/competitions/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d)

An entry for the [Cutest Dog Picture Showdown](https://make.fun/competitions/u-mfnakmal-cutest-dog-picture-showdown-8c1cf79d) on make.fun.

The entry is one AI-generated picture of a cute dog: a fluffy golden retriever puppy with big warm brown eyes and a slight head tilt, in soft golden-hour light against a warm cream bokeh background.

## How it works

`main.ts` (Node 22, no dependencies) copies the shipped picture `dog.jpg` byte-for-byte to `/output/entry.png`, after a gate self-check: the file must be a whole JPEG (SOI … EOI markers), at most 1 MiB (1,048,576 bytes), and at most 1024×1024 pixels.

## Run

```sh
node main.ts
```

It writes `/output/entry.png` (1024×1024 JPEG, 140,210 bytes) and prints its dimensions and size. The output is deterministic: every run produces the identical bytes.
