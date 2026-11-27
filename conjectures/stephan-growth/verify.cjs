'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 const N=512,a=[1n],b=[1n];
 function req(x){if(!x)throw Error("assertion failed")}
 for(let n=1;n<=N;n++){b[n]=n%2?b[(n-1)/2]:a[n/2];a[n]=a[n-1]+b[n]}
 req(a.slice(0,13).map(String).join(",")==="1,2,4,5,9,11,16,17,26,30,41,43,59");
 let P=Array(N+1).fill(0n);P[0]=1n;
 for(let d=1;d<=N;d*=2)for(let n=d;n<=N;n++)P[n]+=P[n-d];
 let prod=Array(N+1).fill(1n); // factor 1/(1-x)
 for(let d=1;d<=N;d*=2){
  let next=Array(N+1).fill(0n);
  for(let n=0;n<=N;n++){
   for(let j=0;j<=n;j+=2*d)next[n]+=prod[n-j];
   if(n>=d)next[n]+=prod[n-d];
  }
  prod=next;
 }
 let cum=0n;for(let n=0;n<=N;n++){cum+=P[n];req(prod[n]===a[n]&&P[n]<=a[n]&&a[n]<=cum)}
 return "PASS recurrence, product and coefficient sandwich through n=512";
}
console.log(verify());
