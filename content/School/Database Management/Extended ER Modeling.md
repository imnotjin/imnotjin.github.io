---
title: Extended ER Modeling
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

The **EER model** adds semantic concepts on top of the basic [[Entity-Relationship Modeling|ER model]]: specialization, generalization, categorization, and aggregation.

## Specialization and generalization
Two directions of the same idea:
- **Specialization** (top-down): spot subsets of an entity that have their own attributes and give each one a **subclass**.
- **Generalization** (bottom-up): spot attributes shared by several entities and pull them into one **superclass**.

| | Superclass | Subclass |
|---|---|---|
| Holds | Only the **common** attributes | Group-specific attributes |
| Represents | All the objects | The same objects, as a distinct group |

The superclass/subclass relationship is always **1:1**.

Example: VEHICLE (Vehicle_ID, Make, Model, Price) generalizes CAR (Number_of_passengers) and TRUCK (Capacity).

### Constraints
**Superclass participation**
- **Mandatory (total)**: every superclass member belongs to at least one subclass. Drawn as a double line.
- **Optional (partial)**: some members belong to no subclass. Drawn as a single line.

**Disjoint vs overlapping**
- **d (disjoint)**: no member is in two subclasses (a property is either for sale or for rent)
- **o (overlapping)**: a member can be in several (a staff member can be both MANAGER and SALES_REP)

An **indicator attribute** (e.g. `Vehicle_Type`, `Position`) in the superclass says which subclass(es) a row belongs to.

### Why bother
Hierarchies **save space and eliminate NULLs**. One wide STAFF table with Bonus, Sales_Area, Car_Allowance, and Typing_Speed columns ends up mostly empty. Splitting the subclass attributes into their own tables fixes that.

A hierarchy can have **several independent specializations**, e.g. STAFF split by job (manager/sales/assistant, overlapping) and separately by contract (full-time/part-time, disjoint).

## Categorization
A single subclass (a **category**) whose members come from **more than one superclass**. Each category member relates 1:1 to a member of exactly one superclass. Drawn with a union symbol.

Example: PROPERTY OWNER is a category over PERSON and BUSINESS.
- **Total participation**: every superclass member is in the category
- **Partial participation**: some aren't

Contrast with specialization, where there is **one** superclass and **many** subclasses.

## Aggregation
An **"is-part-of"** relationship: one entity is the *whole*, the other is a *part*. It's 1:M (one whole, many parts).

```
STAFF (1,1) --- is part of --- (1,N) BRANCH
```

## Mapping to tables
One table for the superclass, one per subclass. The superclass PK becomes the subclass PK **and** an FK back to the superclass. See [[Logical Database Design]].
