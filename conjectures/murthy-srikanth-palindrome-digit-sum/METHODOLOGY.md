# Methodology and contributions

The human requester directed a search for older open non-Graffiti conjectures and authorized archival. ChatGPT (GPT-6.2) developed the fixed-sum coefficient-transfer construction, cyclic group expansion, divisibility lemma and analytic capacity bounds. Human authorship remains pending. Earlier OEIS contributors and Robert Israel's related outer-digit construction are credited in SOURCES.md.

At archive preparation the original Python verifier was recovered from the working container and rerun successfully on 28 November 2026. All 127 required finite witnesses and 873 additional constructive witnesses passed exact residue, digit-sum and palindrome checks. The code is transcribed from the executed original and its observed stdout is recorded. The finite base is required by the proof as written; the additional witnesses are supplemental.

A small omission was identified in the original conversation's analytic allocation argument: an even-length palindrome may need a one-variable shift to meet the parity alignment for its groups. The archived proof explicitly budgets this shift; the original verifier already implemented it. The threshold n>=128 is unchanged.

No formal proof assistant or independent human reviewer was used. The full conjecture-harness engine was not executed. Repository-wide CI has not yet been verified. This is a complete candidate, not an independently established first resolution.
