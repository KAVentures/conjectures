import networkx as nx, itertools as it, numpy as np
X=range(4); pairs=list(it.combinations(X,2))
base=[(x,4+i) for i,p in enumerate(pairs) for x in p]
base2=[(x,4+i) for i,p in enumerate(pairs) for x in X if x not in p]
possible=[(4+i,4+j) for i,j in it.combinations(range(6),2) if set(pairs[i])&set(pairs[j])]
def sig(G):
 A=np.asarray(nx.laplacian_matrix(G,nodelist=list(range(len(G)))).todense(),dtype=np.int64); n=len(G); B=np.eye(n,dtype=np.int64); d=[]
 for k in range(n):
  B=B@A%1000000007; d.append(np.diag(B).copy())
 return sorted(map(tuple,np.array(d).T))
for mask in range(1<<len(possible)):
 h=[e for i,e in enumerate(possible) if mask>>i&1]
 G=nx.Graph(base+h); H=nx.Graph(base2+h)
 if min(dict(G.degree()).values())<3:continue
 if sig(G)!=sig(H):continue
 if nx.is_isomorphic(G,H):continue
 if min(nx.node_connectivity(G),nx.node_connectivity(H))<3:continue
 if not all(nx.check_planarity(g)[0] for g in (G,H)):continue
 print('FOUND',h,flush=True);break
else: print('none')
