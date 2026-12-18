---
title: Hierarchical Queries
tags:
  - school
  - sql
  - oracle
date: 2026-12-18
---

Data with a **recursive 1:M relationship** forms a tree: org charts, family trees, bills of materials, category trees. The table usually looks like:
```
EMPLOYEE(employee_id, first_name, last_name, department_id, manager_id@)
```
A normal query or self-join only reaches one level. A hierarchical query walks the whole tree.

## Oracle CONNECT BY
```sql
SELECT LEVEL,
       LPAD(' ', 4*(LEVEL - 1)) || employee_id || ' ' || last_name AS employee
FROM employee2
START WITH employee_id = 100                   -- root(s)
CONNECT BY PRIOR employee_id = manager_id      -- parent -> child link
ORDER SIBLINGS BY last_name;                   -- sort within each level, keep the tree shape
```
| Piece | Meaning |
|---|---|
| `START WITH` | Which row(s) to start from |
| `CONNECT BY PRIOR a = b` | The **PRIOR** row's `a` equals the current row's `b` |
| `LEVEL` | Pseudocolumn for depth (root = 1) |
| `ORDER SIBLINGS BY` | Sorts children without breaking the hierarchy |

`LPAD(' ', 4*(LEVEL-1))` indents each level so the output reads like a tree.

### Direction is set by where PRIOR goes
```sql
CONNECT BY PRIOR employee_id = manager_id   -- top-down: from a manager to their reports
CONNECT BY PRIOR manager_id = employee_id   -- bottom-up: from an employee to their chain of bosses
```
```sql
-- each listed employee's chain of command
START WITH employee_id IN (107, 113, 205)
CONNECT BY PRIOR manager_id = employee_id
```

### Filtering
`WHERE` filters rows **after** the tree is built, so the levels are unchanged:
```sql
WHERE department_id = 60   -- only IT staff, still at their original LEVEL (3, 4)
```

## Standard SQL: recursive CTE
The portable version (PostgreSQL, SQL Server, MySQL 8, and Oracle 11gR2+):
```sql
WITH RECURSIVE org (employee_id, last_name, lvl) AS (
  SELECT employee_id, last_name, 1 FROM employee2 WHERE employee_id = 100
  UNION ALL
  SELECT e.employee_id, e.last_name, o.lvl + 1
  FROM employee2 e JOIN org o ON e.manager_id = o.employee_id
)
SELECT * FROM org;
```
(Oracle and SQL Server leave out the `RECURSIVE` keyword.)

`CONNECT BY ROWNUM <= n` is also an Oracle trick for generating n rows. See [[SQL Subqueries]].

Related: [[SQL Joins]], [[Logical Database Design]]
