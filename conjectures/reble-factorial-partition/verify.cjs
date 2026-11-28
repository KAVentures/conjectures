'use strict';
function check(ok,msg){if(!ok)throw Error(msg);}
function vp(n,p){let s=0;while(n){n=Math.floor(n/p);s+=n;}return s;}
const N=4999,limit=2*N,spf=new Int32Array(limit+1),primes=[];
for(let i=2;i<=limit;i++){
 if(!spf[i]){spf[i]=i;primes.push(i);}
 for(const p of primes){if(p>spf[i]||p*i>limit)break;spf[p*i]=p;}
}
let swaps=0,small=0;
for(let n=1;n<=N;n++){
 const used=new Uint8Array(2*n+1),side=new Int8Array(2*n+1);
 for(let i=1;i<=2*n;i++)side[i]=i<=n?-1:1;
 let prev=0;
 for(let j=primes.length-1;j>=0;j--){
  const p=primes[j];if(p*p>2*n)continue;
  const d=Math.floor((vp(2*n,p)-2*vp(n,p))/2);
  if(!d)continue;
  const lo=Math.floor(n/p)+1,hi=Math.floor(2*n/p);
  if(n<128){check(hi-lo+1>2*(prev+d-1),'small candidate count');small++;}
  let done=0;
  for(let u=lo;u<=hi&&done<d;u++){
   const v=p*u;
   if(used[u]||used[v])continue;
   check(u<=n&&v>n&&v<=2*n,'endpoint sides');
   check(side[u]===-1&&side[v]===1,'original side');
   used[u]=used[v]=1;side[u]=1;side[v]=-1;done++;swaps++;
  }
  check(done===d,'greedy failed '+n+' '+p);prev+=done;
 }
 let size=0;const exponents=new Int32Array(2*n+1);
 for(let i=1;i<=2*n;i++){
  if(side[i]===1)size++;
  check(side[i]===1||side[i]===-1,'partition');
  let u=i;
  while(u>1){let p=spf[u];exponents[p]+=side[i];u/=p;}
 }
 check(size===n,'cardinality');
 for(const p of primes){if(p>2*n)break;check(exponents[p]===vp(2*n,p)%2,'kernel exponent '+n+' '+p);}
}
check(small===319,'small coverage');
console.log('PASS Reble: '+N+' partitions, '+swaps+' disjoint swaps, '+small+' small prime requirements');
