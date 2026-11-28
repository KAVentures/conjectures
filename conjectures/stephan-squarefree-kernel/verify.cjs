'use strict';
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const N=200000,spf=new Uint32Array(N+1),core=new Uint32Array(N+1);core[1]=1;
 for(let p=2;p<=N;p++)if(!spf[p])for(let n=p;n<=N;n+=p)if(!spf[n])spf[n]=p;
 function floorSqrt(x){let y=Math.floor(Math.sqrt(x));while((y+1)*(y+1)<=x)y++;while(y*y>x)y--;return y}
 function ceilSqrt(x){let y=floorSqrt(x);return y*y===x?y:y+1}
 function independentCore(n){let out=1;for(let p=2;p*p<=n;p++){let e=0;while(n%p===0){n/=p;e^=1}if(e)out*=p}return out*n}
 for(let n=2;n<=N;n++){let p=spf[n],q=n/p;core[n]=q%p===0?core[q/p]:p*core[q]}
 for(let n=1;n<=10000;n++)req(core[n]===independentCore(n),"independent core");
 let family=0,exceptional=0;
 const actual=Array.from({length:21},()=>new Set());
 for(let n=1;n<=N;n++){let h=ceilSqrt(n)-core[n];if(h>=-10&&h<=10)actual[h+10].add(n)}
 for(let h=-10;h<=10;h++){
  let predicted=new Set(),B=Math.max(h*h,(h-1)*(h-1),1);
  // All small kernels, including cases with negative ceiling candidate.
  for(let d=1;d<=B;d++)if(core[d]===d)for(let m=1;d*m*m<=N;m++){
   let n=d*m*m;if(ceilSqrt(n)===d+h){predicted.add(n);exceptional++}
  }
  for(let m=1;m*m<=N;m++)for(let c of [-2*h,1-2*h]){
   let d=m*m+c;if(d<=B||d*m*m>N)continue;
   if(core[d]===d){predicted.add(d*m*m);family++}
  }
  let a=actual[h+10];req(a.size===predicted.size,"size "+h);for(let n of a)req(predicted.has(n),"member "+h+" "+n);
 }
 const prefix=[1,2,20,90,272,650,1332,4160,6642,10100,14762,20880,28730,38612,50850,65792,83810,130682,160400,194922];
 req([...actual[10]].join(",")===prefix.join(","),"source prefix");
 let groups=0,pairs=0;
 for(let c=-20;c<=21;c++)if(c!==0){
  const g=new Map();
  for(let m=1;m<=400;m++)if(m*m+c>0)for(let s=1;s*s<=m*m+c;s++)if((m*m+c)%(s*s)===0){
   let q=(m*m+c)/(s*s),K=1;while(K*2<=s)K*=2;
   let key=q+":"+K;if(!g.has(key))g.set(key,{q,items:[]});g.get(key).items.push([m,s]);pairs++;
  }
  for(let {q,items} of g.values()){
   let count=BigInt(items.length-1);
   req(count*count*BigInt(q)<=16n*BigInt(c*c),"spacing bound");groups++;
  }
 }
 return `PASS ${N} kernels; 10000 independent trial factorizations; 21 offsets; ${family} large-kernel family members and ${exceptional} small-kernel exceptions; 20 published prefix terms; ${pairs} square-divisor pairs in ${groups} spacing groups`;
}
console.log(verify());
