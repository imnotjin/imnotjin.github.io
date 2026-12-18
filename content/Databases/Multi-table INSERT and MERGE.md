---
title: Multi-table INSERT and MERGE
tags:
  - school
  - sql
  - oracle
  - data-warehousing
date: 2026-12-18
---

Two DML statements that do most of the heavy lifting when you move staged data into target tables (see [[Data Integration and ETL]]).

## Multi-table INSERT (Oracle)
Reads a source query **once** and writes into several tables.

### Unconditional
Every INTO clause runs for every source row.
```sql
INSERT ALL
  INTO t1 VALUES (...)
  INTO t2 VALUES (...)
SELECT ... FROM source;
```

### Conditional: INSERT ALL vs INSERT FIRST
```sql
INSERT [ALL | FIRST]
  WHEN cond1 THEN INTO t1 VALUES (...)
  WHEN cond2 THEN INTO t2 VALUES (...)
  ELSE INTO t3 VALUES (...)
SELECT ... FROM source;
```
| | `INSERT ALL` | `INSERT FIRST` |
|---|---|---|
| WHEN evaluation | Every WHEN, independently | In order, **stops at the first TRUE** |
| One row can land in | **several** tables | **at most one** table |
| No WHEN matches | ELSE if present, otherwise nothing | ELSE if present, otherwise nothing |

`INSERT FIRST` works like an if / else-if chain, which is what you want for **partitioning** data.

### Example: split customers by state and clean them on the way
```sql
INSERT FIRST
  WHEN UPPER(state) = 'PA' THEN INTO customer_pa
    VALUES (customer#, INITCAP(lastname), INITCAP(firstname), UPPER(address), UPPER(city), state, zip)
  WHEN UPPER(state) = 'OH' THEN INTO customer_oh
    VALUES (customer#, INITCAP(lastname), INITCAP(firstname), UPPER(address), UPPER(city), state, zip)
  ELSE INTO customer_other
    VALUES (customer#, INITCAP(lastname), INITCAP(firstname), UPPER(address), UPPER(city), state, zip)
SELECT * FROM cust_temp;
```

### Example: apply different markups by type
```sql
INSERT FIRST
  WHEN UPPER(type) = 'HOR' THEN INTO books (isbn, title, pubid, cost, retail, category)
    VALUES (book_code, UPPER(title), publisher_code, price, price*1.10, type)
  WHEN UPPER(type) = 'FIC' THEN INTO books (isbn, title, pubid, cost, retail, category)
    VALUES (book_code, UPPER(title), publisher_code, price, price*1.15, type)
  ELSE INTO books (isbn, title, pubid, cost, retail, category)
    VALUES (book_code, UPPER(title), publisher_code, price, price*1.07, type)
SELECT * FROM book_temp;
```

> Portability: multi-table INSERT is Oracle-specific. Elsewhere, write one `INSERT ... SELECT ... WHERE` per target table.

## MERGE (upsert)
Updates the rows that already exist and inserts the new ones, in one statement.
```sql
MERGE INTO publisher j                         -- target
USING publisher_temp h                         -- source
ON (LOWER(j.name) = LOWER(h.publisher_name))   -- match condition
WHEN MATCHED THEN
  UPDATE SET j.city = h.publisher_city
WHEN NOT MATCHED THEN
  INSERT (pubid, name, city)
  VALUES (h.publisher_code, h.publisher_name, h.publisher_city);
```
- `LOWER()` on both sides keeps differences in case from producing duplicates
- If the source has a new attribute, `ALTER TABLE ... ADD` it to the target first
- Afterwards, check **FKs that pointed at source keys** which got merged away (e.g. books that referenced source publisher 76 should now point to target publisher 1)

`MERGE` is standard SQL (SQL:2003) and works in Oracle, SQL Server, and PostgreSQL 15+. MySQL uses `INSERT ... ON DUPLICATE KEY UPDATE`; PostgreSQL also has `INSERT ... ON CONFLICT`.

Related: [[SQL DML - Insert Update Delete]]
