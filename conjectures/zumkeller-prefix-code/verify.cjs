'use strict';
function check(){
 const primes=[135271,135277,135281,135283,135301,135319,135329,135347,135349,135353,135367,135389,135391,135403,135409,135427];
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 const prime=p=>{if(p<2)return false;for(let i=2;i*i<=p;i++)if(p%i===0)return false;return true;};
 ok(new Set(primes).size===16&&primes.every(prime));
 const counts=[];
 for(const n of [11,12,16]){
  let d=[1n];for(const p of primes.slice(0,n))d=d.concat(d.map(v=>v*BigInt(p)));
  const s=d.slice(1).map(v=>v.toString(2)).sort();
  ok(s.length===2**n-1&&new Set(s).size===s.length);
  for(let i=0;i+1<s.length;i++)ok(!s[i+1].startsWith(s[i]));
  counts.push(s.length);
 }
 return 'PASS exact prime and binary prefix checks for '+counts.join(', ')+' divisors (n=11,12,16)';
}
console.log(check());
