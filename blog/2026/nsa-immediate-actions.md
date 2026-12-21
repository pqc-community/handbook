---
title: NSA urges immediate post-quantum steps for NSS
description: NSA tells National Security Systems owners and vendors to speed up the move to CNSA 2.0, with six actions from inventory to monitoring, but no new dates.
date: 2026-12-02
authors: [pqc_handbook]
tags: [authority-updates, us-federal, key-establishment, signatures, verifiers]
---

On December 2, 2026, the US National Security Agency (NSA) advised owners, operators and vendors of National Security Systems to "immediately accelerate" their move to post-quantum cryptography, and published an [advisory](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF) of six actions. It changes no [CNSA 2.0](/standards/national-algorithm-positions/cnsa-2-0/) date or algorithm, which bind only National Security Systems, but its actions suit any migration program.

{/* truncate */}

## What NSA published

The NSA's [press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) says that delaying modernization exposes sensitive information, increases costs and disrupts critical mission systems. It gives a reason for the urgency: "Frontier SI companies have engaged with the U.S. government to responsibly disclose recent discoveries that impact the security of some cryptographic systems currently in use", which, alongside existing concerns about quantum computing, it calls a significant threat. The advisory's purpose statement expands SI as super intelligence, and the release does not say which discoveries or which systems it means. It singles out firmware signatures and hardware roots of trust, because their algorithms may be hard to update during a device's life, and warns that failing to build in quantum-resistant protection at acquisition could mean costly hardware replacement. It says owners and operators must prioritize implementing CNSA 2.0, identify quantum-vulnerable dependencies and set modernization plans, and it asks organizations to specify CNSA 2.0 in acquisitions and to track and report quantum-vulnerable systems.

The advisory, Immediate Actions to Push Toward Post-Quantum (PP-26-4956), is written for National Security Systems, the Department of War and the Defense Industrial Base, and says it may be shared broadly. It orders its actions "to emphasize quick wins with the broadest reach first", as part of a coordinated transition in line with [Executive Order 14412](/standards/us-government-requirements/eo-14412/):

1. **Inventory where cryptography is used**, including TLS, IPsec, SSH, certificates, code signing, Wi-Fi and identity credentials, recording the algorithms each system uses, flagging systems with data needing long-term protection that are mission critical, internet-facing or widely depended on, and listing each product with its patch level and owner.
2. **Move TLS services to TLS 1.3**, enabling post-quantum settings where available and otherwise the strongest approved classical options, and using TLS 1.2 under CNSA 1.0 only where TLS 1.3 is not possible.
3. **Stand up post-quantum certificate authorities and roots of trust**, or engage the provider who runs them.
4. **Replace certificates and re-sign software, firmware and updates** with approved and post-quantum algorithms as new hardware allows, and install vendors' updates so systems recognize future signatures.
5. **Update products to enable post-quantum algorithms**, ask vendors about readiness where no update exists, and test before production.
6. **Triage what cannot yet be upgraded**, with a mitigation plan for each system, isolation where practical, and live-traffic detection of weak cryptography still in use.

## What is new, and what is not

The dates are unchanged from the NSA's October 2026 FAQ: CNSA 2.0 in new acquisitions from 2027, equipment that cannot support it phased out by the end of 2030 unless granted an exception, and CNSA 2.0 in use by the end of 2031, all for National Security Systems. The algorithms are unchanged too, with ML-KEM-1024 and ML-DSA-87 for general use and LMS or XMSS for firmware and software signing.

The advisory mostly restates the FAQ and makes it concrete. The FAQ says the NSA will not require hybrid products for security purposes, while the advisory adds that where a hybrid key exchange is needed in TLS, it should be configured according to [RFC 10024](/standards/modules-protocols-certificates/rfc-10024/); of that RFC's three groups, only SecP384r1MLKEM1024 combines ML-KEM-1024 with P-384. After an upgrade, the advisory says to configure a product to use only the approved profile and "not leave non-PQC defaults in place", in line with the FAQ's expectation that components accept only CNSA 2.0 algorithms as products mature. It also says that for systems that cannot yet move, an interim solution may be CNSA 1.0 algorithms, such as P-384 and RSA with at least a 3072-bit modulus, and that when infrastructure is updated, roots of trust should use RSA-3072 or P-384 as their base size, although 2048-bit RSA may be required for legacy support in certain cases.

