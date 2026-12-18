---
title: Linux Security Hardening
tags:
  - school
  - linux
  - security
date: 2026-12-18
---

Standard Unix security principles apply to Linux.

## Checklist
1. **Uninstall or disable** services you don't absolutely need
2. Run a **host firewall**
3. **Restrict services by source IP** where possible
4. **Don't run services as root**
5. Use **security subsystems** that limit what processes can do
6. Use **encrypted protocols**
7. Strong, non-guessable passwords and **multi-factor authentication**
8. **Keep patches up to date**
9. Follow vulnerability **mailing lists**
10. Careful user behavior
11. **Scan** for vulnerabilities and unauthorized changes
12. **Monitor logs**

## 1. What's running, and what is it?
```bash
ps auxf                       # process tree
dpkg -S /path/to/file         # which package owns this file (Debian/Ubuntu)
dnf provides /path/to/file    # same on Red Hat
systemctl --type=service --state=running
sudo systemctl disable --now servicename    # stop now and at boot
sudo systemctl mask servicename             # make it un-startable
```
See [[Linux System Administration]] for systemd.

## 2. What's listening on the network?
**Externally reachable network services** are the biggest concern.
```bash
sudo ss -tulpn          # modern
sudo netstat -anptu     # older equivalent
```
Worry about entries in **LISTEN** state (or any UDP socket) bound to an externally reachable address:

| Local address | Means | Reachable from outside? |
|---|---|---|
| `0.0.0.0` | All IPv4 addresses | **Yes** |
| `::` | All IPv6 addresses | **Yes** |
| A specific IP | Just that interface | **Yes** (on that network) |
| `127.0.0.1` | IPv4 loopback | No |
| `::1` | IPv6 loopback | No |

Example: MySQL on `0.0.0.0:3306` is exposed to the network. If only local apps use it, bind it to `127.0.0.1`.

## 3. Host firewall
- The kernel firewall is **nftables** (successor to iptables)
- Use a friendlier front end, because raw rules are easy to get wrong: **ufw** (Ubuntu), **firewalld** (Red Hat), or a GUI
- **Default deny**: block every port not explicitly needed
- Restrict by source IP when a service must be reachable

```bash
sudo ufw default deny incoming
sudo ufw allow from 192.168.1.0/24 to any port 22
sudo ufw enable
```

## 4. Least privilege
- Run services as dedicated unprivileged users
- **chroot** jails restrict a process to a subtree of the filesystem
- **Mandatory access control**: **AppArmor** (Ubuntu, SUSE) and **SELinux** (Red Hat) restrict what each program can touch, even if it's running as root
- Containers and systemd sandboxing options are modern relatives

## 5. Encryption
`ssh`/`scp`/`sftp`/`https` instead of plaintext `telnet`/`ftp`/`http`.

## 6. Patching
```bash
sudo apt update && sudo apt upgrade
sudo dnf upgrade
```
Turn on automatic security updates: `unattended-upgrades` (Ubuntu), `dnf-automatic` (Red Hat).

## 7. Awareness and user behavior
- Subscribe to security announcements: your distro's list, plus SANS NewsBites and @RISK
- Don't work as root; release `sudo`/`su` quickly
- Be wary of attachments, links, and anything asking for elevated privileges

## 8. Detection
| Type | Tools |
|---|---|
| Vulnerability scanning | OpenVAS, Nessus |
| Host intrusion detection / file integrity | OSSEC, AIDE |
| Log monitoring | `/var/log/syslog`, `/var/log/messages`, `/var/log/auth.log`, `journalctl` |
| All-in-one | **Wazuh** (combines the three) |

## 9. Benchmarks and audits
- Tools: **Lynis**, **OpenSCAP**
- Guides: **CIS Benchmarks**, **DISA STIGs**

Related: [[Network Security Tools]]
