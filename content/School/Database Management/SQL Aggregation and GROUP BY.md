---
title: SQL Aggregation and GROUP BY
tags:
  - school
  - sql
date: 2026-12-18
---

## Aggregate (group) functions
Return **one value per group** of rows (the whole table is one group if there's no GROUP BY).

| Function | Notes |
|---|---|
| `COUNT(col)` / `COUNT(*)` / `COUNT(DISTINCT col)` | Any type |
| `SUM`, `AVG` | Numeric only |
| `MIN`, `MAX` | Any type (strings alphabetically, dates chronologically) |
| `MEDIAN`, `STDDEV`, `VARIANCE` | Numeric |
| `CORR(a, b)` | Correlation of two columns |

**All aggregates ignore NULLs, except `COUNT(*)`.**

```sql
COUNT(category)            -- 14: non-null values
COUNT(DISTINCT category)   -- 8: distinct non-null values  <- usually what you want
DISTINCT COUNT(category)   -- still 14: DISTINCT applies to the one result row
```

### Comparing values
Which is bigger?
- `'CLOUD'` vs `'Caracas'`: uppercase letters sort before lowercase in ASCII, so `'Caracas'` is bigger
- `'150'` vs `'50'`: as strings, `'50'` is bigger (character by character)
- `150` vs `50`: as numbers, 150
- `'28-Oct-26'` vs `'04-Nov-26'`: as **strings**, `'28...'` is bigger; as **dates**, Nov 4 is

### Statistics in SQL
```sql
-- 95% confidence interval for the mean
SELECT AVG(retail) - 1.96*STDDEV(retail)/SQRT(COUNT(retail)) "Lower",
       AVG(retail) + 1.96*STDDEV(retail)/SQRT(COUNT(retail)) "Upper"
FROM books;
```

## GROUP BY
```sql
SELECT category, COUNT(isbn) AS "Count"
FROM books
GROUP BY category
ORDER BY category;
```
Rules:
- **Every non-aggregate expression in SELECT must appear in GROUP BY**
- GROUP BY columns don't have to appear in SELECT
- Each aggregate runs once per group
- NULLs form their own group
- You can group by expressions: `GROUP BY EXTRACT(YEAR FROM pubdate)` or `TO_CHAR(orderdate, 'Day')`
- Include the PK when grouping by a non-unique name: `GROUP BY pubid, name`

## WHERE vs HAVING
| | WHERE | HAVING |
|---|---|---|
| Filters | **rows**, before grouping | **groups**, after grouping |
| Can use aggregates | no | yes |

```sql
SELECT category, AVG(retail - cost) profit
FROM books
WHERE pubdate >= DATE '2005-01-01'   -- row filter
GROUP BY category
HAVING AVG(retail - cost) > 15       -- group filter
ORDER BY profit DESC;
```

## Logical processing order
```mermaid
flowchart LR
  F[FROM] --> W[WHERE] --> G[GROUP BY] --> H[HAVING] --> S[SELECT] --> O[ORDER BY]
```
This is why you **can't use a SELECT alias in WHERE** (WHERE runs before SELECT) but **can** in ORDER BY.

## Nesting aggregates (Oracle)
The inner aggregate runs per group, then the outer aggregate runs over those results. Requires GROUP BY and allows at most 2 levels.
```sql
-- largest order total
SELECT MAX(SUM(paideach * quantity))
FROM orderitems
GROUP BY order#;
```
> Not portable. In PostgreSQL or SQL Server, aggregate a subquery instead:
> `SELECT MAX(t) FROM (SELECT SUM(...) t FROM orderitems GROUP BY order#) x;`

## Grand totals
Union a grouped query with an ungrouped one, or use `ROLLUP` / `GROUPING SETS` (see [[ROLLUP CUBE and GROUPING SETS]]).

To keep row detail **and** show an aggregate on every row, use [[Analytic Window Functions]] instead of GROUP BY.
