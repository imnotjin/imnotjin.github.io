---
title: Embedded Linux and Other Platforms
tags:
  - school
  - linux
date: 2026-12-18
---

Linux started on Intel x86 PCs but now runs on almost every kind of processor.

## Non-x86 CPUs
**Historical**: Motorola 68000 (early Macs, Amiga, Atari ST, NeXT), DEC Alpha, MIPS (SGI), PowerPC (Macs 1994 to 2006), Sun SPARC

**Current**
| Architecture | Where |
|---|---|
| **ARM** | Most phones and IoT devices, Raspberry Pi, many Chromebooks, Apple Silicon Macs (via Asahi Linux), cloud servers (AWS Graviton) |
| IBM Power | IBM servers |
| IBM Z (s390x) | **Mainframes** |
| SPARC | Oracle/Sun servers |
| RISC-V | Open instruction set, growing fast in embedded |

## Embedded devices
Linux runs inside a lot of things people don't think of as computers:
- **Phones and tablets**: Android, Kindle Fire
- **Smart TVs** and streaming sticks (Roku, Chromecast)
- **Routers** and wireless access points (OpenWrt)
- **NAS boxes** (Synology), network cameras
- E-readers, smartwatches, LEGO Mindstorms
- Cars, industrial controllers, medical devices
- **Raspberry Pi** and other hobby boards

Why it fits: free, portable, highly configurable, and it can be stripped down to a tiny footprint.

Building custom embedded Linux: the **Yocto Project**, Buildroot.

Resources: eLinux Wiki, "Awesome Embedded Linux" lists.

Related: [[What is Linux]], [[Linux Distributions]]
