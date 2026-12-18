---
title: Data, Metadata, and Information
tags:
  - school
  - databases
date: 2026-12-18
---

Three words that get used interchangeably but mean different things.

## Data
Raw facts stored as symbols: text, numbers, images, sound, video. Data is captured **without context**.

`27`, `JAN`, `20260824`: without more detail, we have no idea what any of these represent.

## Metadata
Data *about* data. It describes type, length, format, timeframe, and any other useful characteristic. Good metadata answers not just *what* but also *who, when, where, why, and how*.

## Information
**Information = data + context.** Metadata supplies the context that turns plain facts into something meaningful.

```mermaid
flowchart LR
  D[Data: raw facts] -->|+ metadata / context| I[Information]
```

## Why this matters for databases
A database stores both end-user data **and** metadata (see [[Database Management Systems]]). The metadata lives in the [[System Catalog]], which is how the DBMS knows what every table and column means.

Related: [[Relational Model]]
