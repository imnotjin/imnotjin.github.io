---
title: Conditional Logic and Pivoting in SQL
tags:
  - school
  - sql
  - data-warehousing
date: 2026-12-18
---

## DECODE (Oracle only)
Compares one value against a list of search values.
```sql
DECODE(c, v1, r1, v2, r2, ..., [default])
```
Returns r1 if c = v1, r2 if c = v2, and so on; otherwise the default, or NULL if there isn't one. Max 255 components.
```sql
DECODE(state, 'CA', 0.09, 'FL', 0.07, 0) AS tax_rate
```

## CASE (standard SQL)
**Simple CASE**: equality matching, same as DECODE.
```sql
CASE state WHEN 'CA' THEN 0.09
           WHEN 'FL' THEN 0.07
           ELSE 0 END
```
**Searched CASE**: any condition. More flexible.
```sql
CASE WHEN retail < 30 THEN 'Cheap'
     ELSE 'Expensive' END
```
> Prefer CASE: it's portable and handles ranges. DECODE only does equality.

## Pivoting
Pivoting **rotates rows into columns**: more columns, fewer rows. It's how you build a cross-tab.

From this:
```
CATEGORY   PUBID  COUNT
COMPUTER   2      1
COMPUTER   3      3
...
```
To this:
```
CATEGORY   Pub1  Pub2  Pub3  Pub4  Pub5
COMPUTER   0     1     3     0     0
```

### Manual pivot: aggregate + conditional
```sql
SELECT category,
       COUNT(DECODE(pubid, 1, 1)) "Pub1",
       COUNT(DECODE(pubid, 2, 1)) "Pub2",
       COUNT(DECODE(pubid, 3, 1)) "Pub3",
       COUNT(isbn)                "Total"
FROM books
GROUP BY GROUPING SETS (category, ())   -- adds a totals row
ORDER BY category;
```
How it works: `DECODE(pubid, 1, 1)` is 1 for publisher 1 and NULL otherwise, and COUNT skips nulls. The portable version is `SUM(CASE WHEN pubid = 1 THEN 1 ELSE 0 END)`.

### PIVOT clause (Oracle 11g+)
```sql
SELECT *
FROM (SELECT pubid, category FROM books)
PIVOT (COUNT(pubid) FOR pubid IN (1 AS "Pub1", 2 AS "Pub2", 3 AS "Pub3",
                                  4 AS "Pub4", 5 AS "Pub5"));
```
How PIVOT runs:
1. **Implicit GROUP BY** on every input column **not** mentioned in the PIVOT clause (here, `category`). Feed it a subquery with only the columns you need, or extra columns will split your groups.
2. **New columns**: one per value in the `IN` list
3. **Aggregate** into the matching cell

> SQL Server also has PIVOT; PostgreSQL uses `crosstab()` or the CASE approach.

Related: [[ROLLUP CUBE and GROUPING SETS]], [[SQL Single-Row Functions]]
