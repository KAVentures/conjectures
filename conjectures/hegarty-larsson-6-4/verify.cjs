'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 let total=0,literal=0,maxErr=0,triples=0;
 function isqrt(x){let z=Math.floor(Math.sqrt(x));while((z+1)*(z+1)<=x)z++;while(z*z>x)z--;assert(z*z<=x&&(z+1)*(z+1)>x,"isqrt");return z;}
 for(let m=1;m<=8;m++)for(let p=1;p<=8;p++)for(let k=1;k<=8;k++){
  const N=10000,used=new Uint8Array((m+1)*N+2),literalUsed=new Set(),counts=new Map();
  let F=0,G=0,mex=1,lastA=0,lastD=0;
  const a=p*k-p+m,D=a*a+4*p*p*k,den=2*p*k;
  for(let n=1;n<=N;n++){
   let t,upper=false;
   if(n%k!==0){while(used[mex])mex++;t=mex;}
   else{
    const neg=n-m*Math.floor((G+p)/p),pos=n+m*Math.floor(F/p);
    if(neg>0&&!used[neg]){t=neg;G++;}
    else{t=pos;upper=true;F++;}
   }
   assert(t>0&&t<used.length&&!used[t],"injection");
   if(upper){assert(t>lastA,"upper monotonic");lastA=t;}else{assert(t>lastD,"lower monotonic");lastD=t;}
   used[t]=1;
   if(n<=200){
    let u=1;
    while(literalUsed.has(u)||(n%k===0&&((u-n)%m!==0||(counts.get(u-n)||0)>=p)))u++;
    assert(t===u,`literal mismatch ${m},${p},${k},${n}: ${t} != ${u}`);
    literalUsed.add(u);if(n%k===0)counts.set(u-n,(counts.get(u-n)||0)+1);literal++;
   }
   const x=n*n*D;assert(Number.isSafeInteger(x),"exact sqrt input");
   const z=isqrt(x),target=Math.floor((n*a+z-(upper?0:2*m*n))/den);
   const err=Math.abs(t-target);maxErr=Math.max(maxErr,err);
   total++;
  }
  triples++;
 }
 return `PASS ${triples} parameter triples; ${total} permutation values; ${literal} literal greedy comparisons; maximum observed branch-floor error ${maxErr}`;
};
console.log(check());
