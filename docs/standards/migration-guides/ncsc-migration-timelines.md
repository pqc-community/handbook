---
title: "UK NCSC: Timelines for Migration to Post-Quantum Cryptography"
search_title: "UK NCSC PQC migration timelines: 2028, 2031, 2035"
sidebar_label: UK NCSC guidance
displayed_sidebar: standardsSidebar
description: UK NCSC guidance setting 2028, 2031 and 2035 post-quantum migration milestones for large organizations, critical national infrastructure and bespoke IT.
---

## What it covers

The UK National Cyber Security Centre (NCSC) guidance sets out how organizations should scope and stage migration to post-quantum cryptography, from discovery and planning through to completed migration. It separates commodity IT — standard browsers, operating systems and mobile devices that follow normal supplier updates — from bespoke or specialized systems, including long-lived hardware roots of trust, that need active planning.

NCSC published version 1.0 on March 20, 2025, and the page records the same date as its last review. It is written for technical decision-makers and risk owners in large organizations, operators of critical national infrastructure, and organizations that run bespoke IT. It is guidance: NCSC says what these organizations should do, but it does not create a legal obligation.

:::info[Official texts]

- [UK NCSC guidance page (HTML)](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)
- [NCSC whitepaper: Next steps in preparing for post-quantum cryptography (HTML)](https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography)

:::

## Timeline of key dates

| Date | Event |
| --- | --- |
| <time dateTime="2024-08-14">2024&#8209;08&#8209;14</time> | NCSC published version 2.0 of its whitepaper Next steps in preparing for post-quantum cryptography. |
| <time dateTime="2025-03-20">2025&#8209;03&#8209;20</time> | NCSC published version 1.0 of Timelines for migration to post-quantum cryptography. |
| <time dateTime="2026-12-01">2026&#8209;12&#8209;01</time> | NCSC said recent lattice research does not threaten ML-KEM or ML-DSA and that its advice to organizations is unchanged. |
| <time dateTime="2026-12-02">2026&#8209;12&#8209;02</time> | NCSC's chief executive said the NSA's advisory of the same day reflects the importance of NCSC's advice, that organizations with high-value data, critical systems or complex technical dependencies should be working towards its timelines, with a focus on completing the highest-priority actions by January 1, 2031. |
| <time dateTime="2026-12-16">2026&#8209;12&#8209;16</time> | NCSC said it will publish guidance on "no regret" actions and on questions for suppliers early in 2027, and in February 2027 update its IPsec and PKI guidance and review its TLS guidance. |
| <time dateTime="2028">2028</time> | NCSC milestone: by 2028, define migration goals, carry out full discovery and build an initial migration plan. |
| <time dateTime="2031">2031</time> | NCSC milestone: by 2031, carry out early, highest-priority migration activities and refine the roadmap. |
| <time dateTime="2035">2035</time> | NCSC milestone: by 2035, complete migration of all systems, services and products. |

## Relationship with other standards

These milestones apply to NCSC's stated audience, not to every organization everywhere; see [Why migration timelines differ](/learn/explainers/why-timelines-differ/). For commodity IT, NCSC expects most organizations to receive post-quantum support through normal supplier updates; see [Core actions](/plan/core-actions/). Bespoke systems and long-lived verifiers, such as hardware roots of trust that cannot be updated in the field, need active planning; see [Firmware and secure boot](/technology-options/firmware-secure-boot/).

The companion whitepaper, *Next steps in preparing for post-quantum cryptography*, version 2.0 of August 14, 2024, is written for system and risk owners in commercial enterprises, public sector organizations, and critical national infrastructure, and covers NCSC's broader position on preparing for post-quantum cryptography. NCSC's [Using TLS to protect data](https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data) guidance (October 15, 2026) covers protocol configuration. For how NCSC's algorithm and hybrid positions compare with other authorities, see [National algorithm positions](/standards/national-algorithm-positions/).

NCSC restated the timelines in two statements in December 2026. On December 1, its chief technology officer, Ollie Whitehouse, said that recent theoretical research on lattice cryptography "does not represent a threat" to ML-KEM or ML-DSA and that its advice "remains unchanged": organizations should keep preparing in line with the timelines, with a focus on 2031 for high-priority systems, plan the investment, and build cryptographic agility into systems they design and manage. On December 2, responding to the [NSA's advisory](/standards/national-algorithm-positions/cnsa-2-0/) of that day, its chief executive, Richard Horne, said the advisory reflects the importance of NCSC's advice that organizations with high-value data, critical systems or complex technical dependencies should be working towards the timelines, "with a particular focus on completing the highest priority actions by 1st January 2031", where the guidance gives only the year. He also recommended adopting NCSC's post-quantum TLS profiles and understanding cloud providers' plans, while saying that for most users and systems it remains important to improve overall cyber resilience while taking a measured approach to migration. Both are statements, not revisions of the guidance, which still records March 20, 2025, as its last review.

On December 16, 2026, an NCSC [blog post](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography) set out what it will publish next. Early in 2027 it plans guidance on "no regret" actions, such as configuring TLS 1.3 to support post-quantum cryptography and keeping a good record of technology suppliers, and, at a similar time, guidance on what to ask suppliers. In February 2027 it plans to add post-quantum configurations to its IPsec and PKI guidance and to review its TLS guidance. It is also drafting a commentary on its Cyber Assessment Framework showing that the migration will be necessary to support meeting a number of the framework's principles. These are plans, and none changes the timelines.

## Sources

- UK NCSC, Timelines for migration to post-quantum cryptography, version 1.0, published and reviewed March 20, 2025. [Guidance page (HTML)](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)
- UK NCSC, Next steps in preparing for post-quantum cryptography, whitepaper version 2.0, August 14, 2024. [Whitepaper (HTML)](https://www.ncsc.gov.uk/paper/next-steps-in-preparing-for-post-quantum-cryptography)
- UK NCSC, NCSC statement on recent post-quantum cryptography research, December 1, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- UK NCSC, NCSC advises urgent action on migration to post-quantum cryptography, December 2, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography)
- UK NCSC, Supporting the UK through the migration to post-quantum cryptography, blog post, December 16, 2026. [Blog post (HTML)](https://www.ncsc.gov.uk/blogs/supporting-the-uk-through-the-migration-to-post-quantum-cryptography)
- UK NCSC, Using TLS to protect data, October 15, 2026. [Guidance page (HTML)](https://www.ncsc.gov.uk/guidance/using-tls-to-protect-data)

## Related pages

- [Post-quantum migration guides](/standards/migration-guides/)
- [Core actions](/plan/core-actions/)
- [Firmware and secure boot](/technology-options/firmware-secure-boot/)
- [Timelines](/learn/explainers/why-timelines-differ/)
