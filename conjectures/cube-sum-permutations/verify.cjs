'use strict';
function check(){
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 function cubes(n){const c=[];for(let j=2;j*j*j<=2*n;j++)c.push(j*j*j);return c;}
 function certify(n){
  const c=cubes(n),adj=Array.from({length:n+1},(_,u)=>u===0?[]:c.map(x=>x-u).filter(v=>v>=1&&v<=n));
  const mate=Array(n+1).fill(0);
  for(let i=1;i<=n;i++){
   const U=new Set(),V=new Set();
   function aug(u){U.add(u);for(const v of adj[u]){if(V.has(v))continue;V.add(v);if(mate[v]===0||aug(mate[v])){mate[v]=u;return true;}}return false;}
   if(!aug(i)){
    const neighbors=new Set();for(const u of U)for(const v of adj[u])neighbors.add(v);
    ok([...U].every(u=>u>=1&&u<=n)&&V.size===neighbors.size&&[...V].every(v=>neighbors.has(v))&&V.size<U.size);
    return null;
   }
  }
  const p=mate.slice(1);
  ok(p.length===n&&new Set(p).size===n&&p.every((u,i)=>u>=1&&u<=n&&c.includes(u+i+1)));
  return p;
 }
 const saved=new Map(),small=[];let positive=0,negative=0;
 for(let n=1;n<=364;n++){const p=certify(n);if(p){positive++;if(n<173)small.push(n);else saved.set(n,p);}else{negative++;ok(n<173);}}
 const expected=[7,19,26,37,44,56,63,66,68,80,82,85,87,98,100,103,105,110,112,115,116,117,118,119,120,121,122,123,124,125,126,127,128,129,130,131,132,133,135,147,149,150,151,152,155,156,159,171];
 ok(JSON.stringify(small)===JSON.stringify(expected)&&positive===240&&negative===124&&saved.size===192);
 function construct(n){
  const p=Array(n),original=n,blocks=[];let c=2;
  while((c+1)**3<=2*n)c++;
  while(n>=365){while(c**3>2*n)c--;const m=c**3-n-1;ok(m>=173&&m<n&&2*m<c**3);blocks.push([m,n,c**3]);n=m;}
  const q=saved.get(n);ok(!!q);for(let i=0;i<n;i++)p[i]=q[i];
  for(const [m,end,sum] of blocks)for(let i=m+1;i<=end;i++)p[i-1]=sum-i;
  const set=new Set(cubes(original));ok(new Set(p).size===original&&p.every((v,i)=>v>=1&&v<=original&&set.has(v+i+1)));
 }
 let samples=0;for(let n=365;n<=1000;n++){construct(n);samples++;}for(const n of [10000,100000]){construct(n);samples++;}
 return 'PASS 240 permutations, 124 Hall obstructions, 192 induction base cases, '+samples+' larger constructive checks';
}
console.log(check());
