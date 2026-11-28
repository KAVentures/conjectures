# Methodology and contributions

The human requester directed a search for older open non-Graffiti conjectures and authorized archival. ChatGPT (GPT-6.2) proposed the active digit-pair construction, derived the modular coverage and counting argument, checked the inequalities, and prepared the manuscript. Human authorship remains pending. Earlier conjecture and sequence contributions are credited in SOURCES.md.

The discovery conversation used a native Python dynamic program. At archive preparation on 28 November 2026, the equivalent JavaScript verifier body was freshly executed with arbitrary-precision integer counts for all 23 required finite cases, and exact integer parameter inequalities for n=24,...,10000 (9977 checks). All checks passed and the output is recorded. The archived verifier prints the complete finite count table. Its Node subprocess wrapper and full repository CI were not independently executed during upload. The finite counts are part of the proof; the additional parameter tests are only corroboration of the analytic inequalities.

No formal proof assistant or independent human reviewer was used. The full conjecture-harness engine was not executed. Open status, priority, and conjecture-comment date remain unconfirmed.
