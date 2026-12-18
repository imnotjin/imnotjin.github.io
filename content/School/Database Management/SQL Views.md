---
title: SQL Views
tags:
  - school
  - databases
  - sql
date: 2026-12-18
---

A **view** is a virtual table. It stores **only its defining query**, not data. The rows are produced when you query the view.

## Why use views
- **Security**: hide columns or rows that certain users shouldn't see
- **Customization**: different users see the same data shaped differently (the "external level" of the [[Three-Schema Architecture]])
- **Simplicity**: wrap complex joins and aggregations so applications can query a simple name

## Types
| Type | Description |
|---|---|
| **Simple** | One table, no functions, expressions, or grouping. Usually updatable. |
| **Complex** | Several tables, expressions, `DISTINCT`, or `GROUP BY`. Usually not updatable. |
| **Materialized** | **Stores** the query result (a replicated snapshot, refreshed periodically). |
| **Inline** | A subquery in a FROM clause (see [[SQL Subqueries]]). |

## Syntax (Oracle)
```sql
CREATE [OR REPLACE] [FORCE | NOFORCE] VIEW viewname [(col_alias, ...)]
AS select_statement
[WITH CHECK OPTION [CONSTRAINT name]]
[WITH READ ONLY   [CONSTRAINT name]];
```
| Option | Effect |
|---|---|
| `OR REPLACE` | Redefine without dropping, so existing grants are kept |
| `FORCE` | Create it even if the base tables don't exist yet |
| `WITH CHECK OPTION` | DML through the view must produce rows the view can still see |
| `WITH READ ONLY` | No DML through the view |

## Examples
```sql
-- row-and-column subset
CREATE OR REPLACE VIEW computerbooks AS
  SELECT isbn, title, cost, retail price
  FROM books WHERE UPPER(category) = 'COMPUTER'
  WITH CHECK OPTION;

-- expression; aliases are required for computed columns
CREATE OR REPLACE VIEW prices AS
  SELECT isbn, title, cost, retail, retail - cost AS profit
  FROM books
  WITH READ ONLY CONSTRAINT prices_view_read_only;

-- grouped
CREATE OR REPLACE VIEW balancedue AS
  SELECT customer#, order#, SUM(quantity * paideach) amtdue
  FROM customers JOIN orders USING (customer#)
                 JOIN orderitems USING (order#)
  GROUP BY customer#, order#;
```

## Dropping
```sql
DROP VIEW prices;
```
This deletes only the definition. The base tables and their data are untouched.

## Finding views
Use `USER_VIEWS` (`view_name`, `text`, `text_length`) in the [[System Catalog]]. `WITH CHECK OPTION` and `WITH READ ONLY` show up in `USER_CONSTRAINTS` as types **V** and **O**.
