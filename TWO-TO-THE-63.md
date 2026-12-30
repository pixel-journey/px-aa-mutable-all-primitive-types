# 2^63 fits uint64 and does not fit int64

Signed `int64` stops at `2^63 - 1`. Unsigned `uint64` includes `2^63` and stops at `2^64 - 1`.

| Value | `int64` | `uint64` |
| --- | --- | --- |
| `9223372036854775807` | kept | kept |
| `9223372036854775808` | refused | kept |
| `18446744073709551615` | refused | kept |
| `18446744073709551616` | refused | refused |
| `-9223372036854775808` | kept | refused |
| `-9223372036854775809` | refused | refused |

`9223372036854775808` is `2^63`. It is a legal unsigned value and an illegal signed value.

This file does not write an AtomicAssets attribute.
