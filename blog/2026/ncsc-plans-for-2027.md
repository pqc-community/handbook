---
title: What the UK NCSC plans to publish in 2027
description: The UK NCSC plans guidance on "no regret" actions and supplier questions early in 2027, then IPsec and PKI updates in February. Most preparation can start now.
date: 2026-12-16
authors: [pqc_handbook]
tags: [authority-updates, uk, key-establishment, signatures]
---

On December 16, 2026, the UK National Cyber Security Centre (NCSC) [set out](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography) the post-quantum guidance it plans to publish for UK organizations. Advice on "no regret" actions and on questions for suppliers is due early in 2027, and technical updates for IPsec and PKI in February. Its [timelines](/standards/migration-guides/ncsc-migration-timelines/) are unchanged, and most preparation can start now.

{/* truncate */}

## What is planned

The NCSC's principal technical director for cryptography describes four pieces of work in a blog post. They are plans rather than published guidance, so dates and content could change.

| When | What |
| --- | --- |
| Early in 2027 | "No regret" actions that start to manage some of the risk, such as configuring TLS 1.3 for post-quantum cryptography and keeping a good record of technology suppliers |
| Around the same time | What to ask suppliers, including how to make sure they can answer and that the technology under high-priority systems will be ready in time |
| February 2027 | IPsec and PKI guidance updated with post-quantum configurations, and a review of the TLS guidance |
| No date given | A commentary showing that the migration will be necessary to support meeting a number of the principles in the Cyber Assessment Framework, which the NCSC is drafting with regulated critical infrastructure in mind |

The post also points organizations to the NCSC's assured post-quantum consultancies.

## Why now

The NCSC refers to recent AI-assisted findings about some deployed cryptography. It says they do not present a widespread or immediate threat, and that prompt migration is the best way to reduce the risk from both future AI advances and quantum computers. It repeats January 1, 2031, as the focus for migrating high-priority systems and services, the date its chief executive gave on December 2.

## What it means for your plan

Most of what the NCSC describes can start today, and the handbook already covers it.

- **If you follow the [core actions](/plan/core-actions/)**, you already keep a list of what you use and ask for post-quantum support in purchases. Compare your wording with the NCSC's supplier questions when they appear.
- **If you run a program**, turn on hybrid key exchange in TLS 1.3 where your products support it, as the [TLS card](/technology-options/tls/) describes, and send your most important suppliers [the questions](/plan/program/suppliers/) now. Suppliers take time to answer, and you can add to the questions later.
- **If you are about to redesign a VPN or an internal PKI in the UK**, check the February guidance before you settle the configuration. Until then, use the [VPN and IPsec](/technology-options/vpn-ipsec/) and [PKI](/technology-options/pki/) cards.

Add February 2027 as a review date on the [register](/templates/records/register/) rows this guidance would affect.

## Sources

- UK National Cyber Security Centre, Supporting the UK through the migration to post-quantum cryptography, blog post, December 16, 2026. [Blog post (HTML)](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography)
- UK National Cyber Security Centre, NCSC advises urgent action on migration to post-quantum cryptography, December 2, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography)

## Related pages

- [Set dates and milestones](/plan/program/dates/)
- [Review and report](/plan/program/subsequent-review/)
