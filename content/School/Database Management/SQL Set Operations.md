---
title: SQL Set Operations
tags:
  - school
  - sql
date: 2026-12-18
---

Combine the **results of two SELECTs**, stacking rows vertically (joins combine columns horizontally).

| Operator | Returns | Dedupes |
|---|---|---|
| `UNION` | Rows from either query | yes |
| `UNION ALL` | Rows from either query | **no** (faster) |
| `INTERSECT` | Rows in both | yes |
| `MINUS` | Rows in the first but not the second | yes |

> `MINUS` is Oracle. Standard SQL, PostgreSQL, and SQL Server call it `EXCEPT` (Oracle 21c+ accepts both).

## Union compatibility
The two queries need:
- the **same number of columns**
- **compatible data types**, position by position

Column **names don't have to match**. That means the DBMS will happily union nonsense, e.g. publisher names with book titles, as long as the types line up. Compatibility is a type check, not a meaning check.

## Rules
- All set operators have **equal precedence** and run left to right, top to bottom. Use parentheses to change the order.
- `ORDER BY` appears **once, at the very end**
- `ORDER BY` uses column names, aliases, or positions from the **first** query
- Headers come from the first query
- To sort by an expression, give it an alias in the first query

## Examples
```sql
-- UNION: authors in either category
SELECT authorid, fname, lname FROM books JOIN bookauthor USING (isbn) JOIN author USING (authorid)
WHERE category = 'FAMILY LIFE'
UNION
SELECT authorid, fname, lname FROM books JOIN bookauthor USING (isbn) JOIN author USING (authorid)
WHERE category = 'CHILDREN';

-- INTERSECT: Florida residents with orders shipped to Florida
SELECT customer# FROM customers WHERE state = 'FL'
INTERSECT
SELECT customer# FROM orders WHERE shipstate = 'FL' AND shipdate IS NOT NULL;

-- MINUS: customers who never ordered
SELECT customer#, lastname FROM customers
MINUS
SELECT customer#, lastname FROM orders JOIN customers USING (customer#);
```

## Common trick: adding a grand-total row
```sql
SELECT category, COUNT(isbn) FROM books GROUP BY category
UNION
SELECT ' Total:', COUNT(isbn) FROM books;
```
[[ROLLUP CUBE and GROUPING SETS]] does this more cleanly.

Related: [[Relational Algebra]], [[SQL Joins]]