Another authority struck a different tone this week. The UK National Cyber Security Centre, whose advice is for UK organizations, said on December 1 that recent lattice research does not threaten ML-KEM or ML-DSA and that its advice is unchanged, as the [handbook reported](/news/2026/lattice-attack-assessed/). The NSA's release does not name any research, and its advice to National Security Systems is to speed up. Both put an inventory and the ability to change algorithms at the center.

## What it means for your plan

CNSA 2.0 binds National Security Systems, and the NSA offers it as recommended guidance for the Department of War and the Defense Industrial Base. If you supply National Security Systems, ML-KEM-1024, ML-DSA-87 and the dates above are your customers' requirements; if you supply the Department of War or the Defense Industrial Base, they are recommended guidance that customers may write into contracts. Either way, expect them in the [questions suppliers are asked](/standards/migration-guides/vendor-questions/). Other organizations follow the authorities that apply to them, through [the hybrid rule](/technology-options/choosing/#the-hybrid-rule), and the instruction to remove non-post-quantum defaults is the NSA's, for the systems it governs, not a general rule.

The six actions make a sound order for any program. They map onto the handbook's [inventory](/plan/program/inventory/) practice, the [TLS card](/technology-options/tls/#what-to-ask-or-test), which also explains how to check what each connection negotiates, the [PKI](/technology-options/pki/) and [code signing](/technology-options/code-signing/) cards, and [Work with suppliers](/plan/program/suppliers/). The NSA's emphasis on firmware signatures and roots of trust, and on getting them right at acquisition, matches the advice on the [firmware and secure boot card](/technology-options/firmware-secure-boot/): decide before the design freeze, because a verifier that cannot be updated keeps its algorithm for the device's life.

:::note[Correction, December 3, 2026]

This post contrasted the NSA's call to speed up with the NCSC's December 1 statement but missed the NCSC's direct response to the NSA, also published on December 2. In it, the NCSC's chief executive, Richard Horne, [said](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography) that the NSA's advisory reflects the importance of the NCSC's advice that organizations with high-value data, critical systems or complex technical dependencies should be working towards its timelines, "with a particular focus on completing the highest priority actions by 1st January 2031". For those systems the two authorities' positions are closer than the comparison above suggests, though the NCSC still advises most users and systems to improve their overall cyber resilience and take a measured approach to migration; the NCSC's timelines and its statements are summarized on its [Standards page](/standards/migration-guides/ncsc-migration-timelines/).

:::

:::note[Later update]

On December 5, 2026, Anthropic and OpenAI [said](https://www.anthropic.com/news/joint-statement-cryptography) that the weaknesses they had separately found in some widely used cryptography are the discoveries the US government referred to in its December 2 announcement. They did not name the algorithms, and said the findings are not an immediate threat to the public. On December 18, Germany's BSI and France's ANSSI advised moving from 256-bit to larger elliptic curves as an interim step, as [a later post](/news/2026/elliptic-curve-advice/) reports.

:::

## Sources

- National Security Agency, NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems, press release, December 2, 2026. [Press release (HTML)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- National Security Agency, Immediate Actions to Push Toward Post-Quantum, Cybersecurity Advisory PP-26-4956, December 2026, Version 1.0. [Advisory (PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)
- National Security Agency, Commercial National Security Algorithm Suite 2.0 and Quantum Computing Frequently Asked Questions, Version 2.2, October 2026. [CNSA 2.0 FAQ (PDF)](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF)
- Anthropic and OpenAI, Joint statement on recent advances in cryptography, December 5, 2026. [Statement (HTML)](https://www.anthropic.com/news/joint-statement-cryptography)
- UK National Cyber Security Centre, NCSC statement on recent post-quantum cryptography research, December 1, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- UK National Cyber Security Centre, NCSC advises urgent action on migration to post-quantum cryptography, December 2, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography)

## Related pages

- [National algorithm positions](/standards/national-algorithm-positions/)
- [Keep the ability to change again](/plan/program/changing-algorithms-again/)
- [US sets federal post-quantum deadlines](/news/2026/us-federal-pqc-execution/)
