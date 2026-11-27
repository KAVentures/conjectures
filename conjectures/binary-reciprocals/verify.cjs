'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 const N=11;
 function require(x){if(!x)throw Error("assertion failed")}
 for(let mask=0;mask<1<<(N-1);mask++){
  const b=[1],a=[1];
  for(let n=1;n<N;n++)b[n]=(mask>>(n-1))&1;
  for(let n=1;n<N;n++){
   let c=0;for(let i=1;i<=n;i++)c^=b[i]&a[n-i];a[n]=c;
   let d=0;for(let i=0;2*i<=n;i++)d^=a[i]&b[n-2*i];require(c===d);
  }
  for(let n=1;n<N;n++){
   let sum=0;for(let i=0;i<=n;i++)sum^=a[i]&b[n-i];require(sum===0);
  }
  for(let h of [[0],[0,1],[0,2],[0,1,3],[0,2,4]]){
   let H=h[h.length-1],m=N-1-H,M=m+H,t=Math.floor(M/2);
   for(let j=t+1;j<=M;j++){
    const bb=b.slice();bb[j]^=1;const aa=[1];
    for(let n=1;n<N;n++){let c=0;for(let i=1;i<=n;i++)c^=bb[i]&aa[n-i];aa[n]=c}
    let actual=0;for(let x of h)actual^=a[m+x]^aa[m+x];
    let expected=0;for(let x of h){let d=m+x-j;if(d>=0&&d%2===0)expected^=a[d/2]}
    require(actual===expected);
   }
  }
 }
 return "PASS binary reciprocal identities and fresh-variable coefficients for 1024 prefixes";
}
console.log(verify());
