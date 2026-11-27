from collections import deque
from itertools import combinations

def graph(k,m):
    n=k*(2*m+1)
    a=[set() for _ in range(n+k)]
    def add(u,v):
        a[u].add(v)
        a[v].add(u)
    for i in range(n-1):
        add(i,i+1)
    S=[]
    for i in range(k):
        c=m+i*(2*m+1)
        S.append(c)
        for v in (c-1,c,c+1):
            add(n+i,v)
    return a,S

def flood(a,S):
    msg={(u,v) for u in S for v in a[u]}
    r=0
    while msg:
        r+=1
        received={}
        for u,v in msg:
            received.setdefault(v,set()).add(u)
        msg={(v,w) for v,prev in received.items() for w in a[v]-prev}
        if r>2*len(a)+2:
            raise RuntimeError("unexpected nontermination")
    return r

def ecc(a,S):
    d={s:0 for s in S}
    q=deque(S)
    while q:
        u=q.popleft()
        for v in a[u]:
            if v not in d:
                d[v]=d[u]+1
                q.append(v)
    assert len(d)==len(a)
    return max(d.values())

for k in range(4,9):
    for m in range(2,7):
        a,S=graph(k,m)
        assert flood(a,S)==m+1
        assert min(ecc(a,[i]) for i in range(len(a)))==k*m+k//2
print("family sample: 25 instances passed")
a,S=graph(4,2)
assert len(a)==24
rad=min(ecc(a,[i]) for i in range(len(a)))
assert rad==10 and flood(a,S)==3
optimal=min(flood(a,s) for s in combinations(range(len(a)),4))
assert optimal==3 and 4*optimal<rad+3
print("24 vertices, radius=10, optimal flooding=3")
