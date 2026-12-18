---
title: Relational Model
tags:
  - school
  - databases
date: 2026-12-18
---

Introduced by **E. F. Codd** in the 1970s. It covers three aspects of data:
1. **Structure**: relations, shown as tables
2. **Integrity**: rules that keep data correct (see [[Relational Keys and Integrity]])
3. **Manipulation**: operations on relations (see [[Relational Algebra]])

## The math behind it
The **Cartesian product** of sets D1 x D2 is every ordered pair (d1, d2) with d1 from D1 and d2 from D2.

```
D1 = {a, b}, D2 = {1, 3, 5}
D1 x D2 = {(a,1), (a,3), (a,5), (b,1), (b,3), (b,5)}
```

**Any subset of a Cartesian product is a relation.** You can define one with a selection condition:

```
R = {(x, y) | x in D1, y in D2, y = 1} = {(a,1), (b,1)}
```

This generalizes to n sets, so a relation is a set of n-tuples whose values come from specified sets called **domains**.

## Terminology
| Formal | Table-speak | Meaning |
|---|---|---|
| Relation | Table | A set of tuples |
| Tuple | Row | One record |
| Attribute | Column | A named characteristic |
| Domain | | The set of allowed values for an attribute |
| Degree | # columns | Number of attributes |
| Cardinality | # rows | Number of tuples |

Relations can be read as tables as long as there are underlying domains, each column maps to exactly one domain, and each row is a tuple.

## Properties of a relation
- Each relation name is unique in the database
- **No duplicate tuples**
- Row order doesn't matter
- Each attribute name is unique within the relation
- Column order doesn't matter (in theory)
- Values in a column come from one domain and are **atomic/scalar**

The last property is the basis of [[Normalization|1NF]].

## Schema vs instance
- **Relation schema**: a named relation with its attributes and their domains, written like `STUDENT(St_Num, St_Lname, St_Fname, DOB)`
- **Database schema**: the collection of relation schemas
- **Relational database (instance)**: the current values of the relations

Related: [[Database Management Systems]], [[Entity-Relationship Modeling]]
