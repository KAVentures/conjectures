# Reproduction

From the repository root, use Python 3.11 or later (standard library only):

```sh
python3 conjectures/harmonious-sequential/verify.py
```

Compare stdout to [expected_output.txt](conjectures/harmonious-sequential/expected_output.txt). Read [the proof](conjectures/harmonious-sequential/paper/paper.md) for the universal obstruction: the script checks the explicit graph, modular labeling, and arithmetic, not every possible integer labeling. Do not run with Python's -O flag, which disables assertions. No network or third-party packages are needed.
