---
title: Relational Algebra
tags:
  - school
  - databases
date: 2026-12-18
---

The formal query language behind SQL. Each operation takes one or two relations and produces a **new relation**, leaving the inputs unchanged. Because outputs are relations, operations can be **nested**.

## Operations at a glance
| Operation | Symbol | Input | What it does | SQL equivalent |
|---|---|---|---|---|
| Projection | π cols (R) | 1 | Keep certain **columns** (dedupes rows) | `SELECT DISTINCT cols` |
| Selection | σ cond (R) | 1 | Keep rows matching a predicate | `WHERE` |
| Union | R ∪ S | 2 | Rows in either (dedupes) | `UNION` |
| Intersection | R ∩ S | 2 | Rows in both | `INTERSECT` |
| Difference | R − S | 2 | Rows in R but not S | `MINUS` / `EXCEPT` |
| Cartesian product | R × S | 2 | Every row paired with every row | `CROSS JOIN` |
| Rename | ρ | 1 | Rename a relation or its attributes | aliases |
| Join | R ⨝ S | 2 | Selection over a product | `JOIN ... ON` |
| Division | R ÷ S | 2 | Rows of R matching **all** of S | no direct keyword |

## Details
### Projection, π
A "vertical subset". `π PubID, Name (Publisher)`

### Selection, σ
A "horizontal subset". The condition is `column <op> column-or-value` with `=, <, >, <=, >=, !=`, combined using AND/OR/NOT.
`σ Category = 'COMPUTER' (Books)`

### Set operations
R and S must be **union-compatible**: the same number of attributes, with matching domains pair by pair.
- R − S is **not** the same as S − R

### Cartesian product
If R has I rows and M columns and S has J rows and N columns, then R × S has **I·J rows** and **M+N columns**. Same-named columns get qualified (`books.pubid`).

### Joins
`R ⨝ cond S = σ cond (R × S)`
- **Theta join**: any comparison (`<, <=, >, >=, =, !=`) in the condition. All columns from both sides are kept.
- **Equi-join**: a theta join that uses only `=`
- **Natural join**: an equi-join over **all same-named attributes**, with one copy of each common column dropped
- **Outer join** (left/right/full): also keeps **unmatched** rows from one or both sides, padded with nulls
- **Semi-join** R ⊳ S: the rows of R that have a match in S, keeping **only R's attributes**. Equivalent to `π R-attrs (R ⨝ S)`.

### Division, ÷
Returns the tuples of R (over the attributes not in S) that pair with **every** tuple of S. It answers "for all" questions.

> Customers who ordered **all** Family Life books:
> `π Customer#, LastName, ISBN (Customers ⨝ Orders ⨝ OrderItems) ÷ π ISBN (σ Category='FAMILY LIFE' (Books))`

## Patterns worth remembering
- "Not in" / "never did X" means **set difference**
- "Both A and B" means **intersection**
- "Every" / "all" means **division**
- "Pairs of rows from the same table" means a **self-join** (a product of R with a renamed copy of R)
- "List all X, and Y when it exists" means a **left outer join**

SQL versions: [[SQL Joins]], [[SQL Set Operations]], [[SQL SELECT and Filtering]]
