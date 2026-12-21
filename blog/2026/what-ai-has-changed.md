---
title: What AI has and has not changed for cryptography
description: OpenSSL flaws reported as AI-found, RSA-896 factored with AI help and found weaknesses in a candidate signature scheme, but no standard in use has been broken.
date: 2026-11-27
authors: [pqc_handbook]
tags: [analysis, key-establishment, signatures, crypto-agility]
---

During 2026, a company's AI system reportedly found flaws in OpenSSL, AI tools helped factor RSA-896, and an AI model helped find weaknesses in a candidate signature scheme. In late November a claim spread that an AI lab had found fast factoring, which would break RSA, but nothing has been published. For security and risk leads, the change lies mostly in [implementation flaws](/learn/explainers/ai-and-cryptography/), not in the algorithms their plans depend on.

{/* truncate */}

**The short version:** nothing in use has been broken and post-quantum dates do not change. The practical steps are to patch quickly, retire any RSA key shorter than 2048 bits, move data that must stay secret for years to post-quantum key establishment early, and be able to change algorithms quickly, because recorded data cannot be protected after a break.

Where things stand on November 27, 2026:

- **Demonstrated:** AI-found flaws in OpenSSL, fixed by patches; RSA-896 factored with AI help using known methods; cheaper attacks on 1024-bit RSA; an attack on the HAWK-256 candidate signature scheme.
- **Claimed but not shown:** a fast classical method for factoring RSA keys.
- **Not broken:** 2048-bit RSA, elliptic-curve cryptography, AES, ML-KEM and ML-DSA.
- **What would change this:** a published paper or advisory showing a practical attack on any of those, a larger RSA challenge number factored with a new method, or guidance from a national authority.

## What has been demonstrated

**Flaws in cryptographic code.** OpenSSL's [security advisory of January 27, 2026](https://openssl-library.org/news/secadv/20260127.txt) fixed 12 vulnerabilities, one rated high and most low, all credited to Aisle Research, which [says](https://aisle.com/blog/aisle-discovered-12-out-of-12-openssl-vulnerabilities) it found them with an automated AI system. OpenSSL's advisory of April 7 credited Aisle, alone or among several reporters, on five of seven, one of which an Anthropic researcher also reported independently. The UK NCSC judged in May 2025 that the time between a vulnerability's disclosure and its exploitation had shrunk to days and that AI would almost certainly reduce it further.

