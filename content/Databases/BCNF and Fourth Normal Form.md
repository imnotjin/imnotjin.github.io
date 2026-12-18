---
title: BCNF and Fourth Normal Form
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

Picks up where 3NF in [[Normalization]] stops.

## Boyce-Codd Normal Form (BCNF)
> A table is in BCNF **if and only if every determinant is a candidate key.**

3NF only looks at dependencies **on the primary key**. BCNF also catches "other" FDs whose determinant isn't a key at all, which can still cause redundancy.

**To get from 3NF to BCNF:** for each FD whose determinant is not a candidate key, move it into a new table (one table per dependency).

### Example: property inspections
Business rules:
- Staff use one company car for the day; a car can be shared by several staff across the day
- A staff member can inspect several properties per day
- A property is inspected at most once per day

```
Staff_Property_Inspection(Property_No, IDate, ITime, P_Address, Comments,
                          Staff_No, Staff_Name, Car_License)
```

FDs:
- `Property_No, IDate -> ITime, Comments, Staff_No, Car_License` (PK)
- `Staff_No, IDate, ITime -> Property_No` (a **candidate key**)
- `Property_No -> P_Address` (partial)
- `Staff_No -> Staff_Name` (transitive)
- `Staff_No, IDate -> Car_License` (**other FD**, determinant not a CK)

After 3NF you still have `Prop_Inspect(Property_No, IDate, ITime, Comments, Staff_No, Car_License)`, where `(Staff_No, IDate)` determines `Car_License` without being a key.

**BCNF result:**
```
Property(Property_No, P_Address)
Staff(Staff_No, Staff_Name)
Inspection(Property_No, IDate, ITime, Comments, Staff_No)
Staff_Car(Staff_No, IDate, Car_License)
```

> Choosing a different PK (e.g. `Staff_No, IDate, ITime`) changes which dependencies look "partial" vs "transitive" along the way, but you end up with the same BCNF tables.

## Fourth Normal Form (4NF)
BCNF tables have no non-CK functional dependencies, but they can still have anomalies from **multivalued dependencies (MVDs)**.

### Multivalued dependency
With at least three attributes A, B, C:
- each value of A has a **set** of B values and a **set** of C values, and
- the B set is **independent** of the C set.

Storing them together forces every B/C combination into the table.

### Example
Each course has a set of instructors and, independently, a set of textbooks.
```
OFFERING(Course, Instructor, Textbook)
Management  White  Drucker
Management  White  Peters
Management  Green  Drucker
Management  Green  Peters
Management  Black  Drucker
Management  Black  Peters
...
```
Adding one textbook means adding a row for **every** instructor.

**4NF fix:** split into two tables.
```
INSTRUCTOR(Course, Instructor)
TEXTBOOK(Course, Textbook)
```

> 4NF = BCNF + no multivalued dependencies. Higher forms beyond BCNF aren't based on functional dependencies.

Related: [[Functional Dependencies]]
