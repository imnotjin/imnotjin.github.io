---
title: Three-Schema Architecture
tags:
  - school
  - databases
  - data-modeling
date: 2026-12-18
---

ANSI's way of separating levels of abstraction in a database. Each level hides the details of the one below it.

| Level | Abstraction | What it is |
|---|---|---|
| **External** | Highest (per user) | One user's view: a subset of the conceptual or internal model |
| **Conceptual** | High | An abstract view of all the data. Hardware and software independent. Usually an [[Entity-Relationship Modeling|ER diagram]] |
| **Internal** | Medium | The database as one specific DBMS sees it (tables, keys). See [[Logical Database Design]] |
| **Physical** | Low | Storage devices, access methods, file layouts. Hardware and software dependent |

```mermaid
flowchart TB
  E1[External view A] --> C
  E2[External view B] --> C
  C[Conceptual model] --> I[Internal model]
  I --> P[Physical model]
```

## Why it matters
The separation is what gives the relational model **data independence**: you can change storage (physical) without rewriting queries, or add a user view without touching the conceptual model.

External views map naturally to [[SQL Views]] in practice.

Related: [[Database Management Systems]]
