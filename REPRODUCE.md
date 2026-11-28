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

## Historical archive (separate from combined current-package checks)


Use Python 3.11+ (standard library only for these three verifiers). From the root:

```sh
python3 conjectures/harmonious-sequential/verify.py
python3 historical/turau-flooding/verify.py
python3 historical/domination-edge-domination/verify.py
```

The harmonious verifier checks the concrete witness and obstruction arithmetic; the proof supplies universal nonexistence of a sequential labeling. Turau's verifier samples the family and exhaustively checks the 24-vertex witness. The cubic-domination verifier reimplements the preprint's finite reduction. The last two are historical results, not new discoveries in this repository.

For the recovered positive p-energy verifier, install dependencies in an isolated environment and use the command in its [package](historical/positive-p-energy/). Its floating-point checks are supplementary to the exact certificate and analytic proof. No claims are made here about re-execution of that historical script.

Do not use Python's -O flag, which disables assertions. Compare results with package expected outputs. No network is needed for the standard-library scripts.

## Cloitre recurrence addition

Run `node conjectures/cloitre-prime-factor/verify.cjs` or the combined verifier. The function body was executed during the upload; recorded output: `PASS 9999 seeds, 99990 stable transitions, 103554 total transitions, max transient 4, 1024 direct block checks (seeds 2..100)`. It checks exact integer transitions for 9,999 seeds and independently checks literal recurrence blocks for seeds 2–100. The analytic stabilization theorem is not inferred from finite experiments. Combined CI status is separate.

## Lee–Tong–Seah conditional note

Run `node conjectures/lee-tong-seah-total-graphs/verify.cjs` or the combined verifier. Exact function body executed during preparation: `PASS 97 pendant-cycle orders for both graph operations; 98 cycle orders for source-consistency check`. The checker verifies graph construction and congruences, not the original authors' definitions or publication priority.

## Riskin–Weidman odd-copy construction

Run `node conjectures/riskin-weidman/verify.cjs` or the combined verifier. Deterministic exact test body executed: `PASS 96 base labelings; 672 odd-copy constructions; 212 outside gcd(r,kp)=1; 74 supplied non-striated labelings; 6 disconnected bases; 384 even-copy obstructions`. Non-striation refers to the tested labeling and factorization, not proof that no striation exists. The earlier conversational random test data were not recovered. The written proof supplies the universal conclusion.

## Cloitre balanced prime factors

Run `node conjectures/cloitre-balanced-prime-factors/verify.cjs` or the combined verifier. Exact function body executed: `PASS distinct-prime imbalance sieve through 1000000; trial-division agreement through 10000; B(x) 100:22, 1000:259, 10000:2623, 100000:25032, 1000000:242055`. The sieve counts distinct odd prime factors and is cross-checked against trial division. Finite counts do not prove the asymptotic or novelty; see the manuscript for the analytic argument.

## Cloitre higher-order Conway power law

Run `node conjectures/cloitre-conway-power-law/verify.cjs` or the combined verifier. The function body was executed during archive preparation; see [expected output](conjectures/cloitre-conway-power-law/expected.txt) for exact integer sample values and totals. Checks include four million generated terms, literal recurrence agreement, OEIS prefix and exact descending-chain telescopes. The universal theorem is analytical, not inferred from these checks.

## Seggelin rotation primes

Run `node conjectures/seggelin-rotation-primes/verify.cjs` or the combined verifier. Exact function body executed: `PASS sharp decimal witness: 5 primes then composite; 250498 central digits in 499 even bases; 70000 exact rotation states`. Trial division certifies the five primes in the known sharpness example; the finite carry and rotation tests supplement the analytic proof, not replace it.

## Hegarty–Larsson Conjecture 6.4

Run `node conjectures/hegarty-larsson-6-4/verify.cjs` or the combined verifier. Function body executed: `PASS 512 parameter triples; 5120000 permutation values; 102400 literal greedy comparisons; maximum observed branch-floor error 7`. Exact finite comparisons are supplementary to the analytical theorem; the observed maximum is not a universal bound.

