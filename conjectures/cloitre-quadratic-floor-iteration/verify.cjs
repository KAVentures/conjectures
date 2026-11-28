'use strict';
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 function isqrt(x){if(x<2n)return x;let r=1n<<BigInt(Math.ceil(x.toString(2).length/2));while(true){let y=(r+x/r)/2n;if(y>=r)return r;r=y}}
 function floorR(z,m){let Z=BigInt(z);return (Z*m+isqrt((Z*Z+4n*Z)*m*m))/2n}
 const prefix=[5,7,13,19,21,27,29,35,37,43,49,51,57,59,65,67,71,73,79,81,87,89,95,97,101,103,109,111,117,119,125,131,133,139,141,147,149,155,161,163,169,171,177,179,183,185,191,193,199,201,207,213,215,221,223,229,231,237];
 let checked=0,orbits=0,first=null,maxima=[];
 for(let z=1;z<=20;z++){
  const D=z*z+4*z;
  const tFloor=Number((BigInt(z+2)+isqrt(BigInt(D)))/4n); // exact floor of (z+2+sqrt D)/4
  const allowed=new Set([2,2*(tFloor+1),2*(tFloor+2)]),seen=new Set();
  let n=0,prev=null,max=0;
  for(let m=1;m<=199999;m+=2){
   const x=D*m*m;req(Number.isSafeInteger(x),"unsafe radicand");
   let s=Math.floor(Math.sqrt(x));while((s+1)*(s+1)<=x)s++;while(s*s>x)s--;
   const y=Math.floor((z*m+s)/2);
   if(m<2000)req(BigInt(y)===floorR(z,BigInt(m)),"independent square root");
   checked++;
   if(y%2===0)continue;
   n++;if(z===2&&n<=prefix.length)req(m===prefix[n-1],"OEIS prefix");
   if(prev!==null){let g=m-prev;req(allowed.has(g),"gap z="+z+" g="+g);seen.add(g)}
   prev=m;let err=m-4*n;max=Math.max(max,Math.abs(err));
   if(z===2&&Math.abs(err)>9&&first===null)first=[n,m,err];
   if(n<=25){let a=BigInt(m),b=floorR(z,a);for(let i=0;i<20;i++){let c=floorR(z,b);req(c===BigInt(z)*(a+b)-1n&&c%2n===1n,"orbit recurrence");a=b;b=c;orbits++}}
  }
  req(seen.size===allowed.size,"missing gap z="+z);maxima.push(z+":"+max)
 }
 req(JSON.stringify(first)==="[838,3363,11]","first counterexample "+first);
 return `PASS ${checked} odd seeds, ${orbits} exact BigInt recurrence steps; all predicted gaps observed for z=1..20; first z=2 violation n=${first[0]}, a(n)=${first[1]}, error=${first[2]}; maxima ${maxima.join(",")}`;
}
console.log(verify());
