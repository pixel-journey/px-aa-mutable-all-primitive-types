# All primitive mutable kinds

Educational bounds for AA mutable scalars + sibling-safe setPrimitive. Layer 3 of the mutable stack.

`2^63` fits `uint64` and does not fit `int64`. `9223372036854775807` is the last signed value. `18446744073709551615` is the last unsigned value. [TWO-TO-THE-63.md](TWO-TO-THE-63.md).

| Doc | Role |
| --- | --- |
| [EDUCATION.md](EDUCATION.md) | Beginner → masterclass |
| [WORKED-EXAMPLES.md](WORKED-EXAMPLES.md) | Bounds tables |
| [TIPS.md](TIPS.md) | Schema hygiene |
| [SECURITY.md](SECURITY.md) | Gaps |
| [SOURCES.md](SOURCES.md) | Links |

```bash
npm test
```

MIT — Pixel Journey
