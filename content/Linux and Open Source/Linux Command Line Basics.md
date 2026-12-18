---
title: Linux Command Line Basics
tags:
  - school
  - linux
  - shell
date: 2026-12-18
---

## Files and directories
| Task | Commands |
|---|---|
| Where am I / move around | `pwd`, `cd dir`, `cd ..`, `cd ~` |
| List | `ls`, `ls -a` (hidden), `ls -l` (details), `ls -t` (by time) |
| Make / remove directory | `mkdir dir`, `rmdir dir` (empty only) |
| Copy / move / delete | `cp src dst`, `mv src dst`, `rm file`, `rm -r dir` |
| Show a file | `cat`, `less` (or `more`), `head`, `tail`, `tail -f` (follow a log) |
| Symbolic link | `ln -s target linkname` |
| Search text | `grep pattern file`, `-i` (ignore case), `-v` (invert), `-r` (recursive) |
| Find files | `find / -name '*.conf'`, `locate name` (uses a prebuilt index) |

## Users, groups, permissions
| Task | Commands |
|---|---|
| Who am I | `id`, `whoami` |
| Switch user / run as root | `su`, `sudo cmd` ([[Linux System Administration]]) |
| User accounts | `/etc/passwd` |
| Change permissions | `chmod 755 file`, `chmod u+x file`, `-R` recursive |
| Change owner | `chown user:group file` |

Permission bits: **r**ead (4), **w**rite (2), e**x**ecute (1), for **user / group / others**. `755` = rwx for the owner, r-x for everyone else.

## Getting help
- `man cmd` (manual page), `man -k keyword` (search manuals)
- `help` (shell builtins), `info cmd`
- `cmd --help`

## Archives and compression
- `tar` bundles files; `gzip`/`bzip2` compress; `zip` does both
- See [[Linux Package Management]] for the details

Common extensions: `.sh` shell script, `.tar` archive, `.gz` gzip, `.bz2` bzip2, `.1` to `.9` man pages.

## vi / vim
The editor that's always there, even on minimal servers. Its odd design dates from slow teletype terminals where every keystroke counted.
- **Modes**: Normal (commands) vs Insert (`i` to enter, `Esc` to leave)
- Save and quit: `Esc :wq`
- **Quit without saving**: `Esc :q!`
- Help: `:help user-manual`; follow links with `Ctrl-]`, go back with `Ctrl-O`
- Learn with `vimtutor` (built in) or the browser game vim-adventures

Related: [[Shell Redirection and Environment Variables]], [[Linux Filesystem Hierarchy]]
