---
title: Linux Filesystem Hierarchy
tags:
  - school
  - linux
date: 2026-12-18
---

- **One single tree** starting at `/`. No drive letters.
- Disks and partitions are **mounted** (grafted) onto directories in the tree
- **Case sensitive**: `FileName` and `filename` are different files
- The layout is standardized by the **Filesystem Hierarchy Standard (FHS)**

## Top-level directories
| Path | Contents |
|---|---|
| `/` | Root of the tree |
| `/bin`, `/sbin` | Essential command binaries (sbin: system admin commands) |
| `/boot` | Boot loader files and the kernel |
| `/etc` | **Host-specific configuration** (often `*.conf`) |
| `/home` | Users' home directories |
| `/root` | The root user's home |
| `/lib` | Essential shared libraries and kernel modules |
| `/mnt`, `/media` | Mount points (temporary mounts; removable media) |
| `/opt` | Add-on application packages |
| `/tmp` | Temporary files, may be wiped on reboot |
| `/usr` | The rest of the system: programs, libraries, docs |
| `/var` | **Variable data**: logs, mail, spools, caches |

### Inside /usr
| Path | Contents |
|---|---|
| `/usr/bin` | Most user commands |
| `/usr/sbin` | Non-essential system binaries |
| `/usr/lib` | Libraries |
| `/usr/include` | C header files |
| `/usr/local` | Software you install yourself, outside the package manager |
| `/usr/share` | Architecture-independent data, especially docs (`/usr/share/doc`) |
| `/usr/src` | Source code (e.g. kernel source) |

> On many modern distros `/bin`, `/sbin`, and `/lib` are now just symlinks into `/usr` (the "usrmerge").

## "Everything is a file"
A core Unix idea: things that aren't really files still show up as files.

| Path | What it is |
|---|---|
| `/dev` | **Device files**: connection points to drivers (disks, terminals, USB...) |
| `/proc` | Virtual directory of **kernel and process info** (`/proc/cpuinfo`, `/proc/partitions`, `/proc/<pid>/`) |
| `/sys` | Like `/proc` but focused on devices |
| `/run` | RAM-backed runtime state: PID files, locks |

### Disk device names
| Device | Meaning |
|---|---|
| `/dev/sda` | First disk, whole drive |
| `/dev/sda1` | First disk, partition 1 |
| `/dev/sdb3` | Second disk, partition 3 |
| `/dev/sr0` | First optical drive (often aliased `/dev/cdrom`) |
| `/dev/nvme0n1p1` | First NVMe drive, partition 1 (modern SSDs) |

Related: [[Linux Command Line Basics]], [[Linux System Administration]]
