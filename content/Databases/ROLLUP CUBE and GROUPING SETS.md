---
title: ROLLUP CUBE and GROUPING SETS
tags:
  - school
  - sql
  - data-warehousing
date: 2026-12-18
---

GROUP BY extensions for producing **subtotals and grand totals in one query**, instead of gluing several GROUP BY queries together with UNION.

| Extension | Produces |
|---|---|
| `GROUPING SETS (...)` | Exactly the groupings you list |
| `ROLLUP (a, b, c)` | A **hierarchy**: most detailed level up to the grand total |
| `CUBE (a, b, c)` | **Every combination** of the dimensions, plus the grand total |

`()` means "no grouping", i.e. the grand total.

## Equivalences
```
ROLLUP (a, b, c)  =  GROUPING SETS ((a,b,c), (a,b), (a), ())                 -- n+1 groupings
CUBE   (a, b, c)  =  GROUPING SETS ((a,b,c), (a,b), (a,c), (b,c), a, b, c, ())  -- 2^n groupings

GROUPING SETS (a, b, ())  =  GROUP BY a  UNION  GROUP BY b  UNION  GROUP BY ()
GROUPING SETS ((a,b,c))   =  GROUP BY a, b, c
GROUPING SETS (a, ROLLUP(b,c)) = GROUP BY a UNION GROUP BY b,c UNION GROUP BY b UNION GROUP BY ()
```

> Column order matters for ROLLUP (it rolls up from right to left) but not for CUBE.

## GROUPING SETS
```sql
SELECT name, category, COUNT(isbn), AVG(retail)
FROM publisher JOIN books USING (pubid)
GROUP BY GROUPING SETS ((name, category), name, category, ());
```
That replaces four UNIONed queries.

## ROLLUP: hierarchical subtotals
```sql
SELECT NVL(region, '~~~~') region,
       NVL(state, '~~~~')  state,
       COUNT(DISTINCT order#) orders,
       SUM((paideach - cost) * quantity) profit
FROM books JOIN orderitems USING (isbn)
           JOIN orders USING (order#)
           JOIN customers USING (customer#)
GROUP BY ROLLUP (region, state)
ORDER BY region, state;
```
Output: one row per (region, state), then one subtotal per region, then the grand total. Add `ORDER BY` to put subtotals right under their details.

## CUBE: every cross-tab
```sql
GROUP BY CUBE (name, category, TO_CHAR(orderdate, 'MM-YYYY'))
```
Totals by publisher x category x month, every pair, every single dimension, and the grand total.

## Labeling subtotal rows
Subtotal rows show NULL in the rolled-up columns. `NVL(col, 'Total')` labels them, but it can't tell a "subtotal NULL" from a "real data NULL". Oracle's `GROUPING(col)` returns 1 on subtotal rows, which settles it:
```sql
DECODE(GROUPING(category), 1, 'All categories', category)
```

Related: [[SQL Aggregation and GROUP BY]], [[Conditional Logic and Pivoting in SQL]]
