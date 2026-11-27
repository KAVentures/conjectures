# Reproduction

Use Python 3.11+ (standard library only for these three verifiers). From the root:

```sh
python3 conjectures/harmonious-sequential/verify.py
python3 historical/turau-flooding/verify.py
python3 historical/domination-edge-domination/verify.py
```

The harmonious verifier checks the concrete witness and obstruction arithmetic; the proof supplies universal nonexistence of a sequential labeling. Turau's verifier samples the family and exhaustively checks the 24-vertex witness. The cubic-domination verifier reimplements the preprint's finite reduction. The last two are historical results, not new discoveries in this repository.

For the recovered positive p-energy verifier, install dependencies in an isolated environment and use the command in its [package](historical/positive-p-energy/). Its floating-point checks are supplementary to the exact certificate and analytic proof. No claims are made here about re-execution of that historical script.

Do not use Python's -O flag, which disables assertions. Compare results with package expected outputs. No network is needed for the standard-library scripts.
