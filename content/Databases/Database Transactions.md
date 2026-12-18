---
title: Database Transactions
tags:
  - school
  - databases
  - sql
date: 2026-12-18
---

A **transaction** is a sequence of steps by one user that changes the database as a unit. It can be:
- a series of DML statements, **or**
- one DDL statement, **or**
- one DCL statement

## Lifecycle (Oracle)
**Starts** at the first DML statement.

**Ends** when:
- you issue `COMMIT` or `ROLLBACK`
- a DDL or DCL statement runs (an **implicit commit**)
- you exit SQL*Plus

The next executable statement starts a new transaction automatically.

## COMMIT
Makes all pending changes permanent.
- **Explicit**: `COMMIT;`
- **Implicit**: a normal exit from the client, any DDL/DCL, or `AUTOCOMMIT ON` (every DML commits as it runs)

> Gotcha: running a `CREATE TABLE` in the middle of your DML commits everything before it, whether you meant to or not.

## ROLLBACK and SAVEPOINT
- `ROLLBACK;` undoes everything since the last commit
- `SAVEPOINT name;` marks a point you can return to
- `ROLLBACK TO name;` undoes only the changes made after that savepoint

**Automatic rollback** happens on an abnormal exit (closing the window) or a system failure.

```sql
COMMIT;
INSERT INTO customers VALUES (1030, ...);
SAVEPOINT new_customer;
INSERT INTO orders VALUES (1050, 1030, ...);
SAVEPOINT new_order;
INSERT INTO orderitems VALUES (1050, 1, ...);
INSERT INTO orderitems VALUES (1050, 2, ...);

ROLLBACK TO new_order;     -- order items gone, order and customer remain
ROLLBACK TO new_customer;  -- order gone, customer remains
ROLLBACK;                  -- customer gone too
```

```mermaid
flowchart LR
  C1[COMMIT] --> I1[INSERT] --> SA[SAVEPOINT A] --> I2[INSERT/UPDATE] --> SB[SAVEPOINT B] --> D[DELETE]
  D -. ROLLBACK TO B .-> SB
  D -. ROLLBACK TO A .-> SA
  D -. ROLLBACK .-> C1
```

## Visibility
| | Before COMMIT/ROLLBACK | After COMMIT | After ROLLBACK |
|---|---|---|---|
| Current user sees changes | yes | yes | no, old state restored |
| Other users see changes | **no** | yes | no |
| Savepoints | exist | erased | (to the point rolled back) |
| Previous data state | recoverable | **lost** | restored |

> `TRUNCATE` and `DROP` are DDL, so they can't be rolled back.

Related: [[SQL DML - Insert Update Delete]]
