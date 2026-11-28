'use strict';
function check(){
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 const v2=x=>{let s=0;while(x%2n===0n){s++;x/=2n;}return s;};
 const bits=(g,c,n)=>{const mod=1n<<BigInt(n+1);let x=BigInt(c)%mod;return Array.from({length:2**n},()=>{const v=Number(x>>BigInt(n));x=x*BigInt(g)%mod;return v;});};
 const multiplicity=a=>{const z=a.slice();for(let h=1;h<z.length;h*=2)for(let k=0;k<z.length;k++)if((k&h)===0)z[k]^=z[k+h];return z.findIndex(v=>v!==0);};
 const gc=a=>{if(a.length===1)return a[0];const h=a.length/2,l=a.slice(0,h),r=a.slice(h);const xor=l.map((v,i)=>v^r[i]);return xor.some(Boolean)?h+gc(xor):gc(l);};
 const encode=a=>a.reduce((v,b,i)=>v+(BigInt(b)<<BigInt(i)),0n);
 const full=[204n,30840n,3743473440n,400814250895866480n,192435610587299441243182587501623263200n];
 const half=[12n,120n,57120n,93321840n,10431955353116229600n];
 for(let n=3;n<=7;n++){const a=bits(3,1,n);ok(encode(a)===full[n-3]);ok(encode(a.slice(0,a.length/2))===half[n-3]);}
 let count=0;
 for(let g=3;g<=31;g+=2)for(let c=1;c<=9;c+=2){
  const s=v2(BigInt(g)**2n-1n);
  for(let n=s;n<=12;n++){
   const a=bits(g,c,n),N=a.length,L=2**(n-s+1);
   for(let k=0;k<N;k++)ok(a[(k+L)%N]===(a[k]^1)&&a[(k+2*L)%N]===a[k]);
   ok(multiplicity(a)===N-L-1&&multiplicity(a.slice(0,2*L))===L-1&&gc(a)===L+1);
   if(g===3)ok(multiplicity(a.slice(0,N/2))===L-1);
   count++;
  }
 }
 return 'PASS '+count+' odd-base/seed/bit cases; exact multiplicities, Games-Chan complexity, and 10 published terms';
}
console.log(check());
