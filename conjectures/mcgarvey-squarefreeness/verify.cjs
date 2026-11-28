'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const cases=[[40,[7]],[1000,[7,47,207,847,407,647,607,447,807,247]],[14440,[7,47,2207,4567,6127,10567,11407,807,1447]],[2200,[7,47]]];
 let edges=0;for(const [mod,cycle] of cases){
 assert((3*3-2)%mod===cycle[0],"initial");
 assert(new Set(cycle).size===cycle.length,"distinct");
 for(let i=0;i<cycle.length;i++){assert((cycle[i]**2-2)%mod===cycle[(i+1)%cycle.length],"cycle "+mod);edges++;}
 }
 const f=[0n,1n],l=[2n,1n];for(let j=2;j<=2**15;j++){f[j]=f[j-1]+f[j-2];l[j]=l[j-1]+l[j-2];}
 let u=3n,count=0,witness="";
 for(let n=1;n<=14;n++){
  u=u*u-2n;assert(u===l[2**(n+1)],"Lucas");
  assert((u-7n)%40n===0n,"integrality");
  if(n<2)continue;
  const b=(u-7n)/40n,m=2**n,j=(f[m]-1n)/2n,k=(l[m]+3n)/10n;
  assert((f[m]-1n)%2n===0n&&(l[m]+3n)%10n===0n,"indices");
  assert(j*(j+1n)/2n===b&&k*(5n*k-3n)/2n===b,"polygonal");
  assert((b%25n===0n)===(n%10===1),"25");
  assert((b%361n===0n)===(n%9===1),"361");
  assert(b%55n===(n%2?0n:1n),"55");
  assert((5n*b%55n===0n)===(n%2===1),"literal 55");
  if(n===10)witness=`b_10 has ${b.toString().length} digits and is divisible by 361`;
  count++;
 }
 let union=0;for(let n=1;n<=90;n++)if(n%10===1||n%9===1)union++;assert(union===18,"density");
 return `PASS 4 modular cycles; ${edges} cycle edges; ${count} positive terms (n=2..14); both polygonal representations; all divisibility classifications; 18/90 density certificate\n${witness}`;
};
console.log(check());
