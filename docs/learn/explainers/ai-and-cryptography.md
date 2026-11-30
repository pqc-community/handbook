---
title: What AI changes for cryptography
search_title: "AI and RSA: what AI changes for cryptography"
sidebar_label: What AI changes
description: Whether AI has broken RSA, how AI-assisted attacks and bug-finding differ from the quantum threat, and what to patch, replace or record in your plan.
displayed_sidebar: learnSidebar
---

**Question this answers:** has AI broken the cryptography you rely on, and how is that different from the quantum threat? **Background:** [The quantum threat](/learn/quantum-threat/), [Crypto-agility](/learn/crypto-agility/).

No algorithm currently recommended at its standard sizes, such as 2048-bit RSA, elliptic-curve cryptography, AES, ML-KEM or ML-DSA, has been publicly broken by AI or by anything else. Claims that an AI has quietly broken RSA have so far come with no paper, security advisory or factored number, which is the first thing to check. What AI has changed is the cost of finding weaknesses, above all in the code that implements cryptography, and that is a different failure from the quantum threat with a different fix.

**The short version:**

- **For a sponsor or board:** the post-quantum timetable and budget do not change, because what AI has shown so far is flaws in code and cheaper attacks on key sizes that were already outdated, not a break of anything the post-quantum dates rest on. Within the existing plan, how quickly patches reach your systems matters more, and any RSA key shorter than 2048 bits is overdue for replacement.
- **For everyone else:** keep products supported and updated, ask suppliers whether anything still uses short RSA keys, and judge the next "encryption is broken" story with the checks below.

## Three ways cryptography fails

Think of a lock. A quantum computer would open every lock of certain designs; a cryptanalytic advance shows that one design, or one size of it, is weaker than thought; an implementation flaw is a badly fitted lock, where the design is sound but this lock is not.

