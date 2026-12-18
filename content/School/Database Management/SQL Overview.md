---
title: SQL Overview
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

SQL started at IBM in the mid-1970s as **SEQUEL** and was renamed SQL around 1980 (the old name clashed with an unrelated product). Every relational DBMS implements some version of the SQL standard.

## Statement categories
| Category | Statements | Purpose |
|---|---|---|
| **DDL** (Data Definition) | `CREATE`, `ALTER`, `DROP`, `RENAME` | Define structure. See [[SQL DDL - Creating and Altering Tables]] |
| **DML** (Data Manipulation) | `INSERT`, `UPDATE`, `DELETE` | Change rows. See [[SQL DML - Insert Update Delete]] |
| **TC** (Transaction Control) | `COMMIT`, `ROLLBACK`, `SAVEPOINT` | See [[Database Transactions]] |
| **Data retrieval** | `SELECT` | Query. See [[SQL SELECT and Filtering]] |
| **DCL** (Data Control) | `GRANT`, `REVOKE` | Permissions |

## Syntax rules
- Free format: a statement can span many lines
- Keywords can't be abbreviated or split across lines
- Put one clause per line and indent for readability
- End statements with `;`
- String and date literals go in **single quotes**; escape a quote by doubling it: `'O''Brian'`
- Double quotes are for **identifiers and aliases** (`AS "Publ. Contact"`)

## Common Oracle data types
| Type | Meaning |
|---|---|
| `CHAR(n)` | Fixed-length string, padded to n |
| `VARCHAR2(n)` | Variable-length string, up to n |
| `NUMBER(p, s)` | Precision p total digits, s after the decimal |
| `DATE` | Year, month, day, hour, minute, second (default display `DD-MON-YY`) |

> Portability: `VARCHAR2` is Oracle's name. Most other databases use `VARCHAR`. `NUMBER(p,s)` corresponds to `NUMERIC`/`DECIMAL(p,s)`.

## SQL*Plus (Oracle's command-line client)
SQL*Plus commands are **not SQL**. They control the client.

```sql
DESCRIBE customers          -- show columns, types, nullability
SET PAGESIZE 50
SET LINESIZE 120
SET ECHO ON | OFF
SET FEEDBACK ON | OFF
COLUMN "Profit" FORMAT $999.99
COLUMN amount HEADING 'Sales' NULL 'n/a'
```

File commands:
| Command | Does |
|---|---|
| `RUN` or `/` | Re-run the buffer |
| `SAVE file` | Save the buffer to a file |
| `GET file` | Load a file into the buffer **without running it** |
| `START file` | Run a script |
| `SPOOL file` / `SPOOL OFF` | Log output to a file |

## Quick start
```sql
CREATE TABLE warehouse (wh_id NUMBER(2), location VARCHAR2(12));
INSERT INTO warehouse VALUES (10, 'Boston');
SELECT * FROM warehouse WHERE wh_id = 10;
DELETE FROM warehouse WHERE wh_id = 10;
DROP TABLE warehouse;      -- removes data AND structure
```
