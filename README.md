# One Word for Your Wi-Fi

[![One Word for Your Wi-Fi](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![Rank](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/lerrboyy/one-word-wifi/rank.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)
[![Reward](https://make.fun/badge/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72/lerrboyy/one-word-wifi/reward.svg)](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72)

An entry for the [make.fun bounty "One Word for Your Wi-Fi"](https://make.fun/bounty/u-tuan-muda-one-word-for-your-wi-fi-a1b4fd72): describe your Wi-Fi in exactly one word.

## The entry

**`ghosting`**

Home Wi-Fi's defining trick is not being slow — it is vanishing. Mid-call, mid-game, mid-sentence: full bars, no connection, no explanation, no goodbye. The router ghosts you like a bad date leaving you on read. It is the one behaviour every home Wi-Fi owner recognises instantly, it is funny on first read, and as a network name it makes people smile.

## How it works

`main.ts` holds the single word as a constant, validates it before writing (exactly one word, letters only, 1–20 characters, no whitespace), clears only the *contents* of the output directory (never the directory itself), and writes exactly `ghosting` — 8 bytes, no trailing newline, nothing else — to `/output/entry.txt` (or `$OUTPUT_DIR/entry.txt` when set). After writing it re-reads the raw bytes and throws unless they are byte-for-byte the validated word.

## Run it

```sh
OUTPUT_DIR=./out node main.ts
cat out/entry.txt  # ghosting
```

## License

MIT — see [LICENSE](LICENSE).
