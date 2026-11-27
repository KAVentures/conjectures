'use strict';
const check=function check(){
 // Rigorous fixed-point intervals: all endpoints are integers in units 10^-24.
 // Every division is outward-rounded; no floating-point logarithms are used.
 const S=10n**24n,Q=100000;
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const ceil=(a,b)=>(a+b-1n)/b;
 const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
 const sub=(a,b)=>[a[0]-b[1],a[1]-b[0]];
 const mul=(a,b)=>{assert(a[0]>=0n&&b[0]>=0n,"positive multiply");return [a[0]*b[0]/S,ceil(a[1]*b[1],S)]};
 const div=(a,b)=>{assert(a[0]>=0n&&b[0]>0n,"positive divide");return [a[0]*S/b[1],ceil(a[1]*S,b[0])]};
 const int=n=>[BigInt(n)*S,BigInt(n)*S];
 const rat=(a,b)=>div(int(a),int(b));
 function logRatio(a,b){
  // 1 <= a/b <= 2; z=(a-b)/(a+b) <= 1/3.
  assert(a>=b&&a<=2n*b,"range reduction");
  const z=[(a-b)*S/(a+b),ceil((a-b)*S,a+b)],zz=mul(z,z);
  let power=z,sum=[0n,0n];
  for(let j=0;j<28;j++){sum=add(sum,div(power,int(2*j+1)));power=mul(power,zz);}
  // omitted tail <= 2*z^57 / (57*(1-z^2)); with z<=1/3.
  // 2*(1/3)^57/(57*(1-1/9)) < 1 unit at scale 10^24.
  assert(18n*S<456n*3n**57n,"tail bound");
  return [2n*sum[0],2n*sum[1]+1n];
 }
 const log2=logRatio(2n,1n),cache=new Map();
 function log(n){if(cache.has(n))return cache.get(n);let b=1n,k=0;while(2n*b<=BigInt(n)){b*=2n;k++;}const v=add(mul(int(k),log2),logRatio(BigInt(n),b));cache.set(n,v);return v;}
 const inv=n=>div(int(1),log(n));
 const composite=new Uint8Array(Q+1);
 for(let i=2;i*i<=Q;i++)if(!composite[i])for(let j=i*i;j<=Q;j+=i)composite[j]=1;
 let count=0,C=[0n,0n];
 for(let p=2;p<=Q;p++)if(!composite[p]){count++;C=add(C,sub(p===2?int(1):inv(p),inv(p+1)));}
 assert(count===9592,"sieve");
 const l=log(Q),lp=log(Q+1),l2=mul(l,l),l3=mul(l2,l);
 const I=add(div(int(1),mul(int(2),l2)),div(int(2),mul(int(3),l3)));
 const boundary=div(int(count),mul(int(Q),l2));
 const lower=sub(I,boundary),upper=sub(mul(rat(125506,100000),I),boundary);
 const ratio=mul(rat(Q,Q+1),mul(div(l,lp),div(l,lp)));
 const tail=[mul(ratio,lower)[0],upper[1]],result=add(C,tail);
 assert(C[0]>4571623253779n*S/10n**13n&&C[1]<4571623253781n*S/10n**13n,"partial sum");
 assert(tail[0]>34853n*S/10n**7n&&tail[1]<45591n*S/10n**7n,"tail");
 assert(result[0]>46064n*S/100000n&&result[1]<46173n*S/100000n,"final interval");
 return "PASS Q=100000; primes=9592; 0.4571623253779 < partial sum < 0.4571623253781; 0.0034853 < tail < 0.0045591; 0.46064 < C < 0.46173";
};
console.log(check());
