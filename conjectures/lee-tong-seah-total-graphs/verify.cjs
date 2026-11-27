'use strict';
const check=function(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 function edges(p,leaf){
  const n=leaf?p-1:p; const E=Array.from({length:n},(_,i)=>[i,(i+1)%n]); if(leaf)E.push([0,p-1]);return E;
 }
 function construct(p,E,middle){
  const F=new Set();const add=(a,b)=>{assert(a!==b,"loop");F.add(Math.min(a,b)+":"+Math.max(a,b))};
  E.forEach(([a,b],i)=>{if(!middle)add(a,b);add(a,p+i);add(b,p+i)});
  for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(E[i].some(v=>E[j].includes(v)))add(p+i,p+j);
  return F;
 }
 for(let p=4;p<=100;p++){
  const E=edges(p,true);assert(E.length===p,"base");
  for(const middle of [false,true]){
   const F=construct(p,E,middle),N=2*p,M=F.size;
   assert(new Set([...F].flatMap(e=>e.split(":"))).size===N,"vertices");
   assert(M===(middle?3*p+1:4*p+1),"edge count");
   const r=M*(M+1)%N;assert(r===(middle&&p%2===0?p+2:2),"residue");
   assert(r!==0&&r!==p,"obstruction");
  }
 }
 for(let p=3;p<=100;p++){
  const E=edges(p,false),N=2*p,T=construct(p,E,false).size,M=construct(p,E,true).size;
  assert(T===4*p&&T*(T+1)%N===0,"cycle total");
  assert(M===3*p&&M*(M+1)%N===(p%2===0?p:0),"cycle middle");
 }
 return "PASS 97 pendant-cycle orders for both graph operations; 98 cycle orders for source-consistency check";
};
console.log(check());
