"""Reimplementation of the exact set-cover audit in arXiv:2609.10783.
The clauses are from the credited prior TxGraffiti release.
"""
from array import array
from functools import lru_cache

clauses=[[1,9,-11],[-4,-10,-13],[1,-9,-14],[2,6,14],[-5,-6,15],
         [2,-3,15],[3,5,-9],[-6,-12,-15],[-1,5,-11],[4,-7,-15],
         [-2,8,-12],[3,9,11],[-4,-8,10],[7,-8,13],[4,7,-13],
         [-2,-7,14],[-3,11,-14],[8,10,12],[-10,12,13],[-1,-5,6]]
occ=[[] for _ in range(30)]
for j,clause in enumerate(clauses):
    for z in clause:
        occ[2*(abs(z)-1)+(z>0)].append(j)
assert all(len(o)==2 for o in occ)
# Reconstruct the cubic graph and check the matching.
E=[(2*j,2*j+1) for j in range(15)]+[(i,30+j) for i,o in enumerate(occ) for j in o]
assert len(E)==len(set(E))==75
adj=[set() for _ in range(50)]
for u,v in E:
    adj[u].add(v)
    adj[v].add(u)
assert all(len(a)==3 for a in adj)
seen={0}
while True:
    new=seen|set().union(*(adj[u] for u in seen))
    if new==seen:
        break
    seen=new
assert len(seen)==50
assert all(u<30 or v<30 for u,v in E)
# The 15 pair edges form a maximal matching; a cubic edge covers <=5 edges.
assert len(E)//5==15
ends=[sum(1<<j for j in o) for o in occ]
nbr=[0]*20
for a,b in occ:
    nbr[a]|=1<<b
    nbr[b]|=1<<a
ALL=(1<<20)-1
nu=array('B',[0])*(1<<20)
for U in range(1,1<<20):
    b=U&-U
    v=b.bit_length()-1
    R=U^b
    best=nu[R]
    X=nbr[v]&R
    while X:
        c=X&-X
        X^=c
        best=max(best,1+nu[R^c])
    nu[U]=best

def unsafe(T):
    return [j for j in range(15) if not T&ends[2*j] or not T&ends[2*j+1]]

def tau(T,bad):
    req=[tuple(i for i,o in enumerate(occ) if j in o)
         for j in range(20) if not T>>j&1]+[(2*j,2*j+1) for j in bad]
    covers=[0]*30
    for r,opts in enumerate(req):
        for i in opts:
            covers[i]|=1<<r
    @lru_cache(None)
    def f(R):
        if not R:
            return 0
        r=min((i for i in range(len(req)) if R>>i&1),key=lambda i:len(req[i]))
        return 1+min(f(R&~covers[e]) for e in req[r])
    return f((1<<len(req))-1)

res=0
least=99
for T in range(1<<20):
    t=T.bit_count()
    U=ALL^T
    bad=unsafe(T)
    bound=t+max(U.bit_count()-nu[U],len(bad))
    if bound<=15:
        res+=1
        exact=t+tau(T,bad)
        least=min(least,exact)
        assert exact>=16
assert res==5931 and least==16
print("clause subsets=1048576 residual=5931 min residual total=16")
print("gamma=16, gamma_e=15")
