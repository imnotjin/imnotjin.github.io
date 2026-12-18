---
title: Cron Scheduling
tags:
  - school
  - linux
  - devops
date: 2026-12-18
---

**cron** is the standard Linux way to run commands on a schedule.

## Syntax
```
┌ minute (0-59)
│ ┌ hour (0-23)
│ │ ┌ day of month (1-31)
│ │ │ ┌ month (1-12)
│ │ │ │ ┌ day of week (0-7; 0 and 7 are both Sunday)
│ │ │ │ │
* * * * *  command args
```
- `*` any value, `,` a list, `-` a range, `*/n` every n

## Examples
| Schedule | Meaning |
|---|---|
| `* * * * *` | Every minute |
| `0 * * * *` | Every hour, on the hour |
| `59 23 * * *` | 11:59 pm daily |
| `*/15 * * * *` | Every 15 minutes |
| `30 1 * * 7` | 1:30 am on Sundays |
| `0 9-17 * * 1-5` | Hourly during the workday, Monday to Friday |
| `2 3 1 1,4,7,10 *` | 3:02 am on the first day of each quarter |
| `@daily` | Midnight (also `@hourly`, `@weekly`, `@monthly`, `@reboot`) |

Use crontab.guru to translate an expression into plain English.

## Where crontabs live
- Per user: edit with **`crontab -e`** (stored in `/var/spool/cron/crontabs/username`); list with `crontab -l`
- System-wide: `/etc/crontab`, `/etc/cron.d/*` (these include a username field)
- Drop-in script folders: `/etc/cron.hourly`, `.daily`, `.weekly`, `.monthly`

## Gotchas
- The default shell is **`sh`, not bash**
- **Reduced environment**: minimal `PATH`, no `.bashrc`. Use full paths (`/usr/bin/python3`) or set `PATH=` at the top of the crontab.
- No terminal and no stdin
- **A syntax error breaks the whole crontab**. Always edit through `crontab -e`, which checks it.
- Output gets **emailed** to the user. Redirect it: `cmd >> /var/log/job.log 2>&1`
- `%` is special in crontab lines; escape it as `\%` (common with `date +%F`)

## Alternatives
- `at`: run something **once** at a given time
- **systemd timers**: more setup, but you get logging through `journalctl`, dependencies, and catch-up after missed runs
- For anything beyond one machine: workflow schedulers like Apache Airflow, or Kubernetes CronJobs

Related: [[Shell Redirection and Environment Variables]], [[Monitoring and Configuration Management]]
