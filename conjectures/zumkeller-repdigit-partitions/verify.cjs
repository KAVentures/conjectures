'use strict';
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 function dp(b,N){
  let a=new Float64Array(N+1);a[0]=1;
  for(let d=1;d<b;d++){
   const next=a.slice();
   for(let v=d;v<=N;v=b*v+d)for(let n=v;n<=N;n++)next[n]+=a[n-v];
   a=next;
  }return a;
 }
 function enumeration(b,N){
  const a=new Float64Array(N+1);
  function visit(d,n){if(d===b){a[n]++;return}visit(d+1,n);for(let v=d;v<=N-n;v=b*v+d)visit(d+1,n+v)}
  visit(1,0);return a;
 }
 let cross=0;
 for(let b=2;b<=10;b++){const N=120,a=dp(b,N),e=enumeration(b,N);for(let n=0;n<=N;n++){req(a[n]===e[n],"enumeration mismatch");cross++}}
 const a=dp(10,100000);req(a[60]===38,"source example");
 let max=0,arg=0,lo=0,hi=0;for(let n=0;n<a.length;n++){req(Number.isSafeInteger(a[n])&&a[n]<=362880,"count bound");if(a[n]>max){max=a[n];arg=n}if(n){lo=Math.min(lo,a[n]-a[n-1]);hi=Math.max(hi,a[n]-a[n-1])}}
 // Exhaust complete length-vector domains in small bases using BigInt, and check
 // generic vectors against all competitors of lengths up to L+1. For a generic
 // vector with largest length <=L, its value is <(b-1)*b^L<b^(L+1),
 // so no competing part can have length >=L+2.
 let generic=0;
 for(let b=2;b<=5;b++){
  const D=b-1,L=2*b+D+1,B=BigInt(b), powers=Array.from({length:L+2},(_,i)=>B**BigInt(i));
  const groups=new Map(),gen=[];
  function walk(d,n,lengths){
   if(d===b){groups.set(n,(groups.get(n)||0)+1);if(lengths.every(l=>l>=2*b&&l<=L)&&new Set(lengths).size===D)gen.push(n);return}
   for(let l=0;l<=L+1;l++)walk(d+1,n+BigInt(d)*(powers[l]-1n)/(B-1n),[...lengths,l]);
  }
  walk(1,0n,[]);for(let n of gen){req(groups.get(n)===1,"generic collision");generic++}
 }
 return `PASS 100001 decimal DP values; ${cross} independent enumeration comparisons; ${generic} generic vectors checked for uniqueness in bases 2..5; P(60)=38; maximum ${max} at ${arg}; difference range ${lo}..${hi}`;
}
console.log(verify());
