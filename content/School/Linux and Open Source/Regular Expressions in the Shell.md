---
title: Regular Expressions in the Shell
tags:
  - school
  - shell
  - regex
date: 2026-12-18
---

A **regular expression** is a pattern to search for: a mix of literal characters and wildcards. The same core ideas show up in `grep`, `sed`, `awk`, Perl, Python, and SQL (see [[Regular Expressions in SQL]] for the metacharacter table and Oracle functions).

## Flavors
Syntax varies between tools, which is the main source of confusion.
| Flavor | Where | Notes |
|---|---|---|
| **Shell globbing** | `ls *.txt` | **Not** regex: `*` means "any characters", `?` one character |
| **POSIX BRE** (basic) | `grep`, `sed` | `+ ? { } ( ) \|` need a backslash to be special |
| **POSIX ERE** (extended) | `grep -E`, `sed -E`, `awk` | Those are special without backslashes |
| **Perl / PCRE** | Perl, `grep -P`, most languages | Adds `\d`, `\w`, lazy quantifiers, lookarounds |
| GNU extensions | GNU tools | Extras like `\w`, `\b` in BRE/ERE |

## Example: an ASCII directory tree
```bash
ls -R | grep ":$" | sed -e 's/:$//' -e 's/[^-][^\/]*\//--/g' -e 's/^/   /' -e 's/-/|/'
```
| Step | What it does |
|---|---|
| `ls -R` | Recursive listing; directory headers end in `:` |
| `grep ":$"` | Keep only lines ending in a colon (the directories) |
| `s/:$//` | Delete that trailing colon |
| `s/[^-][^\/]*\//--/g` | Each path component (a non-`-` character, then non-`/` characters, then `/`) becomes `--`, for every match on the line |
| `s/^/   /` | Indent each line |
| `s/-/\|/` | Turn the first `-` into `\|` |

Net effect: every part of the path except the last becomes dashes, which draws a tree.

`sed 's/old/new/g'`: **s**ubstitute, `g` = every match on the line, not just the first.

## Example: Perl, extracting numbers near a keyword
Goal: find patent abstracts that mention high temperatures and pull out the number.
```perl
/(.{0,20}temperature\D{0,50}((?:\d+[\.\,]?\d+)+)\D\D.{0,20})/xigs
```
| Piece | Meaning |
|---|---|
| `.{0,20}` | Up to 20 characters of context before |
| `temperature` | The literal word |
| `\D{0,50}` | Up to 50 non-digits |
| `((?:\d+[\.\,]?\d+)+)` | Capture a number like `1,100.5`; `(?:...)` groups **without** capturing |
| `\D\D` | Two non-digits end the number |
| `.{0,20}` | Context after |
| `x i g s` | Allow comments/whitespace, case-insensitive, all matches, `.` matches newlines |

## Tools
- regex101.com and regexr.com: live testers that explain each piece
- regular-expressions.info: reference and tutorials

> "Some people, when confronted with a problem, think 'I know, I'll use regular expressions.' Now they have two problems." (Jamie Zawinski)
