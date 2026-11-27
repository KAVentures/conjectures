'use strict';
// Finite corroboration; not a proof or priority certificate.
function verify(){
 const req=(x,msg)=>{if(!x)throw Error(msg)};
 function lpf(n){req(Number.isSafeInteger(n)&&n>=1,"factor input");let p=1;for(let d=2;d*d<=n;d+=(d===2?1:2))while(n%d===0){p=d;n/=d}return n>1?n:p}
 function nextPrime(p){for(let q=p+1;;q++)if(lpf(q)===q)return q}
 let maxTransient=0,transitions=0,stableCount=0,smallDirect=0;
 for(let m=2;m<=10000;m++){
  let p=lpf(m),k=m/p,N=2,transient=0;
  let previous=null,C=null;
  while(previous===null || previous<10){
   const c=Math.ceil(k/p),q=nextPrime(p);
   let L=k+1;while(lpf(L)<=p)L++;
   const r=lpf(L),j=L/r,newK=j*p,newN=N+L-k;
   req(L<=c*q&&r>=q&&j<=c&&Math.ceil(newK/r)<=c,"transition bound m="+m);
   req(p*L===r*newK,"sum identity");
   if(c===1){
    req(r===q&&newK===p,"stable transition");
    if(previous===null){
     previous=0;
     C=newN-p-r;
     maxTransient=Math.max(maxTransient,transient);
    }
    req(newN-p-r===C,"constant");
    if(previous>0)req(N-k-p===C&&L-k===q-k,"block formula");
    previous++;stableCount++;
   }else{req(previous===null,"left stable regime");transient++}
   if(m<=100){
    let S=p*k;
    for(let n=N;n<newN;n++){req(lpf(S)===p,"direct block");S+=p}
    req(S===r*newK&&lpf(S)===r,"direct boundary");
    smallDirect++;
   }
   p=r;k=newK;N=newN;transitions++;
  }
 }
 req(stableCount===99990,"stable count");
 return `PASS 9999 seeds, ${stableCount} stable transitions, ${transitions} total transitions, max transient ${maxTransient}, ${smallDirect} direct block checks (seeds 2..100)`;
}
console.log(verify());
