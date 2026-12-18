---
title: Linux Distributions
tags:
  - school
  - linux
date: 2026-12-18
---

A **distribution (distro)** is the Linux kernel plus everything else needed for a working system:
- an installer
- device drivers and modules
- preselected software: utilities, servers, editors, compilers, libraries
- a **package management system** ([[Linux Package Management]])
- specific default configuration for all of it

Distrowatch lists hundreds, but only around ten are major. Many are built for a particular focus: beginners, privacy, tiny size, rescue disks, servers, desktops, clusters, firewalls, education, specific hardware.

## How to choose
1. Which one has the **features** your workload needs?
2. What **support** (paid, community, in-house skills) is available?

Skills transfer about 95% between distros, so the choice matters less than it seems.

## The two big families
| | Red Hat family | Debian family |
|---|---|---|
| Package format | `.rpm` | `.deb` |
| Tools | `rpm`, `yum` / `dnf` | `dpkg`, `apt` |
| Members | RHEL, Fedora, CentOS Stream, Rocky, AlmaLinux, Oracle Linux | Debian, Ubuntu, Linux Mint, Kali |

## Commercial
**Red Hat Enterprise Linux (RHEL)**
- First commercial success; still the biggest enterprise mindshare
- Created RPM; strong support from enterprise software vendors (Oracle, SAP, SAS, IBM)
- Full stack: application servers, clustering, directory services
- Free developer subscription

**SUSE**: strong in Europe; changed owners several times.

## Non-commercial
**Debian**
- Extremely stable, infrequent releases; base for around 200 derivatives
- Excellent package management (`apt`), huge repositories, many mirrors
- No non-free software by default; its Free Software Guidelines inspired the Open Source Definition
- Always three branches: **stable**, **testing**, **unstable** (unstable is always called *sid*); release codenames come from Toy Story characters

**Ubuntu**
- Debian-based, sponsored by Canonical; "Linux for human beings"
- Version = **year.month** (24.04 = April 2024), plus an alliterative codename (Noble Numbat)
- Releases every **6 months**; every **2 years** an **LTS** release with 5 years of standard support
- Official flavors: Kubuntu (KDE), Xubuntu (Xfce), Ubuntu Studio, Edubuntu

| Distro | Notes |
|---|---|
| **Fedora** | Red Hat's community distro, newer software; not the same as RHEL |
| **CentOS** | Was a free rebuild of RHEL, great for testing; Red Hat replaced it with CentOS Stream. Alternatives: **Rocky**, **AlmaLinux**, Oracle Linux |
| **Arch** | **Rolling release**, minimal, for experienced users; superb wiki |
| **Gentoo** | Compiles everything from source; very customizable |
| **Slackware** | Oldest still-maintained distro (1993); minimal and stable |
| **Linux Mint** | Ubuntu-based, traditional desktop, beginner-friendly |

> **Point release vs rolling release**: point releases (Ubuntu, RHEL) freeze versions and ship big upgrades periodically. Rolling releases (Arch) update continuously.

## Building your own distro
- The hard way: **Linux From Scratch**
- Easier: remaster an existing one (Cubic for Ubuntu, Debian Live, Fedora LiveCD tools)
- Embedded devices: the **Yocto Project**
- The real difficulty isn't the ISO; it's maintaining repositories, build systems, hosting, and a user community

Related: [[What is Linux]]
