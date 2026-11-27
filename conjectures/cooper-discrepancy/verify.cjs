'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 function prime(n){if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
 function pow(a,k,p){let x=1;while(k){if(k%2)x=x*a%p;a=a*a%p;k=Math.floor(k/2)}return x}
 // p times prefix discrepancy; prefix boxes are a subset of all interval boxes.
 function prefixD(s){let p=s.length,c=new Int32Array(p),D=0;for(let i=0;i<p;i++){c[s[i]]++;let acc=0;for(let j=0;j<p;j++){acc+=c[j];D=Math.max(D,Math.abs(p*acc-(i+1)*(j+1)))}}return D}
 let count=0;
 for(let p=3;p<=61;p+=2)if(prime(p)){
  let max=0,coeff=new Int32Array(p);
  for(let a=0;a<p;a++){
   let s=Array.from({length:p},(_,x)=>x?a*pow(x,p-2,p)%p:0);
   let v=s.map((y,x)=>(x+y)%p);
   for(let x of v)for(let y of v)coeff[(x-y+p)%p]++;
   if(a)max=Math.max(max,prefixD(s));
  }
  // Formal cyclotomic identity: coeff[0]-coeff[r] = p^2 for r>0.
  for(let r=1;r<p;r++)if(coeff[0]-coeff[r]!==p*p)throw Error("Parseval");
  // Use 4 pi^2 < 40, so max >= p/(40 sqrt(p-1)); integer check.
  if(1600*max*max*(p-1)<p**4)throw Error("inverse lower bound");
  for(let g=2;g<p;g++){
   let values=Array.from({length:p-1},(_,i)=>pow(g,i+1,p));
   if(new Set(values).size!==p-1)continue;
   for(let a=1;a<p;a++){
    let D=prefixD([0,...values.map(x=>a*x%p)]);
    // D >= (sqrt(p)-1)/40; equivalent (40D/p + 1)^2 >= p.
    if((40*D+p)**2<p**3)throw Error("exponentiation lower bound");
   }
  }
  count++;
 }
 return "PASS exact Fourier identity and weaker rational-constant discrepancy checks for "+count+" primes <= 61";
}
console.log(verify());
