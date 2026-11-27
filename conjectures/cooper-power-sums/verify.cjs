'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function pow(a,k,p){let x=1;while(k){if(k%2)x=x*a%p;a=a*a%p;k=Math.floor(k/2)}return x}
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 let count=0;
 for(let p=5;p<=10000;p+=4)if(prime(p)){
  let k=(p+1)/2,M=Math.floor(p/6);
  if(gcd(k,p-1)!==1||k<2||k>=p)throw Error("bad exponent");
  for(let s=1;s<p;s++){let v=pow(s,k,p);if(v!==s&&v!==p-s)throw Error("Euler identity");}
  if(6*M>p||6*(M+1)<=p)throw Error("arc");
  count++;
 }
 return "PASS signed identity and arc hypotheses for "+count+" primes <= 10000";
}
console.log(verify());
