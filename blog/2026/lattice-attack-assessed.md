---
title: A theoretical lattice attack, and what it changes
description: Anthropic's quantum lattice attack is far from practical, say an independent review group, the UK NCSC and ANSSI's head, who all advise continuing to migrate.
date: 2026-12-01
authors: [pqc_handbook]
tags: [authority-updates, analysis, uk, france, key-establishment, signatures]
---

On November 30, 2026, Anthropic published four theoretical papers on lattice cryptography, including a quantum attack on problems behind [ML-KEM](/standards/post-quantum/fips-203/) and [ML-DSA](/standards/post-quantum/fips-204/). By December 1 an independent group of cryptographers, the UK National Cyber Security Centre (NCSC), whose advice is for UK organizations, and the head of France's ANSSI had judged it no practical threat to either standard. No standard or date has changed, and all three advise continuing the migration.

{/* truncate */}

## What was published

Anthropic released the [four papers](https://github.com/anthropics/formal-math/tree/main/lattices/papers) with machine-checked proofs, and says the results were found by one of its internal AI models. The most prominent is a quantum algorithm that attacks certain module-lattice problems, the structured lattices on which ML-KEM and ML-DSA are built, faster than previously known methods as one dimension of the problems grows. Anthropic's own summary states that "the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA". The other papers concern unstructured lattices, which underlie other, less efficient schemes, and the review group reads them as strengthening the theoretical basis of those schemes.

Anthropic shared the results with several members of the Cryptography Incident Review Group (CIRG) on November 16, before publication. On its [home page](https://cirg.org/) the group describes itself as cryptographers "aiming to review and help navigate cryptanalytic advances", whose members serve in a personal capacity.

## How it was assessed

CIRG's [initial assessment](https://cirg.org/statements/1/), dated November 30, finds that applied to ML-KEM and ML-DSA the attack "requires vastly more computation than the best previously known attacks", which were already far beyond practical reach. Even 2<sup>1000</sup> quantum operations, it notes, would be far below the attack's cost against the smallest parameter sets, ML-KEM-512 and ML-DSA-44. The result matters asymptotically: if the standards were scaled up in a certain way, their quantum security would grow more slowly than previously believed. The group explains that the speedup applies as the degree of each structured component grows, whereas ML-KEM and ML-DSA reach higher security levels by adding components while keeping that degree fixed. It expects the attack to be improved, and says the key question is whether improvements will reduce the cost of breaking the standards themselves. It also notes that Anthropic reports no improvement in classical attacks on mainstream lattice schemes of either kind, or in quantum attacks on unstructured ones.

The UK NCSC's [statement](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research) of December 1, from its chief technology officer, says the research "does not represent a threat to the standardised and deployed lattice-based post-quantum cryptography algorithms ML-KEM and ML-DSA", and that "our advice to organisations remains unchanged". It asks organizations to keep preparing in line with its [migration timelines](/standards/migration-guides/ncsc-migration-timelines/), including a focus on 2031 for high-priority systems, to reflect the investment needed in business plans, and to build cryptographic agility into systems they design and manage.

The same day, ANSSI's director general, Vincent Strubel, wrote on LinkedIn, in French, that the attack has "galactic" complexity, needs a quantum computer that does not exist, targets algorithms that are only beginning to be deployed, and so has no concrete impact on the security of digital use. He also called it a very significant theoretical result that is a reminder of the uncertainty remaining in algorithms only conjectured to resist quantum computers, and said the conjecture is now damaged for some lattices, which will probably mean much work on alternatives. This is his personal post rather than an ANSSI publication; ANSSI's formal positions are recorded on the handbook's [ANSSI page](/standards/national-algorithm-positions/anssi-pqc-position/).

## Where the advice agrees and differs

All three say to continue the transition and to be able to change algorithms quickly. They differ in what they add, in line with the positions national authorities already take on [hybrid use](/standards/national-algorithm-positions/):

| Source | What it adds |
| --- | --- |
| CIRG, November 30 | Choose the highest security level each application can support; encourages hybrids that combine schemes with different mathematical foundations; urges NIST and other bodies to standardize additional schemes of diverse design; asks frontier AI labs to work with the cryptographic community and share their findings, including what they tried |
| UK NCSC, December 1 | Advice unchanged: follow its timelines, plan the investment, and know your data, assets and suppliers; does not mention hybrids |
| ANSSI's director general, December 1 | Hybridize post-quantum algorithms with better-tested ones while experience is short; take a cryptographic inventory and develop crypto-agility; continue research to test the new algorithms |

## What it means for your plan

No standard, date or obligation has changed, and no authority has advised waiting. If you follow the [core actions](/plan/core-actions/), keep products supported and updated, and keep asking suppliers when post-quantum support arrives. Delaying would leave data and signatures on RSA and elliptic-curve cryptography, which, as CIRG notes, can be broken with far fewer quantum resources than this attack requires.

If you run a program, the result is a reason to finish the preparation that helps whatever breaks next, which [What AI changes for cryptography](/learn/explainers/ai-and-cryptography/#prepare-before-a-break) sets out. An [inventory](/plan/program/inventory/) that records each system's algorithm and parameter set helps you see your exposure quickly after any future advance, and the ability to [change algorithms again](/plan/program/changing-algorithms-again/) makes a replacement a planned change rather than an emergency. Whether to use hybrid key establishment or signatures, and which parameter set to choose, still follows the authorities that apply to you through [the hybrid rule](/technology-options/choosing/#the-hybrid-rule); where CIRG's advice on security levels goes beyond theirs, record the choice and its reason on the register. For verifiers that cannot be updated, the case for hash-based signatures, which do not rest on lattices, is set out on the [firmware and secure boot card](/technology-options/firmware-secure-boot/).

## Sources

- Anthropic, lattices research artifact (four papers with Lean proofs), formal-math repository, November 30, 2026. [README (GitHub)](https://github.com/anthropics/formal-math/blob/main/lattices/README.md)
- Cryptography Incident Review Group, Initial Assessment of Anthropic's Findings on Lattice Cryptography, November 30, 2026. [Statement (HTML)](https://cirg.org/statements/1/)
- Cryptography Incident Review Group, home page, checked December 1, 2026. [cirg.org](https://cirg.org/)
- UK National Cyber Security Centre, NCSC statement on recent post-quantum cryptography research, Ollie Whitehouse, December 1, 2026. [Statement (HTML)](https://www.ncsc.gov.uk/news/ncsc-statement-on-recent-post-quantum-cryptography-research)
- Vincent Strubel, Quelques remarques sur les dernières publications d'Anthropic en cryptographie, LinkedIn post, December 1, 2026. [Post (LinkedIn)](https://www.linkedin.com/posts/vincent-strubel-7b7056200_quelques-remarques-sur-les-derni%C3%A8res-publications-share-7533414425211375616-EIeC/)
- UK National Cyber Security Centre, Timelines for migration to post-quantum cryptography, version 1.0, March 20, 2025. [Guidance page (HTML)](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines)

## Related pages

- [Hybrid cryptography](/learn/hybrid/)
- [From research to deployment](/learn/explainers/research-to-deployment/)
- [What AI has and has not changed for cryptography](/news/2026/what-ai-has-changed/)
