---
title: Linux in the Cloud
tags:
  - school
  - linux
  - infrastructure
date: 2026-12-18
---

## What "the cloud" means
Hosted services (storage, VMs, web apps, IoT backends, and so on) that usually offer:
- **Self-service, on-demand** provisioning
- Control through a **web console and API**
- **Elasticity**: scale up and down quickly
- **Pay per use**

Deployment can be **public**, **private**, or **hybrid**.

### Why organizations use it
- Speed and ease of getting started
- **No capital expense** for data centers, hardware, or staff
- Scale quickly in either direction
- Infrastructure management and physical security become someone else's problem

### Service models (standard terms)
| Model | You manage | Example |
|---|---|---|
| **IaaS** | OS and up | AWS EC2 VMs |
| **PaaS** | Your app and data | Heroku, Elastic Beanstalk |
| **SaaS** | Just using it | Gmail, Salesforce |

## Linux's role
**For providers**
- Bare-metal OS hosting the VMs and services
- Hypervisors: **KVM**, **Xen**
- Orchestration: OpenStack, **Kubernetes**
- Chosen for customizability, performance, and **no license cost**

**For customers**
- The OS inside rented VMs, typically Ubuntu or RHEL-family
- Used to serve customers or for internal dev, test, QA, and corporate apps

## AWS
- The largest cloud provider, with hundreds of services
- Instance types range widely in CPU, memory, and cost
- **AWS Marketplace** and prebuilt stacks (Bitnami, TurnKey Linux) deploy ready-to-run apps in minutes

Related: [[Virtual Machines and VirtualBox]]
