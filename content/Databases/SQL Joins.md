---
title: SQL Joins
tags:
  - school
  - sql
date: 2026-12-18
---

Joins combine rows from several tables. Conceptually, every join is a **filtered Cartesian product** (see [[Relational Algebra]]).

## Cartesian product (cross join)
Every row paired with every row. You **rarely want this**, but you get one when:
- you write `CROSS JOIN` on purpose,
- you forget the join condition, or
- the join condition is invalid (e.g. `WHERE isbn = isbn`)

Legitimate use: building a grid, like every book x every warehouse for an inventory sheet.
```sql
SELECT isbn, title, location, 'N= ' "Count"
FROM books CROSS JOIN warehouse;
```

## Equality joins (inner joins)
Match FK to PK. Four ways to write the same thing:
```sql
-- 1. Traditional WHERE join
SELECT title, name FROM books, publisher
WHERE books.pubid = publisher.pubid;

-- 2. NATURAL JOIN: joins on ALL same-named columns
SELECT title, pubid, name FROM books NATURAL JOIN publisher;

-- 3. JOIN ... USING: named common column(s)
SELECT title, pubid, name FROM books JOIN publisher USING (pubid);

-- 4. JOIN ... ON: needed when column names differ
SELECT title, pubid, name FROM books JOIN publisher ON id = pubid;
```

Notes:
- **Ambiguous columns must be qualified** (`books.pubid`), or you get `ORA-00918: column ambiguously defined`
- With `USING` and `NATURAL JOIN` you **don't** qualify the join column
- `NATURAL JOIN` is fragile: add a same-named column later and the join silently changes
- Mix join conditions and filters freely: `WHERE b.pubid = p.pubid AND p.pubid = 4`

### Several tables and table aliases
```sql
SELECT DISTINCT lastname, firstname, title
FROM customers c
  JOIN orders o      ON c.customer# = o.customer#
  JOIN orderitems oi ON o.order# = oi.order#
  JOIN books b       ON oi.isbn = b.isbn
ORDER BY lastname, firstname;
```
Joining n tables takes n − 1 join conditions.

## Non-equality joins
The join condition uses a range or comparison instead of `=`.
```sql
SELECT title, gift
FROM books JOIN promotion
  ON retail BETWEEN minretail AND maxretail;
```

## Outer joins
Keep the **unmatched** rows too, padded with NULLs.
| Type | Keeps unmatched rows from |
|---|---|
| `LEFT [OUTER] JOIN` | the left table |
| `RIGHT [OUTER] JOIN` | the right table |
| `FULL [OUTER] JOIN` | both |

```sql
-- every customer, plus their orders if they have any
SELECT customer#, lastname, firstname, order#
FROM customers LEFT OUTER JOIN orders USING (customer#);
```
> Old Oracle syntax: `WHERE c.customer# = o.customer#(+)`. The `(+)` goes on the side that may be missing. Prefer ANSI syntax.

**Finding "missing" rows**: left join, then `WHERE right.pk IS NULL` (an anti-join).

## Self join
Join a table to itself, usually for a **recursive relationship**. Table aliases are mandatory.
```sql
-- who referred whom
SELECT c.customer#, c.lastname, r.customer#, r.lastname "Referred By"
FROM customers c JOIN customers r ON c.referred = r.customer#;

-- pairs of customers in the same city (each pair once)
SELECT f.customer#, s.customer#, s.city
FROM customers f JOIN customers s
  ON f.customer# < s.customer#
 AND f.city = s.city AND f.state = s.state;
```
`<` instead of `<>` avoids listing both (A,B) and (B,A) and avoids pairing a row with itself.

For deep hierarchies, see [[Hierarchical Queries]].

Related: [[SQL Set Operations]], [[SQL Subqueries]]
