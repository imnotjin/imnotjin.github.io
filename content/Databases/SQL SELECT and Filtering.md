---
title: SQL SELECT and Filtering
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

## Full SELECT syntax
```sql
SELECT [DISTINCT] *, column [alias], ...
FROM table [alias], ...
[WHERE row_condition]
[GROUP BY group_expr]
[HAVING group_condition]
[ORDER BY column | alias | position | expression [ASC|DESC] [NULLS FIRST|LAST]];
```
For GROUP BY and HAVING, see [[SQL Aggregation and GROUP BY]].

## Column aliases
```sql
SELECT contact AS "Publ. Contact", (retail - cost) profit
FROM ...
```
Use double quotes if the alias has spaces or special characters, or if you want to keep its case.

## WHERE conditions
A simple condition is `column  operator  literal | expression | column`. Combine them with `AND`, `OR`, `NOT`.

### Comparison operators
`=  >  <  >=  <=` and not-equal written as `<>`, `!=`, or `^=`

Strings compare alphabetically: `title > 'HOW TO'`.

### Special operators
| Operator | Meaning | Example |
|---|---|---|
| `\|\|` | Concatenate | `customer# \|\| ': ' \|\| lastname` |
| `[NOT] IN (list)` | Equals any value in the list (same as `= ANY`) | `pubid IN (1,2,5)` |
| `[NOT] BETWEEN x AND y` | Inclusive range; works on numbers, strings, dates | `title BETWEEN 'B' AND 'D'` |
| `[NOT] LIKE` | Pattern match. `%` = 0+ chars, `_` = exactly 1 char | `lastname LIKE 'N____N'` |
| `IS [NOT] NULL` | Null test. **Never** write `= NULL` | `shipdate IS NULL` |
| `op ANY (list)` | True if the comparison holds for **at least one** value | `customer# < ANY (1003,1004,1005)` |
| `op ALL (list)` | True if it holds for **every** value | `state <> ALL ('CA','FL')` |

`ANY`/`ALL` cheat sheet with the list (2, 11, 25):
```
20 < ANY  -> TRUE     20 < ALL  -> FALSE
20 > ANY  -> TRUE     20 > ALL  -> FALSE
20 = ANY  -> FALSE    20 = ALL  -> FALSE
20 != ANY -> TRUE     20 != ALL -> TRUE
```
- `< ANY` means "less than the **max**"
- `< ALL` means "less than the **min**"

> Gotcha: `title BETWEEN 'B' AND 'D'` leaves out "DATABASE IMPLEMENTATION", because `'DATABASE...'` sorts after the one-letter string `'D'`. Write `title >= 'B' AND title < 'E'` when you mean "starts with B through D".

## Operator precedence
1. Parentheses
2. Arithmetic
3. Concatenation `||`
4. Comparisons
5. `IS [NOT] NULL`, `[NOT] LIKE`, `[NOT] IN`
6. `[NOT] BETWEEN`
7. `NOT`
8. `AND`
9. `OR`

**AND binds tighter than OR**, so add parentheses:
```sql
WHERE cost > 15 AND pubid = 4 OR category = 'FAMILY LIFE'
-- means (cost > 15 AND pubid = 4) OR category = 'FAMILY LIFE'

WHERE cost > 15 AND (pubid = 4 OR category = 'FAMILY LIFE')
```

## DISTINCT
```sql
SELECT DISTINCT category FROM books;
```

## Computing without a table: DUAL
Oracle requires a FROM clause. `DUAL` is a one-row, one-column dummy table.
```sql
SELECT SYSDATE + 30 "Next Month" FROM dual;
SELECT 7*24 FROM dual;
```
> PostgreSQL, SQL Server, and MySQL let you skip FROM: `SELECT 7*24;`

## ORDER BY
- Default `ASC`; `DESC` for descending
- Multiple sort keys, in order of importance
- Accepts a column name, alias, **position number**, or expression
- `NULLS FIRST` / `NULLS LAST` control where nulls land. In Oracle, nulls sort **last in ASC** by default (they're treated as the largest value).

```sql
SELECT lastname, firstname, city, state
FROM customers
WHERE state IN ('FL','CA')
ORDER BY state DESC, city;     -- same as ORDER BY 4 DESC, 3
```

Related: [[SQL Joins]], [[NULL and Three-Valued Logic]], [[Relational Algebra]]
