---
title: Entity-Relationship Modeling
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

The ER model is the standard **conceptual model** (see [[Three-Schema Architecture]]). It's abstract, easy to read, and captures some constraints. It's built from three things: **entities, attributes, relationships**.

| File system | Relational | Table-speak | ER model |
|---|---|---|---|
| File | Relation | Table | Entity set |
| Record | Tuple | Row | Entity |
| Field | Attribute | Column | Attribute |

## Attributes
A characteristic of an entity (or a relationship). Name them for their specific meaning.

| Type | Meaning | Chen notation |
|---|---|---|
| Simple | Can't be subdivided | Oval |
| Single-valued | One value per entity | Oval |
| **Composite** | Made of components, e.g. Address = Street + City + State + Zip | Oval with sub-ovals |
| **Multivalued** | Many values per entity, e.g. Known Allergies, Phone# | Double oval |
| **Derived** | Computed from other attributes, e.g. Age from DOB | Dashed oval |
| **Key (PK)** | Uniquely identifies the entity | Underlined |

## Entities
- **Entity set/type**: a group of objects with the same properties (rectangle)
- **Entity occurrence**: one uniquely identifiable element
- **Strong (regular) entity**: exists independently
- **Weak entity**: *existence-dependent* on another entity, **and** its PK is partly derived from that entity. Example: DEPENDENT(Emp_Num, Sequence#) depends on EMPLOYEE.

## Relationships
A meaningful association between entity sets, drawn as a diamond with a verb in it ("teaches", "places").

### Four characteristics of every relationship
1. **Connectivity**: the classification, 1:1, 1:M, or M:N
2. **Cardinality**: the (min, max) count of related occurrences, e.g. (0,4)
3. **Participation**: is every occurrence required to take part?
   - **Mandatory**: yes. This is the default if not shown.
   - **Optional**: no. Shown with a small circle, or a min of 0.
4. **Degree**: how many entity sets participate
   - Unary (**recursive**): EMPLOYEE *supervises* EMPLOYEE
   - **Binary**: PROFESSOR *teaches* CLASS
   - **Ternary/N-ary**: DOCTOR *prescribes* TEST for PATIENT

### Reading (min, max) notation
```
PROFESSOR (1,1) --- teaches --- (0,4) CLASS
```
The cardinality sits next to the entity it **counts**. Read it as:
- A PROFESSOR teaches **0 to 4** classes (the 0 means participation is optional for professors)
- A CLASS is taught by **exactly 1** professor

More examples:
- `PROFESSOR (1,1) teaches (0,N) CLASS`: 1:M
- `STUDENT (10,40) takes (1,N) CLASS`: M:N
- `EMPLOYEE (1,1) manages (0,1) DEPARTMENT`: 1:1

You can have **multiple relationships** between the same two entities (EMPLOYEE *works in* DEPARTMENT, EMPLOYEE *manages* DEPARTMENT). Define each one independently.

## Business rules
Statements that define or constrain how an organization operates. They're the raw material for entities and relationships.
- **Definitions/specifications**: describe data structures
- **Assertions**: observations about relationships and activities
- **Constraints**: unconditional; data either follows them or violates them
- **Guidelines**: desired outcomes or warnings
- **Actions**: what happens when a constraint or guideline is violated
- **Triggers**: conditions combined with actions
- **Inferences**: new facts derived from existing data

## Building an ER model
1. Write a general description of the organization's operations
2. Draft an initial model: entities, relationships, cardinality/participation, attributes, PKs, diagram
3. Review it
4. Fold in new details
5. Repeat 3 and 4 until users and designers agree

### Heuristics
- **Nouns that describe sets** become entities
- **Verbs** become relationships
- Look for **implications**: not everything is stated directly
- **State your assumptions** so readers know why you modeled it that way
- Model day-to-day operations, not edge cases. Relationships are **mandatory unless there's support for optional**. Optional relationships and weak entities are rare.

Next: [[Extended ER Modeling]], then [[Logical Database Design]]
