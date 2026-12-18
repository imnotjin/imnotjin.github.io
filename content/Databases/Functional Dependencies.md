---
title: Functional Dependencies
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

## Definition
For attribute sets A and B in table T, **B is functionally dependent on A** (written `A -> B`) if each value of A is associated with **exactly one** value of B.

- **Determinant**: the left side (A)
- **Dependent**: the right side (B)

```
Emp_Num -> Emp_Name        (one employee number, one name)
Emp_Name -/-> Emp_Num      (two employees called Smith: 109 and 151)
```

## Examples
```
{Emp_Num}             -> {Emp_Name, Position, DOB, Emp_Email}
{Emp_Email}           -> {Emp_Name, Position, DOB, Emp_Num}   -- also a candidate key
{Emp_Num, Emp_Name}   -> {Position}                            -- true, but not "full"
{Emp_Name}            -> {Emp_Name}                            -- trivial
```

The full set of FDs for a wide table is huge. For [[Normalization]] you only need the few that drive decomposition.

## Types that matter for normal forms
| Dependency | Definition | Violates |
|---|---|---|
| **Full** | B depends on A, but not on any proper subset of A | (this is what 2NF wants) |
| **Partial** | A non-key attribute depends on **part** of a composite PK | 2NF |
| **Transitive** | `A -> B` and `B -> C`, so C depends on A *through* B (B is not a key) | 3NF |
| **Non-CK determinant** | A determinant that isn't a candidate key | BCNF |
| **Multivalued** | `A ->> B` and `A ->> C`, with B and C independent of each other | 4NF |

## Dependency diagrams
Draw the PK columns first, then:
- Arrows **above** show everything depending on the full PK
- Arrows **below** show partial, transitive, and other dependencies

Example, `ASSIGNMENT(PROJ_NUM, EMP_NUM, PROJ_NAME, EMP_NAME, JOB_CLASS, CHG_HOUR, HOURS)`:
- `PROJ_NUM -> PROJ_NAME`: partial
- `EMP_NUM -> EMP_NAME, JOB_CLASS, CHG_HOUR`: partial
- `JOB_CLASS -> CHG_HOUR`: transitive
- `PROJ_NUM, EMP_NUM -> HOURS`: full

Related: [[Relational Keys and Integrity]], [[BCNF and Fourth Normal Form]]
