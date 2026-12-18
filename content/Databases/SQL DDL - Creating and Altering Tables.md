---
title: SQL DDL - Creating and Altering Tables
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

## Naming rules (Oracle)
- Up to 128 characters, no spaces
- Must start with a letter
- May contain digits, `_`, and `#`
- Table names unique in the schema; column names unique in the table
- No reserved words

## CREATE TABLE
```sql
CREATE TABLE tablename
  (columnname datatype [DEFAULT value] [constraint],
   ...);
```
- Up to 1000 columns
- `DEFAULT` is used when an `INSERT` omits the column; its type must match the column

```sql
CREATE TABLE acctmanager
  (amid    CHAR(4),
   amfirst VARCHAR2(12),
   amlast  VARCHAR2(12),
   amedate DATE DEFAULT SYSDATE,
   amsal   NUMBER(8,2),
   amcomm  NUMBER(7,2) DEFAULT 0,
   region  VARCHAR2(2));
```

`DEFAULT ON NULL 0` (Oracle 12c+) also substitutes the default when someone explicitly inserts NULL.

### Create from a query (CTAS)
```sql
CREATE TABLE cust_mkt AS
  SELECT customer#, city, state, zip, referred, region
  FROM customers;
```
- If you provide a column list, it must match the number of SELECT columns
- If the query returns no rows, you still get an **empty table with the structure**
- Useful for snapshots and staging. See [[Data Integration and ETL]].

## ALTER TABLE
| Goal | Syntax |
|---|---|
| Add columns | `ALTER TABLE publisher ADD (ext NUMBER(4), rating CHAR(1) DEFAULT 'N');` |
| Modify a column | `ALTER TABLE acctmanager MODIFY (amlast VARCHAR2(18));` |
| Drop a column | `ALTER TABLE publisher DROP COLUMN ext;` |
| Mark unused (fast) | `ALTER TABLE publisher SET UNUSED (ext);` |
| Purge unused | `ALTER TABLE publisher DROP UNUSED COLUMNS;` |
| Rename a column | `ALTER TABLE t RENAME COLUMN amid TO id;` |
| Add/drop/enable/disable constraints | See [[SQL Constraints]] |

**MODIFY gotchas**
- Changing or adding a default doesn't touch existing rows
- A column can't be narrowed below the widest value already in it

**DROP COLUMN gotchas**
- Permanent
- You can't drop the last remaining column
- You can't drop a column if that would violate a constraint (e.g. a PK that's referenced by an FK). Use `CASCADE CONSTRAINTS`:
```sql
ALTER TABLE test DROP (a) CASCADE CONSTRAINTS;
```
- If every column used by a multi-column constraint is dropped in the same statement, you don't need `CASCADE CONSTRAINTS`

**SET UNUSED** is for big tables. The column disappears immediately (it can't be queried anymore), and the actual storage reclaim happens later during `DROP UNUSED COLUMNS`.

## Virtual and invisible columns (Oracle)
```sql
ALTER TABLE acctmanager ADD (amearn AS (amsal + amcomm));  -- virtual: computed, can't be inserted into
CREATE TABLE acctbonus (..., amcomm NUMBER(7,2) INVISIBLE, ...); -- hidden from SELECT * and DESCRIBE
```

## RENAME and DROP
```sql
RENAME acctmanager TO acctmanager_09;
DROP TABLE acctmanager_09;   -- data, structure, and dependent objects (indexes, etc.)
```

Related: [[SQL Overview]], [[SQL DML - Insert Update Delete]]
