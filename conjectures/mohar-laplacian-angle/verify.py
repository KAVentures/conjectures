"""Exact verification of Mohar's Conjecture 2 counterexample."""
from itertools import combinations
from pathlib import Path
import hashlib
from finite_csp import solve, replay
X=tuple(range(4)); Y=tuple(range(4,10)); V=X+Y
pairs=list(combinations(X,2))
extra=[(4,6),(4,7),(4,8),(5,6),(5,9)]
def edges(switch):
    return sorted([(x,y) for y,p in zip(Y,pairs) for x in X if (x in p)!=switch]+extra)
def adj(E):
    a={v:set() for v in V}
    for u,v in E:
        assert u!=v and v not in a[u]
        a[u].add(v);a[v].add(u)
    return a
def mul(A,B):
    return [[sum(a*b for a,b in zip(row,col)) for col in zip(*B)] for row in A]
def eye(n):return [[int(i==j) for j in range(n)] for i in range(n)]
def lap(a):return [[len(a[i]) if i==j else -int(j in a[i]) for j in V] for i in V]
def reach(a,S):
    todo=[min(set(V)-S)];seen=set(todo)
    for v in todo:
        for w in a[v]-S-seen:
            todo.append(w);seen.add(w)
    return seen
rotations=[
 {0:[4,5,6],1:[4,8,7],2:[7,9,5],3:[6,9,8],4:[0,6,8,1,7],5:[2,9,6,0],6:[5,3,4,0],7:[1,2,4],8:[3,1,4],9:[3,5,2]},
 {0:[9,8,7],1:[5,6,9],2:[4,8,6],3:[4,5,7],4:[2,6,3,7,8],5:[3,6,1,9],6:[1,5,4,2],7:[0,4,3],8:[0,2,4],9:[1,0,5]}
]
def faces(a,rot):
    assert all(set(rot[v])==a[v] and len(rot[v])==len(a[v]) for v in V)
    pending={(u,v) for u in V for v in a[u]};fs=[]
    while pending:
        start=min(pending);cur=start;face=[]
        while True:
            assert cur in pending
            pending.remove(cur);u,v=cur;face.append(u)
            cur=(v,rot[v][(rot[v].index(u)+1)%len(rot[v])])
            if cur==start:break
        fs.append(face)
    return fs
def linear(a,relation,rhs):return dict(kind='linear',coefficients=a,relation=relation,rhs=rhs)
for name,expected in [('finite_csp.py','426c81b16d1901a465fb696e49815cdbb3119d7f'),('runtime.py','5141cfb5277f9659199b2221fb90102b2ef66289')]:
    b=Path(__file__).with_name(name).read_bytes()
    assert hashlib.sha1(b'blob '+str(len(b)).encode()+b'\0'+b).hexdigest()==expected
count=0
for switch,rot in zip([False,True],rotations):
    E=edges(switch);a=adj(E)
    assert len(E)==17 and len(reach(a,set()))==10
    fs=faces(a,rot)
    assert len(V)-len(E)+len(fs)==2
    for k in (0,1,2):
        for S in combinations(V,k):
            R=tuple(v for v in V if v not in S)
            assert reach(a,set(S))==set(R)
            n=len(R); domains=[[0]]+[[0,1] for _ in range(n-1)]
            constraints=[linear([1]*n,'ge',1)]
            for u,v in E:
                if u in R and v in R:
                    coef=[int(w==u)-int(w==v) for w in R]
                    constraints.append(linear(coef,'eq',0))
            spec=dict(domains=domains,constraints=constraints)
            res=solve(spec)
            assert res['status']=='refuted' and replay(spec,res['certificate'])=='refuted'
            count+=1
A,B=[adj(edges(s)) for s in (False,True)]
assert not any(len(A[v])==3 and all(len(A[w])==3 for w in A[v]) for v in V)
assert len(B[0])==3 and all(len(B[w])==3 for w in B[0])
L,M=lap(A),lap(B)
T=[[1-2*int(i==j) if i in X and j in X else 2*int(i==j) if i in Y and j in Y else 0 for j in V] for i in V]
assert mul(T,T)==[[4*int(i==j) for j in V] for i in V]
assert mul(mul(T,L),T)==[[4*x for x in row] for row in M]
P=R=eye(10);traces=[0]
for k in range(11):
    d=[P[i][i] for i in V];e=[R[i][i] for i in V];assert d==e
    if k:traces.append(sum(d))
    P=mul(P,L);R=mul(R,M)
c=[1]
for k in range(1,11):
    q=-sum(c[k-i]*traces[i] for i in range(1,k+1));assert q%k==0;c.append(q//k)
assert c==[1,-34,501,-4190,21861,-73570,159181,-212830,159112,-50560,0]
assert count==112
print('PASS Mohar: two planar 3-connected graphs, 112 replayed connectivity certificates, exact spectral moments and nonisomorphism')
