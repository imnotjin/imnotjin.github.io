---
title: Analytic Window Functions
tags:
  - school
  - sql
  - data-warehousing
date: 2026-12-18
---

Analytic (window) functions compute an aggregate-like value over a set of rows but **return a value for every row**. GROUP BY collapses rows; window functions keep them.

```sql
function(args) OVER ( [PARTITION BY ...] [ORDER BY ...] [window frame] )
```
| Clause | Role |
|---|---|
| `PARTITION BY` | Splits rows into **static** groups (like GROUP BY, without collapsing) |
| `ORDER BY` | Ordering within each partition |
| Window frame (`ROWS BETWEEN ...`) | A **dynamic** subset that moves with each row |

They can appear in `SELECT` or `ORDER BY`, **not in WHERE**. To filter on one, wrap it in a subquery.

## Ranking
| Function | Ties | Sequence after a tie |
|---|---|---|
| `ROW_NUMBER()` | Different numbers | 1, 2, 3, 4 |
| `RANK()` | Same rank | 1, 1, **3**, 4 (gaps) |
| `DENSE_RANK()` | Same rank | 1, 1, **2**, 3 (no gaps) |

```sql
SELECT month, amount,
       ROW_NUMBER() OVER (ORDER BY amount DESC) rn,
       RANK()       OVER (ORDER BY amount DESC) rnk,
       DENSE_RANK() OVER (ORDER BY amount DESC) drnk
FROM all_sales WHERE emp_id = 21 AND prd_type_id = 1;
```
> **NULL trap:** with `ORDER BY amount DESC`, a NULL ranks **first**. Use `ORDER BY amount DESC NULLS LAST`.

### Top-N with ties
```sql
SELECT * FROM (
  SELECT month, amount, RANK() OVER (ORDER BY amount DESC) rnk FROM all_sales
) WHERE rnk <= 5;     -- can return more than 5 rows if there are ties
```

### Rank distribution
| Function | Formula | Range |
|---|---|---|
| `PERCENT_RANK()` | (rank − 1) / (rows − 1) | 0 to 1, first row = 0 |
| `CUME_DIST()` | (rows ≤ current) / rows | (0, 1], last row = 1 |

### NTILE(n)
Splits the ordered rows into n roughly equal buckets and labels each row 1..n. `NTILE(4)` gives quartiles.

## PARTITION BY
Restarts the calculation in each partition.
```sql
-- rank product types within each month
RANK() OVER (PARTITION BY month ORDER BY SUM(amount) DESC)
```
Analytic functions run **after** GROUP BY, so you can window over aggregates.

## Reporting functions
A regular aggregate with `OVER`: every row in the group gets the group's value.
```sql
COUNT(*)    OVER (PARTITION BY division_id)            -- headcount on every row
MAX(amount) OVER (PARTITION BY emp_id) - amount        -- gap from each employee's best
SUM(x)      OVER ()                                    -- grand total on every row
RATIO_TO_REPORT(x) OVER ()                             -- x / SUM(x): share of total
```

### Running totals
Adding ORDER BY to an aggregate turns it into a cumulative one:
```sql
SUM(month_amnt) OVER (ORDER BY month)   -- running total
```

## Windowing (frames)
```sql
ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING
ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
```
| Function | Returns |
|---|---|
| `FIRST_VALUE(x)` | First value in the frame |
| `LAST_VALUE(x)` | Last value in the frame |
| `NTH_VALUE(x, n)` | The nth value in the frame |

> Gotcha: with ORDER BY and **no explicit frame**, the default frame ends at the current row, so `LAST_VALUE` just returns the current row. Specify `UNBOUNDED FOLLOWING`.

### Centered moving average
```sql
AVG(month_amnt) OVER (ORDER BY month ROWS BETWEEN 1 PRECEDING AND 1 FOLLOWING) cma3,
AVG(month_amnt) OVER (ORDER BY month ROWS BETWEEN 2 PRECEDING AND 2 FOLLOWING) cma5
```
At the edges the frame shrinks, so month 1's CMA(3) averages only months 1 and 2.

## LAG and LEAD
```sql
LAG(expr  [, offset [, default]]) OVER (ORDER BY ...)   -- value from n rows before
LEAD(expr [, offset [, default]]) OVER (ORDER BY ...)   -- value from n rows after
```
Good for period-over-period change:
```sql
SELECT month, sa,
       (sa - LAG(sa) OVER (ORDER BY month)) / LAG(sa) OVER (ORDER BY month) * 100 pct_change
FROM (SELECT month, SUM(amount) sa FROM all_sales GROUP BY month);
```

## Summary
| Family | Functions |
|---|---|
| Ranking | ROW_NUMBER, RANK, DENSE_RANK |
| Rank distribution | PERCENT_RANK, CUME_DIST |
| Buckets | NTILE |
| Reporting | SUM, AVG, MIN, MAX, COUNT ... OVER, RATIO_TO_REPORT |
| Windowing | FIRST_VALUE, LAST_VALUE, NTH_VALUE, moving aggregates |
| Offset | LAG, LEAD |

These are standard SQL and work almost identically in PostgreSQL, SQL Server, MySQL 8+, and pandas-style tools (`groupby().rank()`, `rolling()`, `shift()`).

Related: [[SQL Aggregation and GROUP BY]], [[SQL Subqueries]]
