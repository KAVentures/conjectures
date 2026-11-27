'use strict';
// Finite exact corroboration; not a proof of the limit.
function verify(){
 const N=1000000, f=new Int8Array(N+1), composite=new Uint8Array(N+1);
 for(let p=2;p<=N;p++)if(!composite[p]){
  const v=p===2?0:p%4===1?1:-1;
  for(let n=p;n<=N;n+=p){f[n]+=v;if(n!==p)composite[n]=1;}
 }
 function independent(n){
  let s=0;
  for(let p=2;p*p<=n;p++)if(n%p===0){s+=p===2?0:p%4===1?1:-1;while(n%p===0)n/=p}
  if(n>1)s+=n===2?0:n%4===1?1:-1;
  return s;
 }
 for(let n=1;n<=10000;n++)if(f[n]!==independent(n))throw Error("factor mismatch "+n);
 const first=[],counts=[],freq=new Map();let total=0;
 for(let n=1;n<=N;n++){
  freq.set(f[n],(freq.get(f[n])||0)+1);
  if(f[n]===0){total++;if(first.length<11)first.push(n)}
  if([100,1000,10000,100000,1000000].includes(n))counts.push(n+":"+total);
 }
 if(first.join(",")!=="1,2,4,8,15,16,30,32,35,39,45")throw Error("prefix mismatch "+first);
 if([...freq.values()].reduce((a,b)=>a+b,0)!==N)throw Error("histogram total");
 return "PASS distinct-prime imbalance sieve through 1000000; trial-division agreement through 10000; B(x) "+counts.join(", ");
}
console.log(verify());
