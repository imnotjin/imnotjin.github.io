---
title: SQL Constraints
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

Constraints are integrity rules the DBMS enforces on every `INSERT`, `UPDATE`, and `DELETE`. They also stop you from dropping a parent table that child FKs still depend on. They're the SQL form of [[Relational Keys and Integrity]].

## The five types
| Type | Abbrev | Enforces |
|---|---|---|
| `PRIMARY KEY` | PK | Unique **and** not null |
| `FOREIGN KEY` | FK | Value must exist in the parent's PK/unique column |
| `CHECK` | CK | A condition every row must satisfy |
| `UNIQUE` | UK | No two rows share the value (nulls allowed) |
| `NOT NULL` | NN | The column must have a value |

## Naming convention
`tablename_columnname_type`, e.g. `orders_customer#_fk`. Unnamed constraints get system names like `SYS_C008318`, which make error messages hard to read, so always name them.

## Column-level vs table-level
```sql
-- column level
CREATE TABLE author
  (authorid VARCHAR2(4) CONSTRAINT author_authorid_pk PRIMARY KEY,
   lname    VARCHAR2(10),
   fname    VARCHAR2(10));

-- table level (required for composite keys)
CREATE TABLE author
  (authorid VARCHAR2(4),
   lname    VARCHAR2(10),
   fname    VARCHAR2(10),
   CONSTRAINT author_authorid_pk PRIMARY KEY (authorid));
```
`NOT NULL` can only be defined at column level (or emulated with `CHECK (col IS NOT NULL)`).

## Foreign keys
The FK lives in the **child** table and points to the **parent**. You need three things: the FK column, the parent table, and the parent column.

```sql
-- column level: only REFERENCES needed
customer# NUMBER(4) CONSTRAINT orders_customer#_fk REFERENCES customers (customer#)

-- table level
CONSTRAINT orders_customer#_fk FOREIGN KEY (customer#)
  REFERENCES customers (customer#)
```

### Delete behavior
| Option | When a parent row is deleted |
|---|---|
| *(default)* | Blocked if child rows exist (restrict / no action) |
| `ON DELETE CASCADE` | Child rows are deleted too |
| `ON DELETE SET NULL` | Child FK values become null |

> Oracle doesn't accept `ON DELETE RESTRICT` as a keyword; restrict is just what happens when you omit the clause. PostgreSQL and MySQL accept `RESTRICT` explicitly.

### Self-referencing FK
Used for recursive relationships:
```sql
ALTER TABLE customers ADD CONSTRAINT customers_referred_fk
  FOREIGN KEY (referred) REFERENCES customers (customer#);
```

## Adding constraints after creation
```sql
ALTER TABLE promotion ADD CONSTRAINT promotion_gift_pk PRIMARY KEY (gift);
ALTER TABLE orders    ADD CONSTRAINT orders_orderdate_shipdate_ck CHECK (orderdate <= shipdate);
ALTER TABLE publisher ADD CONSTRAINT publisher_name_uk UNIQUE (name);
ALTER TABLE books     MODIFY (pubid CONSTRAINT books_pubid_nn NOT NULL);
```

A column can have several constraints:
```sql
amsal NUMBER(8,2)
  CONSTRAINT acctmanager_amsal_nn NOT NULL
  CONSTRAINT acctmanager_amsal_ck CHECK (amsal > 0),
region VARCHAR2(2)
  CONSTRAINT acctmanager_region_ck CHECK (region IN ('N','NW','NE','S','SE','SW','W','E'))
```

## Managing constraints
```sql
ALTER TABLE t DROP CONSTRAINT name;
ALTER TABLE t DROP PRIMARY KEY;
ALTER TABLE t DISABLE CONSTRAINT name [CASCADE];   -- CASCADE disables dependent FKs too
ALTER TABLE t ENABLE  CONSTRAINT name;             -- all existing rows must comply
```

## Errors you'll see (Oracle)
| Error | Meaning |
|---|---|
| `ORA-00001` | Unique/PK violated |
| `ORA-02290` | Check constraint violated |
| `ORA-02291` | FK violated: parent key not found |
| `ORA-12992` | Can't drop a parent key column |
| `ORA-12991` | Column is referenced in a multi-column constraint |

Inspect existing constraints through the [[System Catalog]] (`USER_CONSTRAINTS`).
