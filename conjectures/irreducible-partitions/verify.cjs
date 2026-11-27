'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 const N=240;
 function req(x){if(!x)throw Error("assertion failed")}
 function sigma(n){let s=0;for(let d=1;d<=n;d++)if(n%d===0)s+=d;return s}
 for(let kind of ["square","triangle"]){
  const S=[];for(let j=1;;j++){let s=kind==="square"?j*j:j*(j+1)/2;if(s>N)break;S.push(s)}
  const set=new Set(S);
  let four=Array(N+1).fill(0);four[0]=1;
  const V=[0,...S];
  for(let i=0;i<4;i++){let nxt=Array(N+1).fill(0);for(let n=0;n<=N;n++)for(let v of V)if(v<=n)nxt[n]+=four[n-v]*(kind==="square"&&v!==0?2:1);four=nxt}
  for(let n=1;n<=N;n++){
   let formula=kind==="triangle"?sigma(2*n+1):8*Array.from({length:n},(_,i)=>i+1).filter(d=>n%d===0&&d%4!==0).reduce((a,d)=>a+d,0);
   req(four[n]===formula);
  }
  // Direct five distinct parts; proper subpartitions checked against S.
  let total=0,good=0;
  function dfs(start,parts,sum){
   if(parts.length===5){total++;let ok=true;for(let mask=1;mask<31;mask++){if((mask&(mask-1))===0)continue;let x=0;for(let j=0;j<5;j++)if(mask>>j&1)x+=parts[j];if(set.has(x)){ok=false;break}}if(ok)good++;return}
   for(let i=start;i<S.length&&sum+S[i]<=N;i++)dfs(i+1,[...parts,S[i]],sum+S[i]);
  }
  dfs(0,[],0);req(total>0&&good>0);
 }
 return "PASS classical representation identities and direct irreducibility examples through n=240";
}
console.log(verify());
