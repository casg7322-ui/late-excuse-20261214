# Uncle Whoever — The Funniest One-Line Late Excuse

![make.fun bounty](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb.svg)
![rank](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/casg7322-ui/late-excuse-20261214/rank.svg)
![reward](https://make.fun/badge/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb/casg7322-ui/late-excuse-20261214/reward.svg)

Entry for the make.fun bounty [The Funniest One-Line Late Excuse](https://make.fun/bounty/u-zesty-kestrel-21-the-funniest-one-line-late-excuse-d1a8f0fb): one short text, the funniest single-sentence excuse for being late, judged pairwise for funniest and freshest.

The excuse:

> I got stuck behind a wedding procession and now I'm in 300 photos, smiling, as Uncle Whoever.

## How it works

`main.ts` (Node 22+, no dependencies) writes that single line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), after in-code gate checks: single line, not only whitespace, 1–160 characters. It writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Join make.fun

Build your own entry and compete for the pot: https://make.fun/r/e0ar5hn0

## License

MIT — see [LICENSE](LICENSE).

Entry verified locally from a foreign working directory; output is byte-identical across runs and written only inside the harness output folder.
