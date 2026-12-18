---
title: Database Management Systems
tags:
  - school
  - databases
date: 2026-12-18
---

## Before databases: file systems
Each department kept its own files plus its own programs to manage and report on them.

Terminology from that era:
- **Field**: a named piece of data
- **Record**: related fields describing one entity (person, place, event, thing)
- **File**: a collection of related records

### Problems with file systems
- **Data redundancy**: the same data repeated across files, which leads to *anomalies* (inconsistent data). Example: a sales rep's phone number stored in both the CUSTOMER and SALES_REP files, and the two copies disagree.
- **Structural dependence**: changing a file's structure means changing every program that uses it.
- **Data dependence**: changing a data characteristic (type, format) means changing every program that accesses it.
- **Weak security and privacy**: hard to control access and sharing.

The fix: **integrated data management**, with all data in one database managed by one piece of software.

## Database and DBMS
- **Database**: a shared, integrated structure that stores end-user data **and** [[Data Metadata and Information|metadata]].
- **DBMS**: software that lets users define, create, and maintain a database, and that controls access to it.

### What the database approach buys you
- An integrated view of the organization's operations
- Better access to data, plus better consistency and sharing
- A query language for ad hoc questions (SQL)
- Room for the database to evolve without breaking everything

## Data models
A **data model** is a set of logical constructs for representing data structures and their relationships.
- **Conceptual models** show the logical nature of the data, e.g. the [[Entity-Relationship Modeling|ER model]].
- **Implementation models** show how data is represented in a DBMS: hierarchical, network, **relational**, and others.

Binary relationship types show up in every model: **1:1**, **1:M**, **M:N**.

### Relational model trade-offs
| Pros | Cons |
|---|---|
| Easier design, implementation, and use | Hardware and software overhead |
| Data and structural independence | Bad design is easy to do |
| Powerful ad hoc queries (SQL) | Can create "islands of information" |

See [[Relational Model]].
