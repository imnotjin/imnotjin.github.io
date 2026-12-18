---
title: Linux Kernel Compilation
tags:
  - school
  - linux
date: 2026-12-18
---

## Why recompile the kernel?
- Support non-standard hardware
- Improve performance or stability for a specific workload
- Change default behavior or features
- Learning, fun, or "because it's there"

**Downsides**: thousands of configuration options, long build times (possibly hours), and it **voids most commercial support**. Not for the faint of heart.

## Steps
1. Get the source
2. Configure it (several thousand choices; start from your current config)
3. Compile
4. Install it and update the **boot loader** (GRUB) to use the new kernel
5. Reboot, keeping the old kernel available as a fallback

## On Ubuntu / Debian (sketch)
```bash
sudo apt install build-essential libncurses-dev flex bison libssl-dev libelf-dev dwarves
apt source linux-image-unsigned-$(uname -r)       # needs deb-src lines enabled
cd linux-*/
cp /boot/config-$(uname -r) .config                # start from the running config
make menuconfig                                    # text UI to change options
make -j"$(nproc)" deb-pkg                          # build .deb packages
sudo dpkg -i ../linux-*.deb
sudo update-grub
sudo reboot
```
- Leave plenty of disk space (tens of GB)
- To choose a kernel at boot, show the GRUB menu: edit `/etc/default/grub` (timeout and menu style) or hold Shift / press Esc during boot

## Usually you don't need to
Many hardware and feature needs can be met by loading a **kernel module** (`modprobe`) or installing a DKMS driver package, with no full rebuild. See [[Linux OS Architecture]].

Help and community: kernelnewbies.org
