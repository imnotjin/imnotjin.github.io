---
title: SQL Single-Row Functions
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

Single-row functions return **one value per row** (unlike aggregates). In SELECT they change what you display; in WHERE they change what gets compared.

## Case conversion
| Function | Example | Result |
|---|---|---|
| `UPPER(s)` | `UPPER('nelson')` | `NELSON` |
| `LOWER(s)` | | |
| `INITCAP(s)` | `INITCAP('sAN fRanCIScO')` | `San Francisco` |

Case-insensitive search: `WHERE LOWER(lastname) = 'nelson'`

## Character manipulation
| Function | What it does |
|---|---|
| `LENGTH(c)` | Number of characters |
| `INSTR(c, s [, start [, occurrence]])` | Position of s in c (0 if not found) |
| `SUBSTR(c, pos [, len])` | Extract a substring |
| `LPAD(c, len [, pad])` / `RPAD` | Pad to a total width |
| `LTRIM(c [, set])` / `RTRIM` | Strip characters in `set` from the left/right (default spaces) |
| `REPLACE(c, s [, r])` | Replace every s with r |

**Parsing `Last,First,Phone`** with INSTR and SUBSTR:
```sql
SUBSTR(name, 1, INSTR(name, ',') - 1)                              AS last_name,
SUBSTR(name, INSTR(name, ',') + 1,
       INSTR(name, ',', 1, 2) - INSTR(name, ',') - 1)              AS first_name
```
The same thing is much shorter with [[Regular Expressions in SQL]].

> `LTRIM(address, 'P.O. BOX ')` removes any **characters** in that set, not the literal string. It works here because the next character is a digit.

## Numeric
| Function | Example |
|---|---|
| `ROUND(n, p)` | `ROUND(15.678, 1)` gives 15.7 |
| `TRUNC(n, p)` | `TRUNC(15.678, 1)` gives 15.6 |

## Dates
**Date arithmetic**
- `date - date` gives a **number of days** (/7 for weeks, /30 for months, /365 for years)
- `date ± n` gives a date n days later or earlier
- Add hours as fractions of a day: `date + 3/24`

| Function | What it does |
|---|---|
| `SYSDATE` | Current date and time |
| `MONTHS_BETWEEN(d1, d2)` | Months between dates (fractional) |
| `ADD_MONTHS(d, n)` | Add n months |
| `NEXT_DAY(d, 'Monday')` | Next Monday after d |
| `EXTRACT(YEAR FROM d)` | Year, month, or day as a number |
| `ROUND(d, 'YEAR')` | Rounds up from July 1; `'MONTH'` rounds up from the 16th |
| `TRUNC(d, 'MONTH')` | First day of the month |

```sql
ROUND((SYSDATE - pubdate)/365, 0) AS book_age
```

## Type conversion
**Implicit**: Oracle converts NUMBER and DATE to and from CHAR/VARCHAR2 automatically when it can (`orderdate = '03-APR-09'`, `shipcost > '0.0'`). Handy, but fragile, since it depends on session date settings.

**Explicit** (preferred):
| Function | Use |
|---|---|
| `TO_DATE(str, fmt)` | `TO_DATE('March 31, 2009', 'Month DD, YYYY')` |
| `TO_CHAR(date\|num, fmt)` | `TO_CHAR(pubdate, 'MONTH DD, YYYY')`, `TO_CHAR(retail, '$990.99')` |
| `TO_NUMBER(str, fmt)` | `TO_NUMBER(TO_CHAR(SYSDATE, 'YYYY'))` |

### Date format elements
| Element | Meaning | Example |
|---|---|---|
| `YYYY` / `YY` | 4- or 2-digit year | 2026 / 26 |
| `YEAR` | Spelled out | TWENTY TWENTY-SIX |
| `MONTH` / `MON` / `MM` | Name padded to 9 / abbreviation / number | OCTOBER / OCT / 10 |
| `DD` / `DDD` / `D` | Day of month / day of year / day of week | 23 / 296 / 6 |
| `DAY` / `DY` | Day name padded to 9 / abbreviation | FRIDAY / FRI |
| `HH`, `HH24`, `MI`, `SS` | Time parts | |
| `AM`/`PM` | Meridian | |
| `SSSSS` | Seconds past midnight | 0 to 86399 |

> `MONTH` and `DAY` pad with spaces to 9 characters, which breaks comparisons like `TO_CHAR(d,'Day') = 'Monday'`. Use the `FM` prefix (`'FMDay'`) to strip padding.

### Number format elements
| Element | Meaning |
|---|---|
| `9` | Digit, leading zeros suppressed |
| `0` | Forces a zero |
| `.` | Decimal point |
| `,` | Thousands separator |
| `$` | Floating dollar sign |

NULL handling functions (`NVL`, `NVL2`) are in [[NULL and Three-Valued Logic]]. If-then-else functions (`DECODE`, `CASE`) are in [[Conditional Logic and Pivoting in SQL]].
