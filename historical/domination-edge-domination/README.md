# Domination versus edge domination

Koyar Afrasyab, *A 50-Vertex Cubic Counterexample to the Domination-versus-Edge-Domination Conjecture*, [arXiv:2609.10783](https://arxiv.org/abs/2609.10783), September 2026. The full proof, original certificate documentation and appendix are in the canonical preprint; the [reimplementation](verify.py) replays the finite lower-bound calculation from its displayed clauses.

Baste, Fürst, Henning, Mohr and Rautenbach conjectured ordinary domination ≤ edge domination for regular graphs of positive degree. The paper computes ordinary domination 16 and edge domination 15 on a previously public cubic graph of order 50. The graph itself is credited to the earlier TxGraffiti release and is not new.

Run `python3 verify.py` (standard library). During this archive pass, the finite matching/set-cover calculation was rerun on all 1,048,576 clause subsets; 5,931 residual cases had minimum total 16. The published proof supplies the reduction and graph attribution. The original ancillary proof-tree certificate was not separately replayed in this pass. See [sources](SOURCES.md).
