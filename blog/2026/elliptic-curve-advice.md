---
title: New elliptic curve attacks, and what to do
description: BSI and ANSSI advise replacing 256-bit elliptic curves where post-quantum cannot come soon. New attacks are theoretical; no curve in use is publicly broken.
date: 2026-12-18
authors: [pqc_handbook]
tags: [authority-updates, analysis, germany, france, key-establishment, signatures]
---

On December 18, 2026, Germany's BSI [advised](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/KI-Modelle_Kryptografie_261215.html) replacing 256-bit elliptic curves with curves of at least 384 bits where a move to post-quantum cryptography is not possible soon, and France's ANSSI gave similar advice. Both call it a precaution, after AI-assisted research claimed faster attacks. No curve in use has been publicly broken, and the advice does not replace or delay the [post-quantum migration](/plan/).

{/* truncate */}

## What the research shows

Elliptic curves protect most web connections and many signatures. Their short keys rest on the best known classical attack being slow, and two papers published in December describe attacks that are faster in theory and need no quantum computer:

- [Researchers in Bochum](https://eprint.iacr.org/2026/3187) estimate that their method overtakes the existing attack only far beyond the size of curves in use, such as P-256, P-521 and Ed25519.
- [Kaiyi Zhang](https://hexagonmath.org/2612.02490v1) of Tsinghua University claims a larger improvement, in a preprint that is primarily AI-generated. A weaker form of the result has a machine-checked proof, but the main bound does not, and the preprint states that no part of the work had yet been both checked and understood by a human. By Zhang's loose estimate, [as reported by Scott Aaronson](https://scottaaronson.blog/?p=10496), attacking a 256-bit curve this way would take about 2<sup>151</sup> operations, against about 2<sup>128</sup> for the existing method.

There may be more that is not public. On December 5, Anthropic and OpenAI [said](https://www.anthropic.com/news/joint-statement-cryptography) they had separately found weaknesses in some of the cryptography that protects the internet. They did not name the algorithms, but said the findings do not affect NIST's post-quantum standards, are not an immediate threat to the public, and are unrelated to [Anthropic's November lattice papers](/news/2026/lattice-attack-assessed/). They are withholding their methods, so outsiders cannot check the findings. The New York Times linked them to elliptic curves on December 7, [according to Le Monde Informatique](https://www.lemondeinformatique.fr/cybersecurite-conformite/face-aux-progres-de-l-ia-l-anssi-recommande-de-renforcer-la-cryptographie-rsa-et-ecc); the joint statement does not confirm this.

## What the authorities advise

The BSI added [application notes](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr02102/tr02102_node.html) to its guideline [TR-02102](/standards/national-algorithm-positions/bsi-tr-02102-1/), which recommends rather than binds. If the results are confirmed and improved further, it says, 256-bit and 384-bit curves could both fall below its 120-bit security target. It adds that the work is not yet scientifically validated, that it sees no acute danger, and that the attacks are probably impractical in their present form even for very well-resourced attackers. Its advice has an order: move to quantum-safe cryptography promptly, and only where that cannot happen soon, use the largest practicable classical keys, replacing 256-bit curves first where the risk is highest. It calls the larger keys an interim measure for systems where the change is readily possible, and warns that further AI advances could shorten existing timelines considerably.

France's ANSSI published a [notice](https://cyber.gouv.fr/actualites/courbes-elliptiques-et-transition-post-quantique/) the same day that also recommends rather than binds. It repeats its advice to speed up the post-quantum transition and, as a precaution, recommends curves of at least 384 bits and RSA keys of at least 3072 bits, using the largest sizes possible, as a transitional step where that can be done faster than the transition itself. For key exchange, it recommends adopting hybrid post-quantum mechanisms as soon as possible. For certificates, where it considers post-quantum mechanisms not yet mature enough, it recommends moving to the larger classical signatures now and planning the change of certification authorities straight away, because it takes a long time.

Other changes point the same way. NIST said on December 3 that it will soon release a more aggressive deprecation timeline than the one in [NIST IR 8547](/standards/transition-and-key-management/nist-ir-8547/), without giving dates. Chrome and Microsoft Edge plan to reject public website certificates that depend on a P-256 certification authority by March 15, 2027, and some changes in Windows and at Google's own certification authority come sooner, as the [PKI card](/technology-options/pki/) explains.

## What it means for your plan

If you follow the [core actions](/plan/core-actions/), there is usually no curve for you to change yourself. Keep products updated, and ask suppliers which curves they use and when they will support post-quantum cryptography. If you run a public website, ask your hosting or certificate provider whether any certification authority in your chain uses a P-256 key, when it will be replaced, and whether your site's own key can move off P-256 too.

If you run a program, record the curve as well as the algorithm in your [inventory](/plan/program/inventory/), then treat the two jobs differently:

- **Key establishment.** Go straight to post-quantum where the product supports it, rather than to a larger curve first. A hybrid such as X25519MLKEM768 still contains a 256-bit curve, but it is designed to protect the session as long as either part holds, and the BSI says it can be used in TLS 1.3. A larger curve alone does nothing against a quantum computer.
- **Signatures.** Post-quantum certificates are not yet available everywhere, so this is where a larger classical key is most useful as a stopgap. Start with certification authorities and other long-lived signing keys.
- **Verifiers that cannot be updated.** A larger curve only postpones the problem. Choose a post-quantum scheme before the design freeze, as the [firmware and secure boot card](/technology-options/firmware-secure-boot/) sets out.

Which authority's advice applies to you still depends on where you operate and whom you supply. If none of yours has advised on curve sizes, record the BSI's and ANSSI's advice and your decision on the [register](/templates/records/register/), and look again when NIST publishes its new timeline.

## Sources

- Federal Office for Information Security (BSI), Auswirkungen fortschrittlicher KI-Modelle auf Kryptografie, December 15, 2026, updated December 18, 2026 (in German). [BSI notice (HTML)](https://www.bsi.bund.de/DE/Service-Navi/Presse/Alle-Meldungen-News/Meldungen/2026/KI-Modelle_Kryptografie_261215.html)
- Federal Office for Information Security (BSI), BSI TR-02102, application notes of December 18, 2026 (in German). [BSI TR-02102 page (HTML)](https://www.bsi.bund.de/DE/Themen/Unternehmen-und-Organisationen/Standards-und-Zertifizierung/Technische-Richtlinien/TR-nach-Thema-sortiert/tr02102/tr02102_node.html)
- ANSSI, Courbes elliptiques et transition post-quantique, December 18, 2026 (in French). [ANSSI notice (HTML)](https://cyber.gouv.fr/actualites/courbes-elliptiques-et-transition-post-quantique/)
- NIST, NIST Statement on Implications of Recent Research on Cryptographic Security, December 3, 2026. [Statement (HTML)](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
- Le Monde Informatique, Face aux progrès de l'IA, l'Anssi recommande de renforcer la cryptographie RSA et ECC, December 2026 (in French). [Article (HTML)](https://www.lemondeinformatique.fr/cybersecurite-conformite/face-aux-progres-de-l-ia-l-anssi-recommande-de-renforcer-la-cryptographie-rsa-et-ecc)
- Google, Chrome will soon block certificate chains that include P-256 CA keys, Chrome Root Program announcement, December 4, 2026. [Announcement (HTML)](https://groups.google.com/a/ccadb.org/g/public/c/E4M_IG6VT_o)
- Microsoft, Post-quantum certificate changes coming to Microsoft Edge, December 4, 2026. [Blog post (HTML)](https://blogs.windows.com/msedgedev/2026/12/04/post-quantum-certificate-changes-coming-to-microsoft-edge/)
- Anthropic and OpenAI, Joint statement on recent advances in cryptography, December 5, 2026. [Statement (HTML)](https://www.anthropic.com/news/joint-statement-cryptography)
- Akshima and others, A Subexponential Time Algorithm for Elliptic Curve Discrete Logarithm, IACR ePrint 2026/3187, December 2026. [ePrint](https://eprint.iacr.org/2026/3187)
- Kaiyi Zhang, Elliptic Curve Discrete Logarithms in L[1/2] Time, preprint, December 2026. [Preprint (HTML)](https://hexagonmath.org/2612.02490v1)
- Scott Aaronson, Kaiyi Zhang's (and GPT's) advance on elliptic curve discrete log, Shtetl-Optimized, December 16, 2026. [Blog post](https://scottaaronson.blog/?p=10496)

## Related pages

- [What AI changes for cryptography](/learn/explainers/ai-and-cryptography/)
- [National algorithm positions](/standards/national-algorithm-positions/)
- [Hybrid cryptography](/learn/hybrid/)
