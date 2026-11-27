# Status and evidence policy

Separate three axes: (1) mathematical completeness, (2) evidence of open status at discovery, (3) publication priority. A complete candidate has a self-contained proof or exact counterexample reviewed internally, not independent referee validation. A primary-source open marker is evidence that a problem was considered unresolved, not proof of novelty. A bounded search cannot establish absence of earlier proofs. Independent certification requires independent expert review and a documented priority assessment. No package is automatically promoted by green CI.

Do not count partial bounds, failed attempts, rediscoveries or unverified arguments as new conjecture resolutions. Corrections must be visible and versioned; do not silently erase prior errors. Distinguish original contributions from existing methods and disclose the model, human role, actual computations and limitations. Do not claim authorship without human approval. Include exact reproducibility commands and distinguish executed checks from proposed checks.

## Evidence categories for the research archive

- `candidate-primary-open-marker`: primary recent open marker checked; priority remains unconfirmed.
- `candidate`: dated conjecture statement checked, no exact prior proof located in bounded searches. Does not certify current open status.
- `candidate-prior-related`: complete draft in stated scope, with classical or prior related work limiting novelty confidence. Excluded from the strongest novelty count.
- `candidate-date-unverified`: current statement and complete draft, but entry creation does not establish comment age. Excluded from the verified-age count.
- `excluded`: known prior implication/enumeration or inadequate evidence for a new contribution. Tracked in NOVELTY.md only.

No entry is a certified first resolution. Finite tests supplement the proofs; the Quet proof specifically requires its finite base and analytic induction. The six new packages are provisional; do not promote them based on green CI.

- `conditional-source-interpretation`: complete theorem for explicitly stated definitions, but original conjecture scope or terminology not verified and source conflict unresolved. Excluded from conjecture-resolution, verified-open and novelty counts. A passing verifier does not resolve source interpretation.
