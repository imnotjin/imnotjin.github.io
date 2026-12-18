---
title: Relational Keys and Integrity
tags:
  - school
  - databases
date: 2026-12-18
---

Integrity rules are restrictions that keep the data accurate.

## Types of integrity
**General rules** (apply to every relational database):
- **Entity integrity**: enforced by the **primary key**. Every row is uniquely identifiable and the PK is never null.
- **Referential integrity**: enforced by **foreign keys**. An FK value must match an existing key value in the referenced table (or be null, if allowed).
- **Attribute (domain) integrity**: every attribute draws its values from exactly one domain of atomic values.

**Specific rules (enterprise constraints)**: business rules for a particular database, like "a professor teaches at most 4 classes."

## Keys
| Key | Definition |
|---|---|
| **Superkey** | Any attribute set that uniquely identifies each tuple (*uniqueness*) |
| **Candidate key (CK)** | A superkey where no proper subset is also unique (*uniqueness + irreducibility*) |
| **Primary key (PK)** | The candidate key chosen to identify tuples |
| **Foreign key (FK)** | Attribute(s) in one relation that match a candidate key of another (or the same) relation |

### Worked example
For `STUDENT(St_Fname, St_Lname, DOB, St_Num, SSN, Drivers_Lic, St_Phone)`:
- `{St_Lname}`: not a superkey (two students named Smith)
- `{St_Lname, St_Fname, SSN}`: superkey, but **not** a CK because `{SSN}` alone works
- `{SSN}`, `{St_Num}`: candidate keys
- `{Drivers_Lic}`: **not** a CK, since some students have no license (null), and a key can't be null
- PK choice: `St_Num` (an internal, stable identifier)

> Rule of thumb: a superkey can carry extra baggage. A candidate key is a superkey with all the baggage stripped off.

### Spotting violations
- A customer row with a `Slsrep_No` that doesn't exist in SALES_REP: **referential integrity violation**
- Two rows with the same PK, or a null PK: **entity integrity violation**

## In SQL
These map directly onto constraints: `PRIMARY KEY`, `FOREIGN KEY ... REFERENCES`, `UNIQUE`, `NOT NULL`, `CHECK`. See [[SQL Constraints]].

Related: [[Relational Model]], [[Functional Dependencies]]
