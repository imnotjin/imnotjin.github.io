---
title: SQL DML - Insert Update Delete
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

DML changes **rows**, not structure. DML changes are part of a transaction and stay pending until committed (see [[Database Transactions]]).

## INSERT
```sql
INSERT INTO table [(col, col, ...)]
VALUES (val, val, ...);
```
- Without a column list, you must supply **every** column in table order
- With a column list, you supply only those columns; the others get their DEFAULT or NULL
- Strings and dates go in single quotes. String comparisons are case-sensitive and dates are format-sensitive.

### Inserting NULLs
- **Implicit**: leave the column out of the list
- **Explicit**: write `NULL` (or `''` for a character column, which Oracle treats as NULL)

### Special values
| Value | Meaning |
|---|---|
| `NULL` | No value |
| `SYSDATE` | Current date and time |
| `USER` | Current username |
| `DEFAULT` | The column's defined default |
| `DATE '2026-09-28'` | ANSI date literal, unambiguous |

```sql
INSERT INTO acctmanager
VALUES ('T500','Nick','Taylor', DATE '2026-09-28', 42000, NULL, 'NE');

INSERT INTO acctmanager VALUES ('Y400','Scott', USER, DEFAULT, 46000, 2500, 'NE');
```

Constraints are checked on every insert (see [[SQL Constraints]]). Inserting into a **virtual column** fails (`ORA-54013`).

### Copying rows with a query
Replace `VALUES` with a query. The column count and types must line up.
```sql
INSERT INTO acctbonus
  SELECT amid, amsal, region FROM acctmanager;
```
For loading several tables at once, see [[Multi-table INSERT and MERGE]].

## UPDATE
```sql
UPDATE table
SET col = value [, col = value]
[WHERE condition];
```
- Use the **PK in WHERE** to target one row; other columns may match several
- **Leaving out WHERE updates every row**
- `SET col = DEFAULT` resets a column to its default

```sql
UPDATE acctmanager SET region = 'W' WHERE region = 'NE';      -- 3 rows
UPDATE acctmanager SET amedate = '30-SEP-26', region = 'S' WHERE amid = 'L500';
```

## DELETE
```sql
DELETE FROM table [WHERE condition];
```
**Leaving out WHERE deletes every row.** The structure stays.

## TRUNCATE
```sql
TRUNCATE TABLE table_name;
```
| | `DELETE` (no WHERE) | `TRUNCATE` | `DROP` |
|---|---|---|---|
| Removes rows | yes | yes | yes |
| Keeps structure | yes | yes | **no** |
| Can roll back | yes | **no** (it's DDL) | **no** |
| Speed | slower | fast, reclaims space | fast |

Related: [[SQL DDL - Creating and Altering Tables]]
