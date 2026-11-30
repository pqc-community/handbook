---
title: HAWK withdrawn from NIST's signature on-ramp
description: HAWK's designers withdrew it from NIST's additional signature process after an AI-assisted attack; FIPS 204 and FIPS 205 remain the signatures to plan with.
date: 2026-07-29
authors: [pqc_handbook]
tags: [standards-and-protocols, nist, signatures]
---

On July 29, 2026, the team behind HAWK, one of nine third-round candidates in [NIST's process for additional post-quantum signatures](/standards/post-quantum/nist-ir-8610/), [withdrew it](https://hawk-sign.info/) after a new attack found with an AI model. HAWK was never a standard, so no deployed system has to change, but the withdrawal shows why only [published standards](/standards/post-quantum/) belong in plans and purchases.

{/* truncate */}

## What happened

On July 28, Anthropic [reported](https://www.anthropic.com/research/discovering-cryptographic-weaknesses) that one of its researchers, working with its AI model, had reduced the estimated cost of recovering a HAWK-256 key from about 2<sup>64</sup> to 2<sup>38</sup> operations. The attack still takes exponential time, and Anthropic states that it has no practical impact on today's systems because HAWK was not in production use. The next day the HAWK team announced on its site that it had withdrawn HAWK from NIST's process because of the attack and that HAWK should not be used. Eight candidates remain in the third round that [NIST IR 8610](/standards/post-quantum/nist-ir-8610/) began in May.

## What it does not change

The withdrawal changes no standard, date or obligation. ML-DSA in [FIPS 204](/standards/post-quantum/fips-204/) and SLH-DSA in [FIPS 205](/standards/post-quantum/fips-205/) are untouched, and the additional-signature process exists precisely to test candidates in public before any of them is standardized.

## What it means for your plan

If you follow the [core actions](/plan/core-actions/), nothing changes: a supplier offering a candidate scheme as its post-quantum signature should be asked which published standard it supports instead. If you run a program, plan signatures with FIPS 204 and FIPS 205, treat any third-round scheme as horizon scanning rather than something to deploy, and keep the [ability to change algorithm again](/plan/program/changing-algorithms-again/) in case a later standard suits a system better.

## Sources

- NIST, Round 3 Additional Signatures. [NIST project page](https://csrc.nist.gov/projects/pqc-dig-sig/round-3-additional-signatures)
- NIST, Status Report on the Second Round of the Additional Digital Signature Schemes for the NIST Post-Quantum Cryptography Standardization Process, NIST IR 8610, May 14, 2026. [Publication page (HTML)](https://csrc.nist.gov/pubs/ir/8610/final)
- HAWK submission team, Hawk is withdrawn from NIST's ongoing additional signature scheme standardisation process, July 29, 2026. [HAWK site](https://hawk-sign.info/)
- Anthropic, Discovering cryptographic weaknesses with Claude, July 28, 2026. [Research post](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)

## Related pages

- [Reading "quantum-safe" claims](/learn/explainers/quantum-safe-claims/)
- [From research to deployment](/learn/explainers/research-to-deployment/)
