---
title: Network Security Tools
tags:
  - school
  - security
date: 2026-12-18
---

Linux is both a target to secure and a platform for security work. The classic open source toolkit:

| Tool | Category | Does |
|---|---|---|
| **Wireshark** (and `tcpdump`) | Packet analyzer ("sniffer") | Captures and decodes network traffic |
| **nmap** | Network scanner | Finds hosts and **open ports**, guesses services and OS; has stealthy scan modes |
| **Nessus** / **OpenVAS** | Vulnerability scanner | Goes beyond open ports: identifies **what's listening** and its known vulnerabilities. OpenVAS is the open fork after Nessus went closed in 2005. |
| **Snort** / Suricata | **IDS** (intrusion detection) | Watches traffic for attacks in progress, based on signatures |
| **ntop** | Traffic monitoring | Shows who's using the bandwidth |

> Only scan networks and systems you own or have written permission to test.

```bash
nmap -sV 192.168.1.0/24        # discover hosts and service versions on your LAN
sudo tcpdump -i eth0 port 53   # watch DNS traffic
```

## Linux as network infrastructure
| Role | Open source options |
|---|---|
| Firewall | nftables/iptables, IPFire, OPNsense (BSD-based) |
| Router | VyOS, plain Linux routing |
| NAT / IP masquerading | Built into the kernel |
| Load balancer | HAProxy, LVS, nginx |
| Proxy | Squid, nginx, HAProxy |
| Content filtering / antivirus | Squid, Privoxy, ClamAV |
| DNS | BIND, PowerDNS |

## Security-focused distributions
- **Kali Linux**: penetration testing and forensics
- **Tails**: privacy and anonymity, boots from USB, leaves no trace
- **Network Security Toolkit (NST)**: traffic analysis
- **Metasploitable**: **intentionally vulnerable**, for practicing in a lab. Never expose it to a real network.

Related: [[Linux Security Hardening]]