## Cloitre polynomial-divisor means

Run `node conjectures/cloitre-polynomial-divisors/verify.cjs` or the combined verifier. Exact function body executed: `PASS modular roots and 10000-term lower-rounded sums (d2=2.801406414442, d3=2.198335015052); direct totals N=600 (d2:1597, d3:1288, d4:1083, d5:1018); 2586 off-diagonal pairs in 2555 dyadic quotient groups`. Constants are finite lower approximations, not certified infinite-tail estimates. The universal results are analytic, not inferred from finite experiments.

## Cloitre prime-counting limit

Run `node conjectures/cloitre-prime-counting-limit/verify.cjs` or the combined verifier. Exact BigInt interval function body executed: `PASS Q=100000; primes=9592; 0.4571623253779 < partial sum < 0.4571623253781; 0.0034853 < tail < 0.0045591; 0.46064 < C < 0.46173`. The analytical distribution theorem and tail proof are in the manuscript. No floating-point logarithms are used in the certificate.

## Propper reverse concatenation

Run `node conjectures/propper-reverse-concatenation/verify.cjs` or the combined verifier. Function body executed: `PASS 1227 decimal primes below 10000; largest first witness k=70149 for p=8893; 300 coprime base/prime-power combinations with 900 distinct witnesses; 60 noncoprime combinations; 4500 literal concatenation comparisons`. The analytical proof establishes the infinite result independently of finite searches.

## Earls largest-digit synchronization

Run `node conjectures/earls-largest-digit/verify.cjs` or the combined verifier. Function body executed: `PASS 9 entrance states; max 19 iterations; 41 certificate edges; 882 translated entrance checks; 999999 starting values by backward dynamic programming`. The million-start check uses backward dynamic programming. The finite paths and translation identity prove the universal theorem.

### Propper supplemental verifier

The existing verifier now also executes exact local-period tests and decimal quadratic-bound constructions. The new function body was executed during the update: `PASS 536 full prime-power periods; 1833467 exact residues; 1226 decimal quadratic bound constructions`. Existing recorded output is retained; the combined wrapper was not re-run during this update.

## Goldberger–Neumann determinant inequality

Run `node conjectures/goldberger-neumann-determinant/verify.cjs`. Expected: `PASS 6240 exact rational-family checks; 27 > 26; rank-two witness 28 > 26`. The checker uses exact integer-scaled determinants and minor sums. The symbolic proof handles all real parameters; no formal certification. Checker body executed during upload; combined CI not yet verified.

## Zumkeller divisor prefix codes

Run `node conjectures/zumkeller-prefix-code/verify.cjs`. Expected: `PASS exact prime and binary prefix checks for 2047, 4095, 65535 divisors (n=11,12,16)`. Exact trial division and exhaustive BigInt divisor enumeration; lexicographic adjacency suffices for prefix checking. The two universal theorems rely on the analytic proof, not finite computation. Checker body executed during upload; combined CI not yet verified.

## Cloitre quadratic floor iteration

Run `node conjectures/cloitre-quadratic-floor-iteration/verify.cjs` or the combined verifier. Exact function body executed: `PASS 2000000 odd seeds, 10000 exact BigInt recurrence steps; all predicted gaps observed for z=1..20; first z=2 violation n=838, a(n)=3363, error=11; maxima 1:11,2:17,3:13,4:19,5:15,6:21,7:17,8:27,9:21,10:31,11:25,12:31,13:29,14:33,15:33,16:35,17:37,18:39,19:41,20:41`. The checker uses integer square roots and independent BigInt recurrence checks. Finite tests supplement the analytic proof; the combined wrapper and CI were not independently executed.

## Murthy–Srikanth greedy composite gaps

Run `node conjectures/murthy-srikanth-composite-gaps/verify.cjs`. Expected: `PASS 54 published terms, 6000 exact greedy transitions, six seeds and eligible gaps through 100`. Exact trial division and literal greedy search. Finite corroboration only; universal proof is analytic. Checker body executed during upload; combined CI not yet verified.

