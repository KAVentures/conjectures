'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const gcd=(a,b)=>{while(b){[a,b]=[b,a%b]}return a};
 const primes=[];let mark=new Uint8Array(10000);for(let p=2;p<10000;p++)if(!mark[p]){primes.push(p);for(let j=p*p;j<10000;j+=p)mark[j]=1;}
 function scan(b,M,limit,want){
  let r=0,u=1%M,basePow=b%M,next=b,found=[];
  for(let k=1;k<=limit;k++){
   if(k===next){next*=b;basePow=basePow*b%M;}
   r=(r+k*u)%M;u=u*basePow%M;
   if(r===0){found.push(k);if(found.length===want)return found;}
  }
  return found;
 }
 let tested=0,maxK=0,maxP=0;
 for(const p of primes)if(gcd(p,10)===1){
  const limit=p===3?100:Math.floor(1000*p*(p-1)/9);
  const hits=scan(10,p,limit,1);assert(hits.length===1,"prime witness "+p);
  tested++;if(hits[0]>maxK){maxK=hits[0];maxP=p;}
 }
 let combos=0,hits=0,excluded=0;
 for(let b=2;b<=16;b++)for(const p of [2,3,5,7,11,13,17,19])for(let e=1;e<=3;e++){
  const M=p**e;
  if(gcd(b,p)!==1){assert(scan(b,M,1000,1).length===0,"nonunit");excluded++;continue;}
  const a=scan(b,M,2000000,3);assert(a.length===3,"three hits "+[b,p,e]);combos++;hits+=a.length;
 }
 // Literal BigInt concatenation for small indices, independent of modular update.
 let literal=0;
 for(let b=2;b<=16;b++)for(const M of [8,9,25,49,121]){
  let s="",r=0,u=1%M;
  for(let k=1;k<=60;k++){
   const digits=k.toString(b);s=digits+s;
   let v=0n;for(const c of s)v=(v*BigInt(b)+BigInt(parseInt(c,b)))%BigInt(M);
   r=(r+k*u)%M;u=u*(b**digits.length%M)%M;
   assert(r===Number(v),"literal mismatch");literal++;
  }
 }
 return `PASS ${tested} decimal primes below 10000; largest first witness k=${maxK} for p=${maxP}; ${combos} coprime base/prime-power combinations with ${hits} distinct witnesses; ${excluded} noncoprime combinations; ${literal} literal concatenation comparisons`;
};
console.log(check());

function verifyEquidistribution(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const mod=(a,m)=>(a%m+m)%m;
 function pow(a,k,m){let v=1%m;while(k){if(k%2)v=v*a%m;a=a*a%m;k=Math.floor(k/2)}return v}
 let periods=0,residues=0,bounds=0;
 for(let b=2;b<=16;b++)for(let p of [3,5,7,11,13,17,19])if(b%p!==0)for(let d=1;d<=6;d++){
  const q=pow(b,d,p);if(q===1)continue;
  let r=1,v=q;while(v!==1){v=v*q%p;r++}
  for(let e=1;e<=3;e++){
   const M=p**e,length=r*M,A=b**(d-1);
   if(length>(b-1)*A)continue;
   const shift=Math.min(3,(b-1)*A-length);
   // Exact recurrence within a digit block, omitting a unit multiplier
   // and additive prefix constant, which only permute residues.
   let x=0,u=1;const freq=new Uint32Array(M), byOffset=new Uint8Array(length);
   for(let j=0;j<shift+length;j++){
    x=mod(x+(A+j)*u,M);u=u*pow(b,d,M)%M;
    if(j>=shift){freq[x]++;let i=(j-shift)%r;const key=i*M+x;req(!byOffset[key],"duplicate in progression");byOffset[key]=1}
   }
   for(let f of freq)req(f===r,"period histogram");
   periods++;residues+=length;
  }
 }
 const mark=new Uint8Array(10000);let primes=[];
 for(let p=2;p<10000;p++)if(!mark[p]){primes.push(p);for(let j=p*p;j<10000;j+=p)mark[j]=1}
 for(let p of primes)if(p>=7){
  let A=1,d=1;while(9*A<p*(p-1)){A*=10;d++}
  if(pow(10,d,p)===1){d++;A*=10}
  req(9*A>=p*(p-1)&&pow(10,d,p)!==1&&A+p*(p-1)-1<13*p*(p-1),"bound");
  bounds++;
 }
 return `PASS ${periods} full prime-power periods; ${residues} exact residues; ${bounds} decimal quadratic bound constructions`;
}
console.log(verifyEquidistribution());
