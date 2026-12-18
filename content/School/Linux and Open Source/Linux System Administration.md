---
title: Linux System Administration
tags:
  - school
  - linux
  - devops
date: 2026-12-18
---

Details vary by distribution, but the basics are shared.

## Root and privileges
The administrative account is **root** (prompt `#`).

| | `su` | `sudo` |
|---|---|---|
| Does | Switches to another user (root by default) | Runs one command as root |
| Asks for | **Root's** password | **Your own** password |
| Logging | Little | Every command logged |

- Ubuntu **locks the root account** by default; you use `sudo`
- Best practice: don't log in as root, and drop privileges as soon as you're done
- `sudo -i` gives a root shell when you really need one

## Init systems and services
The init system starts services at boot. Three have been common:
| Init | Where |
|---|---|
| **systemd** | RHEL 7+, Ubuntu 15.04+, most current distros |
| Upstart | Ubuntu 9.10 to 14.10, RHEL 6 |
| SysV init | Older Unix and Linux |

`service name start|stop|status` works on all three.

### systemd quick reference
```bash
systemctl list-unit-files --type=service      # all services, enabled or not
systemctl --type=service --state=running      # what's running now
systemctl status nginx                        # status and recent log lines
sudo systemctl start|stop|restart nginx       # control it right now
sudo systemctl enable|disable nginx           # control it at boot
sudo systemctl mask nginx                     # make it impossible to start
journalctl -u nginx -f                        # follow its logs
```

## Other admin areas
| Area | Commands / locations |
|---|---|
| **Filesystems** | `mount`, `umount`, `df -h` (free space), `du -sh dir`, `fsck` (repair), `/etc/fstab` |
| **Networking** | `ip addr`, `ip route`, `ping`, `ss -tulpn` (or the older `netstat -an`) |
| **Configuration** | Files in `/etc`, often `*.conf` |
| **Logs** | `/var/log/` (`syslog` on Ubuntu, `messages` on Red Hat), `journalctl` |
| **Processes** | `ps aux`, `top`/`htop`, `kill PID` |
| **Software** | [[Linux Package Management]] |
| **Scheduled jobs** | `cron`, `at`, systemd timers ([[Cron Scheduling]]) |

## Documentation
- Distro docs: Ubuntu Help/Wiki, Debian docs, Red Hat docs, Arch Wiki (useful even if you don't use Arch)
- DigitalOcean tutorials, HowtoForge
- Book: *The Linux Command Line* (William Shotts), free online

Related: [[Linux Security Hardening]], [[Linux Filesystem Hierarchy]]