## Van der Sanden True Already

Run `node conjectures/van-der-sanden-true-already/verify.cjs` or the combined verifier. New exact function body executed: `PASS 39 bases (2..40); 223938 transitions; 1008 independent candidate searches; decimal a(332)=20, base-four a(22)=8; examples 2:4:2,3:10:6,4:22:8,5:42:10,8:170:16,10:332:20,16:1362:32,32:10914:64,40:21322:80`. Independent candidate searches verify the first counterexamples, not historical intent. Combined CI not run in this session.

## Van der Sanden digit-count recurrence

Run `node conjectures/van-der-sanden-digit-count/verify.cjs`. Expected: `PASS bases 2..30, 71978 exact transitions, 72 published decimal terms; first multiples 2:4,2; 3:10,6; 4:22,8; 5:42,10; 6:72,12; 7:114,14; 8:170,16; 9:242,18; 10:332,20`. The checker implements exact digit counts and cross-checks literal search in bases 2 through 10. The universal theorem is analytic; checker body executed during upload, combined CI not yet verified.

## Zumkeller repdigit partitions

Run `node conjectures/zumkeller-repdigit-partitions/verify.cjs` or the combined verifier. New exact function body executed: `PASS 100001 decimal DP values; 1089 independent enumeration comparisons; 435 generic vectors checked for uniqueness in bases 2..5; P(60)=38; maximum 378 at 78895; difference range -189..250`. Finite domains supplement the proof; combined CI was not executed in this update.

## Karttunen binary polynomial divisibility

Run `node conjectures/karttunen-binary-polynomial/verify.cjs`. Expected: `PASS 695 odd-base/seed/bit cases; exact multiplicities, Games-Chan complexity, and 10 published terms`. Exact modular arithmetic, GF(2) coefficient transformation, and independent Games–Chan recursion. The checker body was executed during upload; the analytic proof is universal and combined CI is separate.

## Cube-sum permutations

Run `node conjectures/cube-sum-permutations/verify.cjs`. Expected: `PASS 240 permutations, 124 Hall obstructions, 192 induction base cases, 638 larger constructive checks`. The finite matching certificates for 173..364 are a necessary part of the proof; negative instances give explicit Hall obstructions. Larger construction checks are corroborative. Checker body executed during upload, combined CI not yet verified.

## Stephan squarefree kernel

Run `node conjectures/stephan-squarefree-kernel/verify.cjs` or the combined verifier. New exact function body executed: `PASS 200000 kernels; 10000 independent trial factorizations; 21 offsets; 406 large-kernel family members and 105 small-kernel exceptions; 20 published prefix terms; 26057 square-divisor pairs in 26046 spacing groups`. The checker verifies the finite classification and spacing inequalities, not the limiting constants or priority. Combined CI was not executed in this update.

## Earls palindromic semiprimes

Run `node conjectures/earls-palindromic-semiprimes/verify.cjs` or the combined verifier. New exact function body executed: `PASS 304 restricted palindromic primes; 46360 unordered pairs; 16 palindromic products; 19507 carry-lemma tests in bases 2..16`. The checker verifies a finite classification and carry criterion, not priority. Combined CI was not executed in this update.

## Mohar Laplacian-angle counterexample

Run `python3 conjectures/mohar-laplacian-angle/verify.py` (standard library only, assertions enabled). The checker verifies two explicit rotation systems, exact integer spectral identities, nonisomorphism and 112 generated/replayed finite-CSP connectivity certificates. Compare stdout to [expected output](conjectures/mohar-laplacian-angle/expected.txt). The separate optional discovery script requires NumPy and NetworkX. See the [methodology](conjectures/mohar-laplacian-angle/METHODOLOGY.md) for what was executed.

## Layman generalized greedy pairs

