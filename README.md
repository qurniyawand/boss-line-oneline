# One Line to Your Boss You'd Never Send

[![make.fun competition](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![make.fun rank](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/qurniyawand/boss-line-oneline/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)
[![make.fun reward](https://make.fun/badge/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70/qurniyawand/boss-line-oneline/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70)

An entry for the make.fun competition [One Line to Your Boss You'd Never Send](https://make.fun/bounty/u-jackxyz72-one-line-to-your-boss-you-d-never-send-9dba4e70).

The program writes this one line to `entry.txt`:

> Congrats on presenting my idea in the all-hands — next time at least change the font before putting your name on it.

## Run

Requires Node.js 22 or later.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/boss-line-out node main.ts
cat /tmp/boss-line-out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the program writes to `/output/entry.txt`, as the competition harness expects. The output is deterministic: the same single line on every run, with no trailing newline.

## License

MIT — see [LICENSE](LICENSE).
