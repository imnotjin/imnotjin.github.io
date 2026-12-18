---
title: Linux OS Architecture
tags:
  - school
  - linux
date: 2026-12-18
---

## Behind the scenes
### Kernel
A **monolithic** single program that controls hardware and resources: CPU scheduling, memory, devices, filesystems, networking.
- Lives at `/boot/vmlinuz-<version>`
- Check the running version: `uname -r`

### Kernel modules
Pieces of the kernel that aren't compiled in and get **loaded on demand**, at boot or even while the system runs.
- **Device drivers** for specific hardware
- Non-hardware "drivers" too: filesystems, network protocols
- Live in `/lib/modules/<kernel version>/kernel`
- Basic drivers are compiled in; the rest are modules

```bash
lsmod                 # list loaded modules
sudo modprobe name    # load a module (and its dependencies)
sudo rmmod name       # unload
```

### Libraries
Precompiled sets of functions shared by many programs (`/lib`, `/usr/lib`).
```bash
ldd /bin/ls           # which shared libraries a program uses
strace ls             # trace the system calls a program makes
```

## Things you interact with
- **Processes**: running programs, separate from the kernel. `top`, `ps aux` (or `ps -ef`)
- **Software packages**: applications and files bundled to install as a unit ([[Linux Package Management]])
- **The shell**: the command line ([[Shell Redirection and Environment Variables]])
- **Optional graphical environment**:
  - **X Window System** (or its successor, **Wayland**): base graphics such as pixels, lines, fonts
  - **Desktop environment** (GNOME, KDE, Xfce...): consistent look and feel, window manager, apps, icons, frameworks

```mermaid
flowchart TB
  U[User] --> S[Shell / Desktop environment]
  S --> P[Processes and applications]
  P --> L[Libraries]
  L --> K[Kernel + modules]
  K --> H[Hardware]
```

Unlike Windows, the GUI is **optional**. Most servers run without one.

Related: [[Linux Filesystem Hierarchy]], [[Linux Kernel Compilation]]
