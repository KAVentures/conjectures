'use strict';
// Finite exact corroboration and sharpness witness.
function verify(){
 const req=(x,msg)=>{if(!x)throw Error(msg)};
 function prime(n){if(n<2||n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true}
 function rotation(n,r){let d=[],v=n;while(v){d.unshift(v%r);v=Math.floor(v/r)}let k=Math.floor(d.length/2);return [...d.slice(d.length-k),...d.slice(k,d.length-k),...d.slice(0,k)].reduce((a,b)=>a*r+b,0)}
 const known=[10010905789,15800815799,31600631599,63200263199,126399526399,652798652798];
 for(let i=0;i<known.length;i++){req(prime(known[i])===(i<5),"sharpness primality");if(i+1<known.length)req(known[i]+rotation(known[i],10)===known[i+1],"sharpness rotation")}
 let digits=0,bases=0;
 for(let r=4;r<=1000;r+=2){
  let limit=1+Math.floor(Math.log2(r));
  req(2**(limit-1)<=r&&r<2**limit,"integer logarithm");
  for(let c0=0;c0<r;c0++){
   let c=c0,l=0;while(2*c>=r){c=2*c-r;l++;req(l<limit,"carry bound")}
   digits++;
  }bases++;
 }
 let states=0;
 for(let r of [4,6,8,10,12,16,20]){
  for(let n=1;n<=10000;n++){
   let d=1,power=r;while(power<=n){d++;power*=r}
   const T=n+rotation(n,r);
   if(d%2===0){const b=r**(d/2),A=Math.floor(n/b),B=n%b;req(T===(b+1)*(A+B),"even formula");if(prime(n))req(!prime(T),"even prime")}
   else if(d>=3){const b=r**((d-1)/2),A=Math.floor(n/(r*b)),c=Math.floor(n/b)%r,B=n%b,S=A+B,e=Math.floor(2*c/r);req(T===(r*b+1)*S+2*b*c,"odd formula");if(T<power){req(S<b,"carry length");req(Math.floor(T/(r*b))===S+e&&T%b===S&&Math.floor(T/b)%r===2*c-r*e,"block formula");req((T+rotation(T,r))%2===e,"parity")}}
   states++;
  }
 }
 return `PASS sharp decimal witness: 5 primes then composite; ${digits} central digits in ${bases} even bases; ${states} exact rotation states`;
}
console.log(verify());
