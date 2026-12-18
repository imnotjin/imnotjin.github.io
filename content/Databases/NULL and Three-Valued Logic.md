---
title: NULL and Three-Valued Logic
tags:
  - school
  - databases
  - sql
date: 2026-12-18
---

**NULL** means "unknown or not applicable". It is **not** zero and **not** a blank space. Example: an order's ship date is null until it ships.

> Design advice: avoid storing nulls when you can (see [[Extended ER Modeling]] for how subclasses remove them).

## Comparisons with NULL return UNKNOWN
```
15 > NULL       -> UNKNOWN
NULL = NULL     -> UNKNOWN
col <> NULL     -> UNKNOWN
```
A WHERE clause **only keeps rows where the condition is TRUE**, so UNKNOWN rows silently disappear.

```sql
SELECT isbn, title FROM books WHERE discount <> NULL;     -- no rows, and no error
SELECT isbn, title FROM books WHERE discount IS NOT NULL; -- correct
```

## Arithmetic with NULL returns NULL
```sql
SELECT title, retail - discount "Sales Price" FROM books;   -- null whenever discount is null
SELECT title, retail - NVL(discount, 0) FROM books;         -- fixed
```

## Three-valued logic truth tables
**AND**
| | T | F | U |
|---|---|---|---|
| **T** | T | F | U |
| **F** | F | F | F |
| **U** | U | F | U |

**OR**
| | T | F | U |
|---|---|---|---|
| **T** | T | T | T |
| **F** | T | F | U |
| **U** | T | U | U |

**NOT**: T becomes F, F becomes T, U stays U.

Shortcut: FALSE dominates AND, TRUE dominates OR, and everything else involving U stays U.

## NULL functions
| Function | Returns | Standard equivalent |
|---|---|---|
| `NVL(x, z)` | z if x is null, else x | `COALESCE(x, z)` |
| `NVL2(x, y, z)` | y if x is **not** null, z if it is | `CASE WHEN x IS NOT NULL THEN y ELSE z END` |
| `COALESCE(a, b, c, ...)` | First non-null argument | standard |

```sql
NVL2(discount, 'Yes', 'No') AS "Has discount?"
```

## NULL in other places
- **Aggregates ignore nulls**, except `COUNT(*)`. So `AVG(col)` averages non-null values only. See [[SQL Aggregation and GROUP BY]].
- **GROUP BY** puts all nulls into one group
- **ORDER BY**: Oracle sorts nulls last ascending; control with `NULLS FIRST/LAST`
- **Analytic RANK** treats null as the highest value when sorting DESC; use `NULLS LAST`. See [[Analytic Window Functions]].
- **Subqueries**: `WHERE col = (subquery returning NULL)` matches nothing. Wrap both sides in `NVL`. See [[SQL Subqueries]].
- `NOT IN (subquery)` returns no rows if the subquery contains a NULL. Use `NOT EXISTS` instead.
