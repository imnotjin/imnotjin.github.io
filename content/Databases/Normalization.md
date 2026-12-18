---
title: Normalization
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

**Goal:** reduce redundancy and the chance of **anomalies** by decomposing a table into smaller, well-structured, related tables. Each step removes a specific kind of [[Functional Dependencies|functional dependency]], and the resulting tables are called **normal forms**.

The higher the form, the stricter it is.

```mermaid
flowchart TB
  UNF[UNF: repeating groups] -->|flatten repeating groups| NF1[1NF]
  NF1 -->|remove partial dependencies| NF2[2NF]
  NF2 -->|remove transitive dependencies| NF3[3NF]
  NF3 -->|remove non-CK determinants| BCNF
  BCNF -->|remove multivalued dependencies| NF4[4NF]
```

## The forms
| Form | Definition |
|---|---|
| **UNF** | Has one or more **repeating groups** (a group of attributes with many values per key) |
| **1NF** | Every row/column intersection holds **exactly one value** (no repeating groups) |
| **2NF** | 1NF + every non-PK attribute is **fully** dependent on the PK (no partial dependencies) |
| **3NF** | 2NF + no non-PK attribute is **transitively** dependent on the PK |
| **BCNF** | Every determinant is a candidate key. See [[BCNF and Fourth Normal Form]] |
| **4NF** | BCNF + no multivalued dependencies |

> A table that has a **single-column PK** and is in 1NF is automatically in 2NF, because there's no "part" of the key to depend on.

## The procedure
**To 1NF**
1. Nominate a PK for the unnormalized table
2. Find the repeating group
3. **Flatten** it: fill in rows so every cell holds a scalar

**To 2NF**
1. Identify the PK
2. List the FDs
3. Move each **partial dependency** into its own table (one new table per partial dependency). The determinant becomes that table's PK.

**To 3NF**
1. Identify each table's PK
2. Re-check the FDs that still hold
3. Move each **transitive dependency** into its own table (one per dependency). Leave the determinant behind as an FK.

## Worked example: consulting billing report
A report lists each project with its employees, job class, hourly charge, and hours billed.

**1NF** (flattened):
```
ASSIGNMENT(PROJ_NUM, EMP_NUM, PROJ_NAME, EMP_NAME, JOB_CLASS, CHG_HOUR, HOURS)
```
FDs: `PROJ_NUM -> PROJ_NAME` (partial), `EMP_NUM -> EMP_NAME, JOB_CLASS, CHG_HOUR` (partial), `JOB_CLASS -> CHG_HOUR` (transitive)

**2NF**
```
PROJECT(PROJ_NUM, PROJ_NAME)
EMPLOYEE_JOB(EMP_NUM, EMP_NAME, JOB_CLASS, CHG_HOUR)   -- still has a transitive dependency
ASSIGN(PROJ_NUM, EMP_NUM, HOURS)
```

**3NF**
```
PROJECT(PROJ_NUM, PROJ_NAME)
EMPLOYEE(EMP_NUM, EMP_NAME, JOB_CLASS@)
JOB(JOB_CLASS, CHG_HOUR)
ASSIGN(PROJ_NUM@, EMP_NUM@, HOURS)
```

Why it's better: change a job's hourly rate once in JOB instead of in every assignment row.

## After normalization
Normalization isn't the end. Common follow-ups:
- Add attributes or relationships the report implied (e.g. "project manager" becomes EMPLOYEE *manages* PROJECT)
- Use **non-intelligent (surrogate) PKs**, e.g. `JOB_CODE` instead of the text `JOB_CLASS`
- Restructure, e.g. `ASSIGN(Assign_Num, Assign_Date, Proj_Num@, Emp_Num@, Assign_Hours)` to record each work session

## Where it fits in design
Requirements and business rules lead to an [[Entity-Relationship Modeling|ER model]], which gets checked against reports and transactions. **Normalization verifies** the attributes and structure, and the results feed back into the final model.

Related: [[Logical Database Design]]
