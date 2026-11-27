#!/usr/bin/env python3
"""Exact certificate. No external dependencies."""
from itertools import combinations
from collections import Counter

q = 10100
n = 100
A = [next(x for x in range(i, q, 100)
          if x % 101 == (pow(2, i, 101) - 1) % 101)
     for i in range(n)]
assert pow(2, 50, 101) == 100
assert pow(2, 20, 101) == 95
assert len(set(A)) == n
assert len({(a-b) % q for a in A for b in A if a != b}) == n*(n-1)
assert A[0] == 0 and A[1] == 1
assert (A[12], A[87]) == (5812, 4287)
S = {(a+b) % q for a,b in combinations(A, 2)}
R = set(range(q)) - S
assert len(S) == 4950 and len(R) == 5150
assert 0 in R and set(A[1:]) <= S
assert 10099 in S and 10099 not in A
E = list(combinations(A, 2)) + [(0,s) for s in sorted(R-{0})] + [(1,10099)]
V = set(A) | (R-{0}) | {10099}
assert len(V) == 5250 and len(E) == q
assert {x for e in E for x in e} == V
assert all(0 <= v < q for v in V)
assert all(a != b for a,b in E)
assert len({tuple(sorted(e)) for e in E}) == q
assert Counter((a+b) % q for a,b in E) == Counter(range(q))
# Connectivity: every nonclique vertex has its unique attachment to the clique.
assert all(a in A or b in A for a,b in E)
assert len([e for e in E if e[0] in A and e[1] in A]) == 4950
count = sum(98-h for h in range(1,11))
distinct = count-98
diameter = (q-1)//2
lower = distinct*(distinct+1)//2
upper = sum(range(1,11))*diameter
assert (count, distinct, diameter, lower, upper) == (925,827,5049,342378,277695)
assert lower > upper
print("vertices=5250 edges=10100 residues=10100")
print("short_difference_lower=342378 upper=277695")
print("PASS: explicit certificate and obstruction arithmetic")
