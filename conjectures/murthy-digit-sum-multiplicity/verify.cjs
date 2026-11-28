'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a;}
function count(n){
 let dp=Array.from({length:n+1},()=>Array(n).fill(0n));dp[0][0]=1n;
 for(let i=0;i<n;i++){
  const next=Array.from({length:n+1},()=>Array(n).fill(0n));
  for(let s=0;s<=n;s++)for(let r=0;r<n;r++){
   const c=dp[s][r];if(!c)continue;
   for(let d=(i===0?1:0);d<=Math.min(9,n-s);d++)next[s+d][(10*r+d)%n]+=c;
  }
  dp=next;
 }
 return dp[n][0];
}
for(let n=1;n<24;n++){
 const f=count(n);check(n===2?f===1n:f>=BigInt(n),'finite base '+n);
 console.log(n+' '+f);
}
let params=0;
for(let n=24;n<=10000;n++){
 let m=n,a=0,b=0;
 while(m%2===0){m/=2;a++;}
 while(m%5===0){m/=5;b++;}
 const k=Math.max(a,b),L=Math.floor((n-1-k)/2),t=Math.ceil((n-1)/9),M=m/gcd(m,9);
 check(3*L>=n&&t>=2&&L>=2*t&&n>=M&&L*(L-1)/2>=n,'parameter check '+n);
 params++;
}
check(params===9977,'coverage');
console.log('PASS Murthy: 23 exact counts and 9977 parameter checks');
