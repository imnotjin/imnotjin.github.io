---
title: Open Source Business Models
tags:
  - school
  - open-source
  - business
date: 2026-12-18
---

How companies make money from software they give away.

| Model | How it works | Examples |
|---|---|---|
| **Support / subscriptions** | Product is free; pay for support, updates, certification | Red Hat |
| **Dual licensing** | Same code under an open license and a paid commercial license | MySQL, Qt |
| **Open core** | Basic version open; the good features are paid | Many BI and CRM vendors |
| **SaaS** | Run the open source software as a hosted service | WordPress.com, most cloud companies |
| **Consulting / integration** | Sell services around the software | IBM |
| **Hardware** | Software makes the device useful | Android phones, routers, streaming boxes |
| **Infrastructure for something else** | Open source runs the business that actually makes money | Google, Amazon |
| **None** | Hobby, reputation, or public good | |

## Further thoughts
- Open source isn't bad for business, just bad for **old business models**
- Open source isn't automatically better. Closed products compete on approachability, design, support, marketing, and network effects.
- "Open source is only free if your time has no value."

## Making the case for Linux at work
**Small projects**
- Little or no upfront cost, so it can fly under the approval threshold
- Faster: reuse old hardware, skip purchasing and vendor evaluation
- Only works if the skills already exist in-house

**Large projects**
- Lower long-term total cost of ownership (arguable; it depends)
- Reliability and security (depends on the application)
- Customization and control; no vendor lock-in

### Illustrative cost comparison (web help desk, staff time excluded)
| Item | Linux stack | Commercial stack |
|---|---|---|
| Hardware | $0 (reuse old box) | ~$3,000 |
| OS | $0 | ~$700 |
| Database | $0 | ~$4,000 |
| Application | $0 | ~$10,000 |
| Time to install | 1 to 2 weeks | 3 to 6 weeks (approvals) |

## Objections and responses
| Objection | Response |
|---|---|
| Not production quality | Fortune 500 companies, Google, Amazon, and Meta run on it |
| Closed source is more secure | Security through obscurity is weak; Linux is easy to strip down |
| No support | Paid support from Red Hat, Canonical, SUSE, and third parties |
| No one to sue | You can't usefully sue commercial vendors over bad software either |
| Patent risk | Commercial software is equally exposed |
| GPL is "viral" | Only applies when you **distribute**; see [[Open Source Licensing]] |

**Valid objections**: a less polished, less consistent desktop interface (matters less on servers); experienced admins can cost more (though one admin can manage more machines); a fragmented market (though only a handful of enterprise distros, and skills transfer well); training costs (start small).

Related: [[Free Software vs Open Source]]