| | What fails | Who is exposed | The fix |
| --- | --- | --- | --- |
| **Quantum attack** | The mathematics of RSA, Diffie–Hellman and elliptic curves, on a quantum computer large enough to run Shor's algorithm | Everyone using those algorithms, once such a machine exists | Replace the algorithms: the post-quantum migration, which takes years |
| **Classical cryptanalytic advance** | One algorithm, or one key size, becomes cheaper to attack on ordinary computers | Users of that algorithm or size | Move to a larger size or another algorithm |
| **Implementation flaw** | The code or its set-up, not the mathematics: a memory bug, a leak through timing or power use (a [side channel](/learn/glossary/#side-channel)), weak random numbers, or a misconfiguration | Users of that library, product, version or setting | Apply the supplier's patch or fix the setting, usually within days or weeks, and sometimes replace keys |

The [quantum threat](/learn/quantum-threat/) is the first row. AI so far has mostly moved the third row, and in narrow cases the second. A classical break needs no new hardware, so unlike a quantum attack it could be usable as soon as it is found, which is one reason to be able to change algorithms quickly.

## What AI has changed so far

- **Finding bugs in cryptographic code.** OpenSSL's security advisory of January 27, 2026, fixed 12 published vulnerabilities (CVEs), including one rated high, all credited to Aisle Research, two jointly with other reporters, a company that [says](https://aisle.com/blog/aisle-discovered-12-out-of-12-openssl-vulnerabilities) it found them with an automated AI system; its April 7, 2026, advisory credited Aisle, alone or among several reporters, on five of seven. The UK NCSC's assessment [Impact of AI on cyber threat from now to 2027](https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027) (May 7, 2025) judges that the time between disclosure and exploitation has shrunk to days and that AI will almost certainly reduce it further.
- **Engineering on known attacks.** In September 2026, Stephen Weis [reported factoring RSA-896](https://saweis.net/posts/rsa-896.html), a public challenge number, using an AI model to adapt an existing factoring program for GPUs. He writes that it did not improve the method and does not affect 2048-bit keys, but that 1024-bit keys are within reach of anyone with a data-center fleet of GPUs.
- **New weaknesses in algorithms that were not yet standards.** In July 2026 Anthropic [reported](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) that one of its researchers, working with its AI model, had cut the estimated cost of recovering a key for HAWK-256, a small parameter set of HAWK, a candidate in NIST's process for additional signature schemes, from about 2^64 to 2^38 operations, a reduction of tens of millions of times, and that the model had found a faster attack on AES-128 reduced to seven of its ten rounds. These are second-row results. Anthropic states that neither has a practical impact on today's systems, but HAWK's designers [withdrew it](https://hawk-sign.info/) from NIST's process, which shows why candidates still under evaluation are not for deployment.
- **Cheaper attacks on outdated key sizes.** In November 2026 two Google DeepMind working papers described AI agents working with researchers on 1024-bit RSA: [one](https://storage.googleapis.com/deepmind-media/papers/Faster_Affine_Root_and_a_1024bit%20Computation.pdf) repeated a [signature forgery](https://eprint.iacr.org/2026/2131) that researchers at UC San Diego and Inria had shown in September, at about a third of the computing cost, and [the other](https://storage.googleapis.com/deepmind-media/papers/Fan_Factories_Multiple_Number_Fields_in_Factorization_Factories_and_Batch_NFS.pdf) estimates that factoring many keys together could be cheaper per key. Both state that 2048-bit and larger RSA is not threatened. The September paper also estimates that a signing service which signs raw input chosen by the caller weakens larger RSA keys too, and the DeepMind paper extends this to some pre-formatted interfaces, so signing interfaces that do not hash the message themselves deserve review.

## Why the fixes differ

A flaw in code is fixed by updating the code. A patch is not enough in three cases, each tied to one of the cryptographic jobs:

- **Code that cannot be updated.** A signature check in a boot ROM, the first code a device runs, keeps its flaw for the device's life, so the verifying library has to be chosen with care before the design freeze. See [Firmware and secure boot](/technology-options/firmware-secure-boot/).
- **Keys that were exposed or made weak.** Debian's 2008 [random number flaw](https://lists.debian.org/debian-security-announce/2008/msg00152.html) and the 2017 [ROCA flaw](https://crocs.fi.muni.cz/public/papers/rsa_ccs17) in one supplier's RSA key generation both needed new keys, not just new code. A flaw that leaked a signing key also needs a new key, and everyone who checks it has to move to the new one.
- **Traffic already recorded.** Data protected by a weak key exchange stays exposed after the patch, the same problem as [harvest-now, decrypt-later](/learn/glossary/#harvest-now-decrypt-later).

An advance against an algorithm or key size is fixed by moving away from it. NIST's rules on key sizes, [SP 800-131A](/standards/transition-and-key-management/sp-800-131a/), written for US federal agencies and widely used as a reference, already disallow RSA keys shorter than 2048 bits for creating signatures and for key establishment, so in this handbook's view a 1024-bit key still in use is overdue for replacement whatever AI does. RSA rests on factoring, while elliptic-curve methods rest on a different problem, so a factoring advance would not by itself carry over to them, although advances in factoring methods often do carry over to finite-field Diffie–Hellman; a quantum computer would break all of them. For key establishment, a break exposes recorded traffic that the broken method protected; for signatures, it allows forgeries from then on, until keys and algorithms are replaced.

## What protects you against all three

[NIST IR 8547](https://doi.org/10.6028/NIST.IR.8547) (October 2026, §3.2), NIST's plan for the post-quantum transition, says [hybrid](/learn/hybrid/) solutions are often used as a hedge against a cryptographic or implementation flaw in one of the component algorithms: a connection is designed to stay protected if either of its two methods holds. NIST also notes that hybrids add complexity. A hybrid key exchange does not cover bugs in the surrounding protocol code, and it protects only the key exchange, not the certificates or signatures that prove who is at the other end. Beyond that, three abilities cover every row of the table: find your cryptography, by listing it on a register; patch it, by keeping products supported and updated; and change it, by using products that can move to new algorithms, which is what [crypto-agility](/learn/crypto-agility/) means in practice.

## Judging a claim that cryptography is broken

- **Is there something to read?** A paper, a security advisory, or a factored challenge number. A claim with none of these is not yet a fact.
- **Which algorithm, key size and job?** A result against 1024-bit RSA signatures says nothing about 2048-bit key exchange.
- **Demonstrated or estimated?** A forged signature or a CVE is different from a projected speedup.
- **Under what conditions?** Some attacks need a signing service to query, physical access to a device, or one version of one library.
- **Who says what to do?** Look for the supplier's advisory or a national authority's guidance before changing your plan. A published, checkable attack on 2048-bit RSA, elliptic-curve cryptography, ML-KEM or ML-DSA, or an authority advisory, would change the position above; a rumor would not. A product sold as "AI-proof" should name the standard it follows, as for any [quantum-safe claim](/learn/explainers/quantum-safe-claims/).

## What to do

- **If your IT is supplied**, by following the handbook's [core actions](/plan/core-actions/), the short plan every organization follows: keep everything supported and updated, which is the main defense against AI-found flaws, and ask your IT provider and suppliers in writing whether any product or service, including email signing, still uses RSA keys shorter than 2048 bits.
- **If you run a migration [program](/plan/program/)**: record key sizes in the [inventory](/plan/program/inventory/), treat any RSA key shorter than 2048 bits as a replacement, choose between hybrid and post-quantum-only key establishment under the [hybrid rule](/technology-options/choosing/#the-hybrid-rule), and treat a published attack or flaw as a reason for an [early review](/plan/program/subsequent-review/).
- **If you build or run systems yourself**: shorten the time from a library's security advisory to production, remembering that services built with the library compiled in must be rebuilt and redeployed; turn off TLS 1.2 cipher suites that use RSA key transport, which have no [forward secrecy](/learn/explainers/forward-secrecy/); search internal certificate authorities, token-signing keys and wrapped secrets for RSA keys shorter than 2048 bits; and rehearse key rotation, so a flaw that exposes a key is a routine change rather than an emergency. Check what each connection actually negotiates from the client side, not from the configuration, as the [TLS](/technology-options/tls/#what-to-ask-or-test) and [SSH](/technology-options/ssh/#what-to-ask-or-test) cards describe.

An insufficient record: *"Encryption not affected by the AI news."* A decision-ready record, for a small organization on supplied IT: *"Reviewed on November 30, 2026, after reports of AI-assisted attacks: IT provider confirmed all laptops and phones are on supported versions with automatic updates; hosted email supplier asked in writing whether any key, including its email-signing keys, is shorter than 2048 bits, answer due by December 14, 2026; no change to the plan; next review as scheduled."*

## Sources

- NIST, Transitions: Recommendation for Transitioning the Use of Cryptographic Algorithms and Key Lengths, SP 800-131A Rev. 2, March 21, 2019. [SP 800-131A Rev. 2](https://doi.org/10.6028/NIST.SP.800-131Ar2)
- NIST, Transition to Post-Quantum Cryptography Standards, NIST IR 8547, October 2026 (§3.2). [NIST IR 8547](https://doi.org/10.6028/NIST.IR.8547)
- UK National Cyber Security Centre, Impact of AI on cyber threat from now to 2027, May 7, 2025. [NCSC assessment](https://www.ncsc.gov.uk/report/impact-ai-cyber-threat-now-2027)
- OpenSSL Project, OpenSSL Security Advisory, January 27, 2026. [Advisory (text)](https://openssl-library.org/news/secadv/20260127.txt)
- OpenSSL Project, OpenSSL Security Advisory, April 7, 2026. [Advisory (text)](https://openssl-library.org/news/secadv/20260407.txt)
- Aisle, AISLE discovered 12 out of 12 OpenSSL vulnerabilities, company blog, January 26, 2026. [Blog post](https://aisle.com/blog/aisle-discovered-12-out-of-12-openssl-vulnerabilities)
- HAWK submission team, HAWK is withdrawn, July 29, 2026. [HAWK site](https://hawk-sign.info/)
- Anthropic, Discovering cryptographic weaknesses with Claude, July 28, 2026. [Research post](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
- Google DeepMind, Fan Factories: Multiple Number Fields in Factorization Factories and Batch NFS, working paper, November 5, 2026. [Paper (PDF)](https://storage.googleapis.com/deepmind-media/papers/Fan_Factories_Multiple_Number_Fields_in_Factorization_Factories_and_Batch_NFS.pdf)
- Google DeepMind, Modular Roots from a Restricted Oracle: Faster Affine Roots and a 1024-bit Computation, working paper, November 2026. [Paper (PDF)](https://storage.googleapis.com/deepmind-media/papers/Faster_Affine_Root_and_a_1024bit%20Computation.pdf)
- Laura Shea, Miro Haller, Adam Suhl, Nadia Heninger and Emmanuel Thomé, Forging 1024-bit RSA signatures in nearly SNFS time, IACR ePrint 2026/2131, September 2026. [ePrint](https://eprint.iacr.org/2026/2131)
- Stephen A. Weis, RSA-896, September 2026. [Write-up](https://saweis.net/posts/rsa-896.html)
- Debian, DSA-1571-1 openssl: predictable random number generator, May 13, 2008. [Advisory](https://lists.debian.org/debian-security-announce/2008/msg00152.html)
- Matus Nemec, Marek Sys, Petr Svenda, Dusan Klinec and Vashek Matyas, The Return of Coppersmith's Attack: Practical Factorization of Widely Used RSA Moduli, ACM CCS 2017. [Paper page](https://crocs.fi.muni.cz/public/papers/rsa_ccs17)

## Related pages

- [The quantum threat](/learn/quantum-threat/)
- [Choosing a post-quantum library](/learn/explainers/choosing-a-library/)
- [Reading "quantum-safe" claims](/learn/explainers/quantum-safe-claims/)