Run `node conjectures/layman-greedy-pairs/verify.cjs` (no dependencies). It checks 255 distinct rational parameters and 2,550,000 generated pairs, using integer arithmetic, with certified square-root brackets for the weaker error bound. See [expected output](conjectures/layman-greedy-pairs/expected.txt) and the [proof](conjectures/layman-greedy-pairs/paper/paper.md).

## Reble factorial partition

Run `node conjectures/reble-factorial-partition/verify.cjs` (no dependencies). It checks 4999 explicit partitions, 54979 disjoint swaps, independently factored ratio exponents and 319 small-range prime requirements. See [expected output](conjectures/reble-factorial-partition/expected.txt) and the [universal proof](conjectures/reble-factorial-partition/paper/paper.md).

## Murthy digit permutation

Run `python3 conjectures/murthy-digit-permutation/verify.py` (standard library only, assertions enabled). The program generates and checks explicit witnesses for 992 indices and verifies seven recorded witnesses, covering n=1,...,999. This finite base is required by the [proof](conjectures/murthy-digit-permutation/paper/paper.md); the arbitrary-interval theorem handles every n>=1000 analytically. See [expected output](conjectures/murthy-digit-permutation/expected.txt).

## Murthy digit-sum multiplicity

Run `node conjectures/murthy-digit-sum-multiplicity/verify.cjs` (standard library only). It checks all 23 required finite counts with arbitrary-precision integers and 9977 supplemental parameter inequalities. Compare [expected output](conjectures/murthy-digit-sum-multiplicity/expected.txt). The finite base is required by the [proof](conjectures/murthy-digit-sum-multiplicity/paper/paper.md); n>=24 is handled analytically.

## Murthy–Srikanth palindromic multiples

Run `python3 conjectures/murthy-srikanth-palindromic-multiples/verify.py` (standard library only, assertions enabled). The 23 required finite witnesses, 977 additional witnesses and 937 parameter checks were rerun successfully. Compare [expected output](conjectures/murthy-srikanth-palindromic-multiples/expected.txt). The finite base is required by the [proof](conjectures/murthy-srikanth-palindromic-multiples/paper/paper.md); existence for n>=24 and the exponential bound for n>=64 are analytic.

## Murthy–Srikanth palindromic digit-sum divisibility

Run `python3 conjectures/murthy-srikanth-palindrome-digit-sum/verify.py` (standard library only, assertions enabled). The 127 required exact finite witnesses and 873 supplemental constructive witnesses passed. Compare [expected output](conjectures/murthy-srikanth-palindrome-digit-sum/expected.txt). The [proof](conjectures/murthy-srikanth-palindrome-digit-sum/paper/paper.md) covers n>=128 analytically.

## Stephan minimax-tree enumeration

Run `node conjectures/stephan-minimax-trees/verify.cjs`. Exact BigInt function body executed: 101 even-index identities through order 200 and 16 prefix checks passed. Compare [expected output](conjectures/stephan-minimax-trees/expected.txt). The proof is analytical and independent of finite checks.

## McGarvey Fibonacci remainder sums

Run `node conjectures/mcgarvey-fibonacci-remainders/verify.cjs`. Exact BigInt function body executed: `PASS 8 parameters; indices 4..350; 2776 sum comparisons; 243592 Lucas identities; 243592 exact remainder identities; 20 OEIS prefix checks`. Compare [expected output](conjectures/mcgarvey-fibonacci-remainders/expected.txt). The proof is analytical and independent of finite checks.

## McGarvey squarefreeness and polygonal conjectures

Run `node conjectures/mcgarvey-squarefreeness/verify.cjs`. Exact function body executed: `PASS 4 modular cycles; 22 cycle edges; 13 positive terms (n=2..14); both polygonal representations; all divisibility classifications; 18/90 density certificate; b_10 has 427 digits and is divisible by 361`. Compare [expected output](conjectures/mcgarvey-squarefreeness/expected.txt). Modular cycles are exact finite certificates; large-integer tests supplement the analytical identities.
