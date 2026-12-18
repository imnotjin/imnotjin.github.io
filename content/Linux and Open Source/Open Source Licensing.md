---
title: Open Source Licensing
tags:
  - school
  - open-source
date: 2026-12-18
---

> Notes from a class, not legal advice.

## It starts with copyright
Open source licenses are built on **copyright law** (US examples here).
- The creator automatically gets near-exclusive rights
- Everyone else has only narrow **fair use** rights: reporting, review, criticism, scholarship, parody, format or time shifting, archival backup
- Penalties for criminal infringement can be severe (up to 5 years and $250,000 under 18 U.S.C. § 2319)

So by default, **nobody can copy, modify, or redistribute your code**. If you want to *allow* or even *require* sharing, you have to grant those rights explicitly. That's what an open source license does.

## Why so many licenses?
Different goals:
- Must derivative works use the **same license** (must improvements be given back)?
- What counts as a **derivative work**?
- How is source distributed, to whom, and at what price?
- Notice and attribution requirements (some old licenses had an **advertising clause**)

## Copyleft vs permissive
| | **Copyleft** | **Permissive** |
|---|---|---|
| Idea | Use copyright to **require** sharing | Allow almost anything, keep attribution |
| Derived works | Must stay under the same license | Can become closed source |
| Examples | GPL, LGPL, AGPL | MIT, BSD, Apache 2.0 |

## GPL (GNU General Public License)
Used by the Linux kernel, the GNU Project, and many others. Designed to force contributions back into the community.

> **If you distribute a GPL'd work, verbatim or modified, you must distribute it under the GPL, which means making the source available.**

- The GPL is a **license, not a contract**: it grants permission to do things that would otherwise be copyright infringement
- **Copyleft**: using copyright law to require sharing instead of prohibiting it
- The obligation is triggered by **distribution**. Using or modifying GPL code purely in-house requires nothing.
- Combining GPL code with code under an incompatible license can be impossible

### Versions
| | GPL v2 (1991) | GPL v3 (2007) |
|---|---|---|
| Users | Most GPL software, **including the Linux kernel** | GNU Project software and others |
| Adds | | Protections against **Tivoization** (locking hardware so modified code can't run), patent clauses, DRM provisions |

Many projects say "v2 **or any later version**." The Linux kernel is **GPLv2 only**.

## Other common licenses
- **LGPL**: lets **libraries** be linked from non-GPL programs
- **MIT**: very short and generous; can be used in commercial closed products
- **BSD**: similar to MIT, different wording. Old 4-clause versions had the advertising clause.
- **Dual licensing**: the copyright owner can offer the same code under several licenses (MySQL, Qt). See [[Open Source Business Models]].

## Licenses for non-code
Code licenses fit documentation and media poorly. Alternatives:
- **Creative Commons**: pick from attribution, share-alike, non-commercial, no-derivatives (e.g. CC BY-SA)
- **GNU FDL**: for documentation
- Wikipedia uses both CC BY-SA and the GFDL

## Enforcement
- Only the copyright holder (or their agent) can sue
- Most cases settle out of court
- Organizations: Software Freedom Conservancy, Software Freedom Law Center

## Common GPL misconceptions
- **"Using GPL software infects my code."** Only if you **distribute** a derived work. In-house use is fine.
- Code can be architected so new parts live in a separate, unreleased module
- Compiling with a GPL compiler (GCC) doesn't put your program under the GPL

Choosing a license for your own project: choosealicense.com, tldrlegal.com.
