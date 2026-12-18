---
title: Monitoring and Configuration Management
tags:
  - school
  - devops
  - infrastructure
date: 2026-12-18
---

Two common ways Linux tooling enters an organization: watching systems, and keeping them configured consistently.

## System and network monitoring
| Tool | Type |
|---|---|
| **Nagios** / Icinga | Monitoring and **alerting** (is it up? is the disk full?) |
| **Zabbix** | Monitoring and alerting, with built-in graphs |
| **Munin** | Graphing and **trending** of CPU, disk, memory |
| **Netdata** | Real-time graphs at 1-second resolution |
| **Prometheus + Grafana** | Modern metrics collection and dashboards; more setup effort |
| Graphite | Time series metrics storage and graphing |

Hosted services (UptimeRobot and others) save you from running the monitor yourself, and they watch from **outside** your network.

**Alerting** tells you something is broken now; **trending** shows it's about to break (a disk filling up over weeks).

## Configuration management
Instead of writing a script of steps, you **declare the desired state** ("nginx installed, this config file present, service running"). The tool figures out what to change to get there and keep it there.

- **Idempotent**: running it again changes nothing if the system is already correct. Shell scripts usually aren't, so running them twice can break things.
- This is **Infrastructure as Code (IaC)**: configuration lives in version control, gets reviewed, and is reproducible

| Tool | Notes |
|---|---|
| **Ansible** | Agentless (connects over SSH), YAML playbooks; easiest to start with |
| **Puppet** | Agent-based, its own declarative language |
| **Chef** | Agent-based, Ruby DSL |
| **Salt** | Agent-based, fast, YAML |

```yaml
# Ansible: make sure nginx is installed and running
- hosts: web
  become: true
  tasks:
    - apt: { name: nginx, state: present }
    - service: { name: nginx, state: started, enabled: true }
```

For provisioning the infrastructure itself (VMs, networks, cloud resources) rather than configuring it, tools like **Terraform** fill the same IaC role.

Related: [[Cron Scheduling]], [[Linux System Administration]]
