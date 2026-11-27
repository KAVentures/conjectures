'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let state=20060509;
 function rand(n){state=(Math.imul(state,1664525)+1013904223)>>>0;return Math.floor(state*n/4294967296)}
 function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rand(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
 const range=n=>Array.from({length:n},(_,i)=>i);
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
 let bases=0,expanded=0,outside=0,nonStriation=0,disconnected=0,even=0;
 function checkBase(p,r,E,f){
  const q=p*r,degree=Array(p).fill(0),s=Array(p).fill(0);
  assert(E.length===q&&new Set(f).size===q&&f.every(x=>x>=1&&x<=q),"base labels");
  E.forEach(([u,v,j],i)=>{assert(u!==v,"loop");degree[u]++;degree[v]++;s[u]+=f[i];s[v]+=f[i]});
  assert(degree.every(x=>x===2*r)&&new Set(s.map(x=>x%p)).size===p,"base graceful");
  for(let j=0;j<r;j++){const deg=Array(p).fill(0);for(const [u,v,h] of E)if(h===j){deg[u]++;deg[v]++}assert(deg.every(x=>x===2),"factor")}
  const striated=range(r).every(j=>new Set(f.filter((_,i)=>E[i][2]===j).map(x=>x%p)).size===p);
  if(!striated)nonStriation++;
  const reachable=new Set([0]);let before;do{before=reachable.size;for(const [u,v] of E){if(reachable.has(u)||reachable.has(v)){reachable.add(u);reachable.add(v)}}}while(before!==reachable.size);
  if(reachable.size<p)disconnected++;
  bases++;
  for(const k of [1,3,5,7,9,11,15]){
   const seen=new Set(),w=Array(k*p).fill(0),a=Math.floor(r/2)+1;
   for(let t=0;t<k;t++)E.forEach(([u,v,j],i)=>{
    const l=k*(f[i]-1)+(j<a?t+1:k-t);
    assert(l>=1&&l<=k*q&&!seen.has(l),"expanded labels");
    seen.add(l);w[t*p+u]+=l;w[t*p+v]+=l;
   });
   assert(seen.size===k*q&&new Set(w.map(x=>x%(k*p))).size===k*p,"expanded graceful");
   if(gcd(r,k*p)!==1)outside++;
   expanded++;
  }
  for(const k of [2,4,6,8]){const N=k*p,M=k*q;assert(M*(M+1)%N!==N*(N-1)/2%N,"even impossibility");even++}
 }
 for(const p of [3,5,7,9])for(const r of [1,2,3,4,5,6])for(let rep=0;rep<4;rep++){
  const E=[];
  for(let j=0;j<r;j++){let v=shuffle(range(p));if(rep===0&&p===9){for(let a=0;a<9;a+=3)for(let i=0;i<3;i++)E.push([a+i,a+(i+1)%3,j]);}
   else for(let i=0;i<p;i++)E.push([v[i],v[(i+1)%p],j]);
  }
  let f=range(p*r).map(x=>x+1),found=false;
  for(let attempt=0;attempt<200000;attempt++){shuffle(f);const s=Array(p).fill(0);E.forEach(([u,v],i)=>{s[u]+=f[i];s[v]+=f[i]});if(new Set(s.map(x=>x%p)).size===p){found=true;break}}
  assert(found,"failed to find base");
  checkBase(p,r,E,f);
 }
 return `PASS ${bases} base labelings; ${expanded} odd-copy constructions; ${outside} outside gcd(r,kp)=1; ${nonStriation} supplied non-striated labelings; ${disconnected} disconnected bases; ${even} even-copy obstructions`;
};
console.log(check());
