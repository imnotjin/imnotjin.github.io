---
title: System Catalog
tags:
  - school
  - databases
  - oracle
date: 2026-12-18
---

The **system catalog** (also called the **data dictionary**) stores the database's **technical metadata**: definitions of every object, column types and defaults, constraints, users, and privileges. See [[Data Metadata and Information]].

- Created and updated **automatically** whenever objects are created or changed
- Normal DBMS operations (DDL) are the **only** way it changes
- Built into the DBMS and queryable with plain SQL

## Structure (Oracle)
- **Base tables**: owned by `SYS`. Only the server reads and writes them; touching them directly can corrupt the database.
- **Views**: readable summaries of the base tables, which is what users query

### Three view families, by prefix
| Prefix | Shows |
|---|---|
| `USER_` | Objects **you own** |
| `ALL_` | Objects you **can access** |
| `DBA_` | **Every** object in the database (DBA only) |

Start with `DICTIONARY`: it lists every catalog view with a description.
```sql
SELECT * FROM dictionary WHERE table_name = 'USER_TABLES';
```

## Handy views and queries
| View | What's in it |
|---|---|
| `USER_TABLES` | Your tables, `num_rows` (as of the last stats run) |
| `USER_TAB_COLUMNS` | Columns: name, type, length, precision, scale, nullable, default |
| `USER_VIEWS` | View names and defining query (`text`, `text_length`) |
| `USER_CONSTRAINTS` | Constraint name, type, table, search condition, status |
| `USER_CONS_COLUMNS` | Which columns each constraint covers |
| `USER_TAB_COMMENTS` / `USER_COL_COMMENTS` | Comments |

```sql
-- every table with a CUSTOMER# column
SELECT table_name FROM user_tab_columns WHERE column_name = 'CUSTOMER#';

-- column types, formatted like DESCRIBE
SELECT column_name,
       CASE data_type
         WHEN 'VARCHAR2' THEN data_type || '(' || data_length || ')'
         WHEN 'NUMBER'   THEN data_type || '(' || data_precision || ',' || data_scale || ')'
         ELSE data_type END AS "Data Type"
FROM user_tab_columns WHERE table_name = 'BOOKS';

-- check constraint conditions
SELECT constraint_name, search_condition
FROM user_constraints WHERE constraint_type = 'C';

-- constraints on tables that have a RETAIL column
SELECT constraint_name, constraint_type, table_name
FROM user_constraints JOIN user_tab_columns USING (table_name)
WHERE column_name = 'RETAIL';
```
> Object names are stored in **UPPERCASE**, so write `WHERE table_name = 'BOOKS'`, not `'books'`.

### Constraint type codes
| Code | Type |
|---|---|
| `P` | Primary key |
| `R` | Foreign key (Referential) |
| `U` | Unique |
| `C` | Check or NOT NULL |
| `V` | View WITH CHECK OPTION |
| `O` | View WITH READ ONLY |

### Long view text gets cut off
`USER_VIEWS.text` is a LONG column, and SQL*Plus truncates it. Find the longest definition and raise the limit:
```sql
SELECT view_name, text_length FROM user_views ORDER BY 2 DESC FETCH FIRST ROW ONLY;
SET LONG 235
```

## Comments as documentation
```sql
COMMENT ON TABLE customers IS 'Customer Information';
COMMENT ON COLUMN promotion.gift IS 'Gift information for individual books';
COMMENT ON TABLE customers IS '';          -- removes the comment

SELECT table_name, comments FROM user_tab_comments;
SELECT column_name, comments FROM user_col_comments WHERE table_name = 'PROMOTION';
```
This builds a lightweight data dictionary right inside the database (see [[Logical Database Design]]).

> Elsewhere: the standard equivalent is `INFORMATION_SCHEMA` (`information_schema.tables`, `.columns`, `.table_constraints`), supported by PostgreSQL, MySQL, and SQL Server.
