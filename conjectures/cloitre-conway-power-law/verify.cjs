'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const N=1000000,points=[1000,10000,100000,1000000];
 const prefix=[1,1,2,2,3,3,3,4,4,4,4,5,6,6,6,6,6,7,7,8,8,8,8,8,8,9,9,9,10,10,10,10,10,10,10,11,11,11,11,12];
 const lines=[];let chains=0;
 for(const depth of [2,3,4,5]){
  const a=new Uint32Array(N+1);a[1]=a[2]=1;
  for(let n=3;n<=N;n++){
   const b=a[n-1];let z=b;
   for(let j=1;j<depth;j++)z=a[z];
   assert(b>=1&&b<=n-2&&z>=1&&z<=b,"index bounds");
   a[n]=z+a[n-b];assert(a[n]>=1&&a[n]<n,"value bounds");
  }
  if(depth===3)prefix.forEach((v,i)=>assert(a[i+1]===v,"OEIS prefix mismatch"));
  const b=[0,1,1];
  for(let n=3;n<=10000;n++){
   const x=n-1;
   let z;
   if(depth===2)z=b[b[x]];
   if(depth===3)z=b[b[b[x]]];
   if(depth===4)z=b[b[b[b[x]]]];
   if(depth===5)z=b[b[b[b[b[x]]]]];
   b[n]=z+b[n-b[x]];assert(b[n]===a[n],"literal recurrence mismatch");
  }
  for(const start of points){
   let x=start,sum=0;
   while(x>start/2){
    let z=x-1;for(let j=0;j<depth;j++)z=a[z];
    const y=x-a[x-1];
    assert(y<x&&y>=1&&a[x]-a[y]===z,"chain identity");
    sum+=z;x=y;
   }
   assert(a[start]-a[x]===sum,"telescope");chains++;
  }
  lines.push("depth "+depth+": "+points.map(n=>n+"="+a[n]).join(", "));
 }
 lines.push("PASS 4000000 terms; 39992 literal recurrence checks; "+prefix.length+" OEIS prefix terms; "+chains+" exact descending chains");
 return lines.join("\n");
};
console.log(check());
