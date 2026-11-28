'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function isqrt(x){
 let l=0n,r=x+1n;
 while(r-l>1n){const m=(l+r)/2n;if(m*m<=x)l=m;else r=m;}
 return l;
}
function gcd(a,b){while(b){[a,b]=[b,a%b];}return a;}
let count=0,cases=0;
const N=10000,S=1000000,seen=new Set();
for(let q=1;cases<255;q++){
 for(let p=1;p<=32&&cases<255;p++){
  if(gcd(p,q)!==1)continue;
  const key=p+'/'+q;check(!seen.has(key),'duplicate');seen.add(key);
  const h=Math.floor((q-1)/p);
  const B=Math.floor(((h+1)*(p+4*q)+p-1)/p);
  const a=Number(isqrt(BigInt(p*p+4*q*q)*BigInt(S)*BigInt(S)));
  const lo=2*q*S-p*S+a,hi=lo+1,den=2*q*S;
  const used=new Set(),y=[0];let x=1,j=0,prevX=0;
  for(let n=1;n<=N;n++){
   while(used.has(x))x++;
   const yn=x+Math.floor(p*n/q);
   check(x>prevX&&yn>y[n-1],'monotonicity');
   while(j+1<n&&y[j+1]<x)j++;
   check(x===n+j-Math.min(j,h),'counting identity');
   check(used.has(yn)===false,'previous y collision');
   check((x===yn)===(n<=h),'duplicate boundary');
   const left=x*den-n*hi,right=x*den-n*lo;
   check(Number.isSafeInteger(left)&&Number.isSafeInteger(right)&&Number.isSafeInteger(B*den),'integer range');
   check(left>=-B*den&&right<=B*den,'bounded error');
   used.add(x);used.add(yn);y.push(yn);prevX=x;count++;
  }
  cases++;
 }
}
check(cases===255&&count===2550000,'coverage');
console.log('PASS Layman: 255 distinct rational parameters, 2550000 exact greedy-pair checks');