**Engineering on known attacks.** In September, Stephen Weis [factored RSA-896](https://saweis.net/posts/rsa-896.html), a public challenge number, after using an AI model to port an existing factoring program to GPUs. He writes that the method itself did not meaningfully improve and that deployed RSA-2048 keys are unaffected, but that 1024-bit RSA keys are within reach of anyone with a data-center fleet of GPUs. Separately, researchers at UC San Diego and Inria [forged 1024-bit RSA signatures](https://eprint.iacr.org/2026/2131) by querying a hardware security module that signed raw input chosen by the caller, and estimated that such raw signing interfaces weaken larger RSA keys too. In November, Google DeepMind published two [working papers](https://storage.googleapis.com/deepmind-media/papers/Faster_Affine_Root_and_a_1024bit%20Computation.pdf) in which AI agents, working with researchers including two of those authors, repeated that forgery at about a third of the computing cost and estimated that factoring many 1024-bit keys together could be cheaper per key. Both papers state that 2048-bit and larger RSA is not threatened.

**New results on narrow targets.** In July, Anthropic [reported](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) that one of its researchers, working with its AI model, had found an attack on HAWK-256, a small parameter set of HAWK, a candidate in NIST's process for additional signature schemes, and that the model had found a faster attack on AES-128 reduced to seven of its ten rounds. It states that neither has a practical impact on today's systems, but HAWK's team [withdrew the scheme](/news/2026/hawk-withdrawn/) from NIST's process.

## What has not

No algorithm currently recommended at its standard sizes, including RSA-2048, elliptic-curve cryptography, AES, ML-KEM and ML-DSA, has been publicly broken. The late-November claim was amplified from blog comments by Scott Aaronson, who wrote in a [comment on November 24](https://scottaaronson.blog/?p=10362) that he had heard many rumors that one or both of two AI labs had an undisclosed result that factoring is easy, without knowing how much to believe them. On November 25 he [wrote](https://scottaaronson.blog/?p=10379) that he was virtually certain, from multiple reliable sources, that the labs had one or more bombshells for cryptography, while doubting the details passed on. On November 27 he [wrote](https://scottaaronson.blog/?p=10387) that he expected the labs to release a major breakthrough in theoretical cryptanalysis soon, that it would not lead to imminent danger for any currently deployed cryptosystem, and that other rumored breaks remained rumors. No paper, advisory or factored challenge number has been published.

## What it means for your plan

The three kinds of failure need different responses, as [What AI changes for cryptography](/learn/explainers/ai-and-cryptography/) explains. Flaws in code are fixed by patching, so if you follow the [core actions](/plan/core-actions/), the short plan every organization follows, the most useful step is the one you already take: keep products supported and updated, and ask suppliers at renewal whether anything still uses RSA keys below 2048 bits, which [NIST SP 800-131A](/standards/transition-and-key-management/sp-800-131a/), written for US federal agencies and widely used as a reference, already disallows for new signatures and key establishment.

If you run a [program](/plan/program/) because you hold long-lived data, make devices with fixed keys, or build your own systems, record key sizes in the inventory and treat RSA below 2048 bits as a replacement. Where you use [hybrid key establishment](/learn/hybrid/), a session is designed to stay protected if either component algorithm holds; whether to use it follows the [hybrid rule](/technology-options/choosing/#the-hybrid-rule). A factoring break, if one were ever shown, would expose recorded traffic protected by RSA key transport and allow forged RSA signatures from then on, but it would not by itself break elliptic-curve methods, which rest on a different problem. If you make devices, take extra care choosing the library that checks firmware signatures in code that cannot be updated, because a flaw found there later cannot be patched. Because a break could arrive without warning, and data recorded before it cannot be protected afterwards, the sooner long-lived data moves to post-quantum key establishment and the sooner you can [change algorithms quickly](/plan/program/changing-algorithms-again/), the better placed you are. The dates you plan against still come from the [authorities that apply to you](/plan/#which-dates-apply-to-you).

:::note[Later update]

Results have since been published. On November 30, 2026, Anthropic released a [theoretical attack on lattices](/news/2026/lattice-attack-assessed/), the mathematics behind ML-KEM and ML-DSA. On December 5, Anthropic and OpenAI [said](https://www.anthropic.com/news/joint-statement-cryptography) they had separately found weaknesses in some widely used cryptography, without naming the algorithms. December also brought papers claiming faster attacks on elliptic curves, and on December 18 Germany's BSI and France's ANSSI [advised larger curves](/news/2026/elliptic-curve-advice/) as an interim step. None of this publicly breaks an algorithm at the sizes in use.

:::

## Sources

- NIST, Transitions: Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths, SP 800-131A Rev. 2, March 21, 2019. [SP 800-131A Rev. 2](https://doi.org/10.6028/NIST.SP.800-131Ar2)
- UK National Cyber Security Centre, Impact of AI on cyber threat from now to 2027, May 7, 2025. [NCSC assessment](https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027)
- OpenSSL Project, OpenSSL Security Advisory, January 27, 2026. [Advisory (text)](https://openssl-library.org/news/secadv/20260127.txt)
- OpenSSL Project, OpenSSL Security Advisory, April 7, 2026. [Advisory (text)](https://openssl-library.org/news/secadv/20260407.txt)
- Aisle, AISLE discovered 12 out of 12 OpenSSL vulnerabilities, company blog, January 26, 2026. [Blog post](https://aisle.com/blog/aisle-discovered-12-out-of-12-openssl-vulnerabilities)
- Anthropic, Discovering cryptographic weaknesses with Claude, July 28, 2026. [Research post](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
- Anthropic and OpenAI, Joint statement on recent advances in cryptography, December 5, 2026. [Statement (HTML)](https://www.anthropic.com/news/joint-statement-cryptography)
- Google DeepMind, Modular Roots from a Restricted Oracle: Faster Affine Roots and a 1024-bit Computation, working paper, November 2026. [Paper (PDF)](https://storage.googleapis.com/deepmind-media/papers/Faster_Affine_Root_and_a_1024bit%20Computation.pdf)
- Google DeepMind, Fan Factories: Multiple Number Fields in Factorization Factories and Batch NFS, working paper, November 5, 2026. [Paper (PDF)](https://storage.googleapis.com/deepmind-media/papers/Fan_Factories_Multiple_Number_Fields_in_Factorization_Factories_and_Batch_NFS.pdf)
- Laura Shea, Miro Haller, Adam Suhl, Nadia Heninger and Emmanuel Thomé, Forging 1024-bit RSA signatures in nearly SNFS time, IACR ePrint 2026/2131, September 2026. [ePrint](https://eprint.iacr.org/2026/2131)
- Stephen A. Weis, RSA-896, September 2026. [Write-up](https://saweis.net/posts/rsa-896.html)
- Scott Aaronson, Shtetl-Optimized, comment 23, November 24, 2026. [Blog post and comments](https://scottaaronson.blog/?p=10362)
- Scott Aaronson, Shtetl-Optimized, November 25, 2026. [Blog post](https://scottaaronson.blog/?p=10379)
- Scott Aaronson, Every call, Shtetl-Optimized, November 27, 2026. [Blog post](https://scottaaronson.blog/?p=10387)

## Related pages

- [The quantum threat](/learn/quantum-threat/)
- [Keep the ability to change again](/plan/program/changing-algorithms-again/)
- [Reading "quantum-safe" claims](/learn/explainers/quantum-safe-claims/)
