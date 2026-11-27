# Reproduction

From the repository root, use Python 3.11 or later (standard library only):

```sh
python3 conjectures/harmonious-sequential/verify.py
```

Compare stdout to [expected_output.txt](conjectures/harmonious-sequential/expected_output.txt). Read [the proof](conjectures/harmonious-sequential/paper/paper.md) for the universal obstruction: the script checks the explicit graph, modular labeling, and arithmetic, not every possible integer labeling. Do not run with Python's -O flag, which disables assertions. No network or third-party packages are needed.

---

## Six additional packages and combined verification

Each package has an overview, standalone Markdown manuscript (GitHub math syntax), source audit, dependency-free CommonJS checker and exact expected output. Run with Node.js 22 (or another modern Node supporting BigInt), no npm install:

```sh
node scripts/verify-all.cjs
````

Individual checks: `node conjectures/<id>/verify.cjs`.

The combined repository-level script runs every listed checker (Python 3.11+ for the existing harmonious–sequential package; Node 22 for the six new packages) and compares its stdout with the recorded expected output. The checks were executed as the same JavaScript function bodies in the authoring environment on 2026-11-27; the Node subprocess wrapper and CI have not yet been executed at the time of this initial upload. No formal proof assistant is used. The binary proof check is an exact finite verification of algebraic coefficient identities, not a random simulation or proof of almost-sure normality. The power checker validates modular identities rather than evaluating approximate trigonometric sums. The discrepancy checker uses exact integer orthogonality and weaker rational-constant checks. The triangle checker is required for the finite base of the induction and also directly compares the greedy rule through row 60. The two remaining checkers corroborate generating function coefficients and classical identities. Universal analytic arguments are in the manuscripts.

Expected results:

- binary-reciprocals: PASS binary reciprocal identities and fresh-variable coefficients for 1024 prefixes
- cooper-power-sums: PASS signed identity and arc hypotheses for 609 primes <= 10000
- cooper-discrepancy: PASS exact Fourier identity and weaker rational-constant discrepancy checks for 17 primes <= 61
- quet-triangle: PASS rows 5..2000, M_2000=2073910, exceptional rows [6], direct gcd comparison through row 60
- stephan-growth: PASS recurrence, product and coefficient sandwich through n=512
- irreducible-partitions: PASS classical representation identities and direct irreducibility examples through n=240
