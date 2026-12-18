---
title: Shell, Redirection, and Environment Variables
tags:
  - school
  - linux
  - shell
date: 2026-12-18
---

A **shell** is a program that interprets your commands and passes them to the operating system. Graphical versions are called a terminal or xterm.

- Original: `sh` (Bourne shell)
- Most Linux distros default to **bash** (Bourne Again SHell)
- Others: `dash`, `ksh`, `zsh` (macOS default), `csh`/`tcsh`, `fish`

Prompt convention: `$` = normal user, `#` = root.

## I/O redirection
Every process has standard input (0), standard output (1), and standard error (2).

| Syntax | Does |
|---|---|
| `cmd > file` | Send output to a file (**overwrites**) |
| `cmd >> file` | **Append** output to a file |
| `cmd < file` | Read input from a file |
| `cmd1 \| cmd2` | **Pipe**: output of cmd1 becomes input of cmd2 |
| `cmd 2> err.log` | Redirect errors only |
| `cmd > out.log 2>&1` | Output and errors to the same file |
| `cmd > /dev/null` | Discard output |

```bash
echo 'blah' > notes.txt
echo 'more' >> notes.txt
ps aux | grep sshd | wc -l
```

Pipes are the heart of the Unix philosophy: small tools that each do one thing, chained together. See [[Regular Expressions in the Shell]] for a long pipeline.

## Job control
| Key / command | Does |
|---|---|
| `cmd &` | Run in the background |
| `Ctrl-C` | Kill the foreground job |
| `Ctrl-Z` | Suspend the foreground job |
| `jobs` | List jobs |
| `bg`, `fg` | Resume in background / bring to foreground |
| `kill %n` | Kill job number n |

## Shell vs environment variables
- **Shell variables**: configure the shell itself; not passed to programs you start
- **Environment variables**: **exported**, so child processes inherit them

| Task | bash |
|---|---|
| Set a shell variable | `VARNAME=value` (no spaces around `=`) |
| List shell variables | `set` |
| Set an environment variable | `export VARNAME=value` |
| List environment variables | `env` |
| Use a variable | `echo $VARNAME` |

### Important environment variables
| Variable | Controls |
|---|---|
| `$PATH` | Directories searched for commands, colon-separated |
| `$HOME` | Your home directory |
| `$USER` | Your username |
| `$DISPLAY` | Where graphical programs draw |
| `$TERM` | Terminal type |

```bash
export PATH="$HOME/bin:$PATH"     # add ~/bin to the search path
```
Put it in `~/.bashrc` to make it permanent.

Related: [[Linux Command Line Basics]], [[Cron Scheduling]] (cron runs with a reduced environment)
