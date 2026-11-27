'use strict';
// Finite exact corroboration and downward-rounded partial sums.
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const primes=[];for(let p=2;p<=10000;p++)if(primes.every(q=>q*q>p||p%q!==0))primes.push(p);
 function factors(n,map){for(let p of primes){if(p*p>n)break;while(n%p===0){map.set(p,(map.get(p)||0)+1);n/=p}}if(n>1)map.set(n,(map.get(n)||0)+1)}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 function rho(k,d){const fac=new Map();if(d===2)factors(k*k+1,fac);else{factors(k+1,fac);factors(k*k-k+1,fac)}
  let r=1,product=1;for(let [p,e] of fac){product*=p**e;
   if(p===2){if(d===2){req(e===1,"2-adic square");}continue}
   const phi=(p-1)*p**(e-1),g=gcd(d,phi);
   if((phi/2)%g!==0)return 0;r*=g;
  }
  req(product===k**d+1,"factor product");return r;
 }
 const scale=10n**18n;
 const approximations=[];
 for(let d of [2,3]){
  let scaled=scale;
  for(let k=1;k<=10000;k++){
   let m=k**d+1,r=rho(k,d);
   if(k<=20){let direct=0;for(let x=0;x<m;x++)if((BigInt(x)**BigInt(d)+1n)%BigInt(m)===0n)direct++;req(direct===r,"root count")}
   scaled+=BigInt(r)*scale/BigInt(m);
  }
  approximations.push("d"+d+"="+scaled/scale+"."+String(scaled%scale).padStart(18,"0").slice(0,12));
 }
 let pairs=0,groups=0,means=[];
 for(let d=2;d<=5;d++){
  const N=600, powers=Array.from({length:N+1},(_,n)=>BigInt(n)**BigInt(d)+1n);
  let sum=0;const by=new Map();
  for(let n=1;n<=N;n++)for(let k=1;k<=n;k++)if(powers[n]%powers[k]===0n){
   sum++;if(n===k)continue;
   pairs++;const m=powers[n]/powers[k];let K=1;while(K*2<=k)K*=2;
   let key=m+":"+K;if(!by.has(key))by.set(key,{m,K,items:[]});by.get(key).items.push([n,k]);
  }
  means.push("d"+d+":"+sum);
  for(let {m,K,items} of by.values()){
   groups++;const D=BigInt(d),B=BigInt(K),count=BigInt(items.length-1);
   if(count>0n)req(count**D*D**D*B**(D*(D-2n))<4n**D*m,"spacing bound");
   const seen=new Set();for(let [n,k] of items){let g=gcd(n,k),key=n/g+":"+k/g;req(!seen.has(key),"duplicate ratio");seen.add(key)}
  }
 }
 return "PASS modular roots and 10000-term lower-rounded sums ("+approximations.join(", ")+"); direct totals N=600 ("+means.join(", ")+"); "+pairs+" off-diagonal pairs in "+groups+" dyadic quotient groups";
}
console.log(verify());
