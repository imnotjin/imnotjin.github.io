---
title: Logical Database Design
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

Translating a **conceptual model** ([[Entity-Relationship Modeling|ERD]]) into an **internal/logical model**: well-defined tables in the format the DBMS expects, plus the documents that act as an implementation blueprint.

| Conceptual model | Logical model |
|---|---|
| Aims for simplicity | Aims for implementability |
| M:N and n-ary relationships are fine | Must be resolved into tables |
| Composite and multivalued attributes are fine | Must be flattened |
| No foreign keys yet | Every relationship becomes an FK |

## Step 1: Clean up the ERD
### Complex relationships
Turn every **n-ary** (and M:N) relationship into a **composite entity**. Example: STAFF/RENTER/PROPERTY *leases* becomes a LEASE entity with three 1:M relationships.

### Fan trap
Two or more **1:M relationships fan out from the same entity**, and you can't answer a question that spans them.

> RENTAL AGREEMENT (M) to VEHICLE (1) to FAULT REPORT (M). Which rental agreement does fault report F46 belong to? You can't tell.

**Fix:** add a direct relationship (RENTAL AGREEMENT *related to* FAULT REPORT).

### Chasm trap
The model **suggests** a path between entities, but an **optional participation** breaks it for some instances.

> BRANCH assigns CAR, CAR is used by STAFF (optional). Staff with no car have no path back to a branch, so "which branch does S34 work at?" has no answer.

**Fix:** add the missing relationship (BRANCH *employs* STAFF).

## Step 2: Map to tables
Notation: `TABLE(PK attributes underlined, FK attributes marked with @)`

### Entities and attributes
- Each entity becomes a table (strong and weak alike; a weak entity's PK includes the owner's PK)
- **Simple** attributes map directly
- **Composite** attributes: keep only the simple components (Street, City, State, Zip)
- **Multivalued** attributes, two options:
  1. One column per value (`Trim_color`, `Body_color`, `Top_color`). Only works for a small, fixed set.
  2. A **new table**: `COLOR(ID_num@, Section, Name)`. Usually the better choice.
- **Derived** attributes: usually dropped and calculated in queries

### Relationships
| Relationship | Rule |
|---|---|
| **1:1** | PK of either side goes into the other as an FK (pick the side that avoids nulls) |
| **1:M** | PK of the "1" side becomes an FK **on the "many" side**. Always. |
| **M:N** | New table whose PK is the two FKs combined, plus any relationship attributes |
| Relationship with attributes | Attributes go in the table holding the FK |
| **N-ary** | New composite table with an FK to each participant |
| **Recursive 1:1 / 1:M** | FK in the **same table** (`Emp_Manager@`, `Emp_Spouse@`) |
| **Recursive M:N** | New table with two FKs to the same table (`PREREQUISITE(Crs_Code@, Pre_Req@)`) |
| **Superclass/subclass** | One table each; subclass PK = superclass PK, also an FK |

### Example (bookstore)
```
PUBLISHER (Publisher_Code, Publisher_Name, Publisher_City)
BOOK      (Book_Code, Title, Price, Type, Paperback, Publisher_Code@)
AUTHOR    (Author_Num, Author_Last, Author_First)
WROTE     (Author_Num@, Book_Code@, Sequence)        -- M:N
BRANCH    (Branch_Num, Branch_Name, Branch_Location, Num_Employees)
INVENTORY (Branch_Num@, Book_Code@, On_Hand)         -- M:N with attribute
```

## Step 3: Document it
### Data dictionary
For each table and column: name, description, data type and size, domain, PK/FK flags, referenced table, constraints (NOT NULL, DEFAULT, allowed values).

### User-to-entity matrix
Which user roles **R**ead or **W**rite which entities. This feeds security and [[SQL Views]].

## What logical design produces
- An expanded description and a revised ERD
- The database schema
- Integrity constraints
- A data dictionary
- Planning matrices
- Definitions of other objects: indexes, views, users, roles

Next step: check the tables with [[Normalization]].
