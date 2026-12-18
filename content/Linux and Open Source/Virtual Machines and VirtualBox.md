---
title: Virtual Machines and VirtualBox
tags:
  - school
  - infrastructure
date: 2026-12-18
---

## What a virtual machine is
A **hypervisor** emulates an entire computer. The **guest** OS runs inside it and generally can't tell it's virtual. The machine running the hypervisor is the **host**.

| Hypervisor type | Runs on | Examples |
|---|---|---|
| **Type 1** (bare metal) | Directly on hardware | KVM, Xen, VMware ESXi, Hyper-V, Proxmox |
| **Type 2** (hosted) | On top of a normal OS | **VirtualBox**, VMware Workstation, Parallels |

## VirtualBox
### Benefits
- Install other operating systems **without repartitioning** or touching the host OS
- **Snapshots**: restore the same state every time, great for testing and labs
- Run **several VMs at once** to build a multi-node network on one PC

### Limits
- Slower than native because of overhead
- Bounded by the host's RAM and disk

Each VM has its own virtual disks but can use real peripherals (USB, network, optical drives).

### Guest Additions
Extra drivers and tools installed **inside the guest**:
- Smooth mouse movement between guest and host
- Better graphics driver and screen resizing
- **Shared folders** and **shared clipboard**
- Time sync from the host
- Seamless window mode

They can be fiddly to install, and the VM needs a reboot afterward.

## VMs vs containers
| | Virtual machine | Container (Docker, Podman) |
|---|---|---|
| Virtualizes | Hardware: each VM has its own kernel | The OS: containers share the host kernel |
| Size / startup | GBs / minutes | MBs / seconds |
| Isolation | Stronger | Lighter |

## Virtualization clusters
"Build your own cloud":
| Need | Tools |
|---|---|
| Full private cloud | OpenStack, CloudStack |
| Container orchestration | Kubernetes, OpenShift |
| Practical small/medium VM cluster | **Proxmox VE** |

OpenStack and Kubernetes are large and complex. **Proxmox** (based on stock Debian) is much simpler: minimal customization, built-in **Ceph** clustered storage, and high availability plus **live migration** that just work.

Related: [[Linux in the Cloud]]
