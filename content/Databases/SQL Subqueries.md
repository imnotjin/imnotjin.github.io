---
title: SQL Subqueries
tags:
  - school
  - sql
date: 2026-12-18
---

A subquery is a query nested inside another statement. It replaces "run query 1, write down the answer, plug it into query 2".

```sql
SELECT title, cost
FROM books
WHERE category = 'COMPUTER'
  AND cost > (SELECT cost FROM books WHERE title = 'DATABASE IMPLEMENTATION');
```

## Where they can go
- `WHERE` (most common), `HAVING`, `SELECT`, `FROM` (an **inline view**)
- Inside `CREATE TABLE ... AS`, `INSERT`, `UPDATE`, `DELETE`

## Types
| Type | Returns | Operators |
|---|---|---|
| **Single-row** | 1 row, 1 column | `= < > <= >= <>` |
| **Multiple-row** | many rows, 1 column | `IN`, `ANY`, `ALL` |
| **Multiple-column** | many columns | `(a, b) IN (subquery)` |
| **Correlated** | depends on the outer row | often `EXISTS` |

Using `=` with a subquery that returns several rows is an error. Use `IN`.

### Single-row
```sql
-- in WHERE
WHERE retail < (SELECT AVG(retail) FROM books)
-- in SELECT
SELECT title, retail - (SELECT AVG(retail) FROM books) AS diff FROM books;
-- in HAVING
HAVING AVG(retail - cost) > (SELECT AVG(retail - cost) FROM books WHERE category = 'LITERATURE')
-- in FROM
SELECT title, retail, x FROM books, (SELECT MEDIAN(retail) x FROM books) WHERE retail > x;
```

### Multiple-row
```sql
WHERE retail IN (SELECT MAX(retail) FROM books GROUP BY category)
WHERE retail < ANY (SELECT retail FROM books WHERE category = 'COOKING')   -- below the max
HAVING SUM(...) > ALL (SELECT SUM(...) ... WHERE state = 'FL' GROUP BY order#) -- above the max
```
> Bug in the first query: a book can match **another** category's max price. The multiple-column version fixes it.

### Multiple-column
```sql
-- most expensive book in each category, done correctly
WHERE (category, retail) IN (SELECT category, MAX(retail) FROM books GROUP BY category)

-- books priced above their own category's average
SELECT title, retail, category, cataverage
FROM books JOIN (SELECT category, AVG(retail) cataverage FROM books GROUP BY category)
           USING (category)
WHERE retail > cataverage;
```
Column order on the left of `IN` must match the subquery's column order.

### Correlated
- **Uncorrelated**: the inner query runs once and its result is handed to the outer query
- **Correlated**: the inner query references the outer row and runs **once per outer row**

```sql
-- books that have been ordered
SELECT title FROM books b
WHERE EXISTS (SELECT 1 FROM orderitems oi WHERE oi.isbn = b.isbn);
```
`EXISTS` is TRUE if the subquery returns any row. `NOT EXISTS` is the null-safe way to say "no matching rows".

## NULL traps
If the subquery returns NULL, `col = (subquery)` matches nothing. Compensate with NVL on both sides:
```sql
WHERE NVL(referred, 0) = (SELECT NVL(referred, 0) FROM customers WHERE customer# = 1005)
```
See [[NULL and Three-Valued Logic]].

## Top-N queries
**Wrong**: `ROWNUM` is assigned **before** ORDER BY.
```sql
SELECT title FROM books WHERE ROWNUM < 6 ORDER BY profit DESC;  -- first 5 stored rows, then sorted
```
**Right (classic Oracle)**: sort in an inline view, then filter on ROWNUM.
```sql
SELECT ROWNUM rank, title, profit
FROM (SELECT title, retail - cost profit FROM books ORDER BY profit DESC)
WHERE ROWNUM < 6;
```
**Right (12c+ / standard)**:
```sql
SELECT title, retail - cost profit FROM books
ORDER BY profit DESC
FETCH FIRST 5 ROWS ONLY;
```
Without ORDER BY, `FETCH FIRST` just takes whatever rows come first. For ties, use `RANK()` (see [[Analytic Window Functions]]).

## Generating "missing" rows
Reports often need every value in a range, even values with no data (e.g. Monday with 0 orders).
1. Work out how many values you need (N)
2. Generate integers 1..N, one per row
3. Map each integer to the domain (a date, a weekday)
4. **Outer join** the generated set to the real data
5. Aggregate

Ways to generate rows in Oracle:
```sql
SELECT 'Mon' FROM dual UNION SELECT 'Tue' FROM dual ...         -- UNION of literals
SELECT ROWNUM * 100 FROM books WHERE ROWNUM <= 5;               -- any big-enough table
SELECT ROWNUM FROM (SELECT 1 FROM dual GROUP BY CUBE(1,2,3));   -- CUBE gives 2^3 rows
SELECT ROWNUM FROM dual CONNECT BY ROWNUM <= 7;                 -- CONNECT BY
```
```sql
SELECT dw, COUNT(order#)
FROM orders RIGHT OUTER JOIN
     (SELECT TO_CHAR(SYSDATE + ROWNUM, 'Day') dw FROM dual CONNECT BY ROWNUM <= 7)
  ON TO_CHAR(orderdate, 'Day') = dw
GROUP BY dw;
```
> Elsewhere: PostgreSQL has `generate_series()`, and most databases support a recursive CTE.

Related: [[SQL Joins]], [[SQL Aggregation and GROUP BY]]
