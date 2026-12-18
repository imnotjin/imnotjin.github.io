---
title: Data Integration and ETL
tags:
  - school
  - databases
  - oracle
  - data-warehousing
date: 2026-12-18
---

> Gartner's definition, paraphrased: connect to data sources, combine data from them, improve its quality, aggregate it, and store it in a staging area, data mart, or warehouse for business applications to use.

## The general pattern
1. **Extract** data from many sources into **temporary tables in a staging area**
2. **Transform** it to meet requirements (clean, recode, reshape)
3. **Load** the cleaned data into the main tables

```mermaid
flowchart LR
  A[CSV / fixed-width files] -->|SQL*Loader| S[(Staging area)]
  B[Files on the server] -->|External tables| S
  C[Other DBMS: Access, MySQL, Excel] -->|ODBC / DB link| S
  S -->|Multi-table INSERT, MERGE| T[(Target tables)]
```

## Example scenario: a merger
One bookstore (JustLee) acquires another (Henry). The sources differ in:
- data structures and naming conventions
- domains and formats
- how strictly integrity is enforced

First redesign the target where needed (e.g. split CUSTOMERS into PA, OH, and Other tables). Then snapshot existing data into staging with CTAS:
```sql
CREATE TABLE cust_temp AS
  SELECT customer#, lastname, firstname, address, city, state, zip FROM customers;
```

## Oracle extraction tools
### 1. SQL*Loader
A command-line bulk loader that reads one or more files into one or more tables. It handles fixed-length and delimited records and can apply single-row SQL functions while loading.

| File | Role |
|---|---|
| **Control file** (`.ctl`) | Instructions: input file, target table, field layout |
| **Data file** | The records |
| **Bad file** | Rejected records (fix them and reload later) |
| **Log file** | What happened: counts, errors |

**Delimited (CSV) control file**
```
LOAD DATA
INFILE 'c:\DataLake\HenryCustList.csv'
BADFILE 'c:\DataLake\BadFile_Cust.txt'
APPEND INTO TABLE cust_temp
FIELDS TERMINATED BY ',' OPTIONALLY ENCLOSED BY '"'
(customer#,
 address,
 custtype FILLER,               -- skip this field
 city, state, zip,
 lastname TERMINATED BY '~',    -- different delimiter for "Johnson~Fred"
 firstname)
```

**Fixed-width control file**
```
LOAD DATA
INFILE 'c:\DataLake\NewCust.txt'
APPEND INTO TABLE cust_temp
(customer# POSITION(01:03),
 lastname  POSITION(13:25),
 state     POSITION(71:72) "UPPER(:state)",   -- transform while loading
 zip       POSITION(74:78))
```
Unneeded columns in a fixed-width file are skipped by simply not mapping their positions.

**Running it** (from the OS shell, not SQL*Plus):
```
sqlldr userid=user/pw control=Henry.ctl log=Log_Cust.txt skip=3
```
`skip=n` skips header lines. `APPEND` adds to existing rows; `INSERT` (the default) requires an empty table.

**Typical rejections**
- A value too large for the column (`ORA-12899`)
- Missing trailing fields. `TRAILING NULLCOLS` loads them as NULL instead of rejecting the row.

### 2. External tables
Query a file on the database **server** as if it were a table.
```sql
CREATE OR REPLACE DIRECTORY ext_dir AS 'c:\DataLake';   -- needs CREATE ANY DIRECTORY
GRANT READ, WRITE ON DIRECTORY ext_dir TO someuser;      -- done by a DBA

CREATE TABLE book_temp
  (book_code VARCHAR2(7), title VARCHAR2(22), publisher_code VARCHAR2(4),
   type VARCHAR2(10), price NUMBER, paperback NUMBER(1))
ORGANIZATION EXTERNAL
  (TYPE oracle_loader
   DEFAULT DIRECTORY ext_dir
   ACCESS PARAMETERS (FIELDS TERMINATED BY ',')
   LOCATION ('BOOK.csv'));
```
| Pros | Cons |
|---|---|
| Query and transform with full SQL | The file has to be on the server |
| Same engine as SQL*Loader | Only basic validation |
| No separate load step | Some errors only show up at query time |

### 3. ODBC / database links
Oracle can reach other ODBC data sources (MySQL, SQL Server, MS Access, Excel) and copy their data into staging tables.

## Transform and load
- Route rows to different tables: [[Multi-table INSERT and MERGE]]
- Upsert overlapping records: `MERGE`
- Clean text: [[Regular Expressions in SQL]], `UPPER`/`INITCAP`

## Cleanup checklist after loading
- Reassign PKs so the two sources don't collide; update FKs to match
- Fill missing values (contact, phone, pubdate)
- Split combined columns (City "Boulder CO" into City + State)
- Standardize formats: uppercase states; "Rd" vs "Road", "Ave" vs "Avenue"
- Recode categories (`HOR`, `FIC` into the target's vocabulary)
- Reconcile names: Price vs Retail, Type vs Category
- Re-enforce integrity constraints
- Drop staging tables, then `PURGE RECYCLEBIN;`
