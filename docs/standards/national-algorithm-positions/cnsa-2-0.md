---
title: "NSA: Commercial National Security Algorithm Suite 2.0 (CNSA 2.0)"
search_title: "NSA CNSA 2.0: algorithms and deadlines"
sidebar_label: NSA CNSA 2.0
displayed_sidebar: standardsSidebar
description: The NSA's CNSA 2.0 algorithm suite for US National Security Systems, its 2030 and 2031 dates, its hybrid position and its December 2026 immediate actions.
---

## What it covers

The Commercial National Security Algorithm Suite 2.0 (CNSA 2.0) is the set of public-standard algorithms that the US National Security Agency (NSA) specifies for protecting National Security Systems (NSS) against both classical and quantum-capable attackers. This summary follows the NSA's frequently asked questions document (October 2026, Version 2.2), which sets out the algorithms, the transition dates and the NSA's view on hybrid use, and the NSA's December 2026 advisory on immediate actions, which adds practical steps but no new dates or algorithms.

The NSA states that the FAQ clarifies CNSA 2.0 requirements for NSS and gives recommended guidance for the Department of War and the Defense Industrial Base. The NSA adds that it may be useful more generally, especially for those who interact with NSS, Department of War or Defense Industrial Base systems. Organizations outside that audience are not bound by CNSA 2.0 and should read it as one authority's position for its own systems.

:::info[Official texts]

- **NSA CNSA 2.0 FAQ** — [Commercial National Security Algorithm Suite 2.0 and Quantum Computing Frequently Asked Questions, Version 2.2 (PDF)](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF).
- **NSA advisory** — [Immediate Actions to Push Toward Post-Quantum, Cybersecurity Advisory PP-26-4956, Version 1.0 (PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF).

:::

## Timeline of key dates

| Date | Event |
| --- | --- |
| <time dateTime="2026-10">2026&#8209;10</time> | The NSA issued Version 2.2 of its CNSA 2.0 and quantum computing FAQ as a Cybersecurity Information Sheet. |
| <time dateTime="2026-12-02">2026&#8209;12&#8209;02</time> | The NSA advised NSS owners, operators and vendors to accelerate the transition immediately and published its advisory Immediate Actions to Push Toward Post-Quantum. |
| <time dateTime="2027-01-01">2027&#8209;01&#8209;01</time> | CNSA 2.0 algorithms are required in all new acquisitions for NSS, according to the CNSSP 15 dates the FAQ cites. The NSA expects new deployments from this date to be CNSA 2.0 compliant unless the relevant profiles note otherwise. |
| <time dateTime="2030-12-31">2030&#8209;12&#8209;31</time> | NSS equipment and services that cannot support CNSA 2.0 must be phased out unless granted an exception. The NSA also expects encryption to be broadly quantum-resistant by default by this date. |
| <time dateTime="2031-12-31">2031&#8209;12&#8209;31</time> | CNSA 2.0 algorithms are mandated for use in NSS, unless otherwise noted, to achieve full quantum resistance. |
| <time dateTime="2035">2035</time> | The goal set by NSM-10 for mitigating quantum risk; the NSA intends all NSS to be quantum-resistant well ahead of it. |

## Relationship with other standards

CNSA 2.0 selects specific parameter sets from NIST standards. For general-purpose use the FAQ names AES with 256-bit keys ([FIPS 197](/standards/symmetric-and-hash/fips-197/)), ML-KEM-1024 for key establishment ([FIPS 203](/standards/post-quantum/fips-203/)), ML-DSA-87 for digital signatures in any use case, including firmware and software signing ([FIPS 204](/standards/post-quantum/fips-204/)), and SHA-384 or SHA-512 ([FIPS 180-4](/standards/symmetric-and-hash/fips-180-4/)). For signing firmware and software, the FAQ also approves the stateful hash-based schemes LMS and XMSS from [NIST SP 800-208](/standards/post-quantum/sp-800-208/). These choices are narrower than the options NIST standards allow: [NIST IR 8547](/standards/transition-and-key-management/nist-ir-8547/), for example, names ML-KEM-768 as its recommended default.

The FAQ states that the NSA has confidence in CNSA 2.0 and will not require NSS developers to use hybrid certified products for security purposes. It acknowledges that product availability and interoperability requirements may lead to hybrid solutions in specific cases, and that some protocols may need hybrid-like constructions to accommodate the sizes of ML-KEM-1024 and ML-DSA-87. Other authorities take different positions on hybrids; see the [comparison of national algorithm positions](/standards/national-algorithm-positions/) and [Hybrid cryptography](/learn/hybrid/).

The December 2026 advisory, written for NSS, the Department of War and the Defense Industrial Base, orders six actions "to emphasize quick wins with the broadest reach first": inventory where cryptography is used, move TLS services to TLS 1.3, stand up post-quantum certificate authorities and roots of trust, replace certificates and re-sign software and firmware, update products to enable post-quantum algorithms, and triage systems that cannot be upgraded while monitoring live traffic for weak cryptography. Where a hybrid key exchange is needed in TLS, it says to configure it according to [RFC 10024](/standards/modules-protocols-certificates/rfc-10024/). After an upgrade, it says to configure a product to use only the approved profile and not to leave non-post-quantum defaults in place. For systems that cannot yet be upgraded, it says an interim solution may be CNSA 1.0 algorithms, such as P-384 and RSA with at least a 3072-bit modulus. It also says to check that roots of trust use RSA-3072 or P-384 as their base size when infrastructure is updated, noting that 2048-bit RSA may be required for legacy support in certain cases.

The dates sit within the wider US framework set by [NSM-10](/standards/us-government-requirements/nsm-10/), which sets a 2035 goal for mitigating as much quantum risk as feasible. The FAQ attributes the dates to CNSSP 15; this summary records them only as the FAQ states them and does not summarize CNSSP 15 itself.

## Sources

- National Security Agency, Commercial National Security Algorithm Suite 2.0 and Quantum Computing Frequently Asked Questions, Cybersecurity Information Sheet U/OO/6072712-26, PP-26-3194, October 2026, Version 2.2. [CNSA 2.0 FAQ (PDF)](https://media.defense.gov/2022/Sep/07/2003071836/-1/-1/0/CSI_CNSA_2.0_FAQ_.PDF)
- National Security Agency, Immediate Actions to Push Toward Post-Quantum, Cybersecurity Advisory PP-26-4956, December 2026, Version 1.0. [Advisory (PDF)](https://media.defense.gov/2026/Dec/01/2004039413/-1/-1/0/CSA_Immediate_Actions_Push_Toward_PQC.PDF)
- National Security Agency, NSA Advises Immediate Transition to Post-Quantum Cryptography to Protect National Security Systems, press release, December 2, 2026. [Press release (HTML)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
- NIST IR 8547, Transition to Post-Quantum Cryptography Standards, October 2026. [NIST IR 8547 (PDF)](https://doi.org/10.6028/NIST.IR.8547)

## Related pages

- [National algorithm positions](/standards/national-algorithm-positions/)
- [US government requirements](/standards/us-government-requirements/)
- [Hybrid cryptography](/learn/hybrid/)
- [Choosing a post-quantum option](/technology-options/choosing/)
- [Hash-based signatures](/learn/explainers/hash-based-signatures/)
