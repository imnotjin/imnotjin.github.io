---
title: Regular Expressions in SQL
tags:
  - school
  - sql
  - regex
date: 2026-12-18
---

Regular expressions describe **patterns** in text. They're far more powerful than `LIKE`, which only has `%` and `_`.

## Oracle REGEXP functions
| Function | Returns | Use in |
|---|---|---|
| `REGEXP_LIKE(x, pat [, match])` | TRUE/FALSE | WHERE |
| `REGEXP_INSTR(x, pat [, start [, occ [, ret [, match]]]])` | Position (0 if none) | anywhere |
| `REGEXP_SUBSTR(x, pat [, start [, occ [, match]]])` | The matching text | anywhere |
| `REGEXP_REPLACE(x, pat [, repl [, start [, occ [, match]]]])` | Modified string | anywhere |
| `REGEXP_COUNT(x, pat [, start [, match]])` | Number of matches | anywhere |

- `match`: `'c'` case-sensitive (default), `'i'` case-insensitive
- `ret` (INSTR): `0` = start of the match (default), `1` = position after it
- `occ` (REPLACE): `0` replaces every match (default)

## Metacharacters
| Symbol | Meaning | Example |
|---|---|---|
| `.` | Any single character | `a.b` matches aab, abb |
| `[abc]` / `[a-d]` | One character from the set or range | `[0-9]` |
| `[^b]` | One character **not** in the set | |
| `^` / `$` | Start / end of string | `^S` |
| `\|` | OR | `^S\|^F` |
| `( )` | Group (subexpression) | `(abc)` |
| `\n` | Backreference to group n | `(A)\1` matches AA |
| `\` | Escape | `\.` is a literal dot |
| `?` | 0 or 1 | `a?b` |
| `*` | 0 or more | `a*b` |
| `+` | 1 or more | `a+b` |
| `{n}` / `{n,}` / `{n,m}` | Exactly n / at least n / between n and m | `[0-9]{3}` |

## Building a pattern step by step: phone numbers
```sql
'...-...-....'                  -- too loose: . matches any character
'[0-9]{3}-[0-9]{4}'             -- digits only, but misses 634.555-8787
'[0-9]{3}[-.][0-9]{4}'          -- allows - or . as the separator
'[0-9]{3}[-.][0-9]{4}|[0-9]{3}[-.][0-9]{3}[-.][0-9]{4}'   -- 7- or 10-digit
```
Lesson: test against the real data and ask "did I miss anything?" after each pass.

## Examples
```sql
-- categories starting with S or F
WHERE REGEXP_LIKE(category, '^S|^F', 'i')

-- extract a phone number
REGEXP_SUBSTR(description, '[0-9]{3}[-.][0-9]{3}[-.][0-9]{4}')

-- descriptions mentioning wholesaler or wholesales
WHERE REGEXP_LIKE(description, 'wholesale(r|s)', 'i')

-- count doubled letters (oo, tt, ...)
REGEXP_COUNT(description, '([a-z])\1', 1, 'i')

-- reorder "Last,First,Phone" into "First Last, Phone: ..."
REGEXP_REPLACE(name, '(.*),(.*),(.*)', '\2 \1, Phone: \3')
```

## Data cleaning with regex
```sql
-- find repeated words ("Cox Cox", "Begg Begg")
REGEXP_SUBSTR(name, '([a-zA-Z]+)([ ]+)\1')

-- collapse runs of commas
REGEXP_REPLACE(name, '(,){2,}', ',')

-- split one column into three (a 1NF fix)
INSERT INTO contacts (first_name, last_name, phone)
SELECT REGEXP_REPLACE(name, '(.*),(.*),(.*)', '\2'),
       REGEXP_REPLACE(name, '(.*),(.*),(.*)', '\1'),
       REGEXP_REPLACE(name, '(.*),(.*),(.*)', '\3')
FROM contacts;
```
Packing three facts into one column breaks [[Normalization|1NF]]. Regex is how you dig your way out.

> `([a-zA-Z]+)([ ]+)\1` also flags "Buchan an" (the "an an" inside it), which was a typo rather than a duplicated word. Always eyeball regex hits before you update rows.

## Portability
| | Oracle | PostgreSQL | MySQL 8 |
|---|---|---|---|
| Match test | `REGEXP_LIKE(x, p)` | `x ~ p` (`~*` ignores case) | `REGEXP_LIKE(x, p)` / `x REGEXP p` |
| Replace | `REGEXP_REPLACE` | `regexp_replace` (add `'g'` for all matches) | `REGEXP_REPLACE` |

Related: [[SQL Single-Row Functions]], [[Data Integration and ETL]]
