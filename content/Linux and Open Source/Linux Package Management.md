---
title: Linux Package Management
tags:
  - school
  - linux
date: 2026-12-18
---

## The old way: compile from source
Unix systems are similar but not identical, so software was traditionally shipped as **source code** for each admin to build.

1. Download the archive
2. Decompress it and extract the files
3. Read the build and install instructions (`README`, `INSTALL`)
4. Install prerequisites (libraries, headers)
5. Configure for this system: `./configure`, or edit the Makefile
6. Compile: `make`
7. Fix problems, go back to step 3 as needed
8. Install (`sudo make install`, usually into `/usr/local`) and test

Tedious and error-prone. Package managers exist to avoid it.

### Archive formats
| Tool | Does | Example |
|---|---|---|
| `tar` | **Bundles** files, no compression | `tar cvf out.tar files` (create), `tar tvf f.tar` (list), `tar xvf f.tar` (extract) |
| `gzip` / `bzip2` | **Compress** one file | `gzip -d f.gz`, `bzip2 -d f.bz2` |
| `zip` | Bundles **and** compresses | `unzip f.zip` |

Most common: `.tar.gz` / `.tgz`. `tar xzvf file.tar.gz` extracts and decompresses in one step.

## Package managers
A package bundles executables, libraries, docs, and pre/post-install scripts into one unit, so install, removal, and listing are easy.

### Low-level vs high-level tools
| | Red Hat family | Debian family |
|---|---|---|
| Format | `.rpm` | `.deb` |
| **Low level**: one file, **no dependency resolution** | `rpm` | `dpkg` |
| **High level**: repositories **and** dependencies | `yum`, **`dnf`** (RHEL 8+) | **`apt`** |

Low-level tools want the **full filename** for a package file (`pkg-1.2-3.x86_64.rpm`) and the **base name** for an installed package (`pkg`).

### rpm and dpkg
| Task | rpm | dpkg |
|---|---|---|
| List installed | `rpm -qa` | `dpkg -l` |
| Package details | `rpm -qi pkg` | `dpkg -s pkg` |
| Files in a package | `rpm -ql pkg` | `dpkg -L pkg` |
| Which package owns a file | `rpm -qf /path` | `dpkg -S /path` |
| Install a file | `rpm -i pkg.rpm` | `dpkg -i pkg.deb` |
| Remove | `rpm -e pkg` | `dpkg -r pkg` |

### dnf/yum and apt
| Task | dnf / yum | apt |
|---|---|---|
| Refresh package lists | (automatic) | `sudo apt update` |
| Search | `dnf search word` | `apt search word` |
| Info and dependencies | `dnf info pkg` | `apt show pkg` |
| Install with dependencies | `sudo dnf install pkg` | `sudo apt install pkg` |
| Remove | `sudo dnf remove pkg` | `sudo apt remove pkg` |
| Upgrade everything | `sudo dnf upgrade` | `sudo apt upgrade` |
| Groups / bundles | `dnf groupinstall` | `tasksel` (e.g. lamp-server) |

> `apt update` refreshes the **list** of available packages; `apt upgrade` actually **installs** newer versions. Run update first.

RHEL 8+ adds **AppStreams and modules** for running specific versions of tools like Python or Node.

### Where packages come from
- The distro's official repositories and mirrors
- Third-party repos: **EPEL** and RPM Fusion (Red Hat side), **PPAs** on Launchpad (Ubuntu)
- Source packages: `apt source pkg` or `yumdownloader --source pkg`

## Universal formats
| Format | Notes |
|---|---|
| **Snap** (Canonical) | Bundles its own dependencies, auto-updates; uses more disk and RAM, clutters `mount`/`df` output |
| **Flatpak** | Similar, desktop-focused, sandboxed |
| **AppImage** | One portable executable file |

Being self-contained also means a snap with a vulnerable bundled library stays vulnerable until **its maintainer** updates it.

## Other distros and ecosystems
- Arch: `pacman`. Gentoo: `portage` (builds from source, from BSD ports)
- Languages: `pip` (Python), `npm` (JavaScript), `cargo` (Rust), CPAN (Perl)
- Other OSes: Homebrew (macOS), winget, Chocolatey, Scoop (Windows)

## GUI tools
Ubuntu App Center, GNOME Software, Synaptic (advanced, Ubuntu).

Related: [[Linux Distributions]], [[Linux System Administration]]
