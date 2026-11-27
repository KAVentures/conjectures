'use strict';
// Dependency-free finite check. Does not certify novelty or universal mathematics.
function verify(){
 function req(x){if(!x)throw Error("assertion failed")}
 function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
 const N=2000,T=N*(N+1)/2,B=2*T+10;
 const s=new Uint8Array(B+1);s.fill(1);s[0]=s[1]=0;
 for(let p=2;p*p<=B;p++)if(s[p])for(let j=p*p;j<=B;j+=p)s[j]=0;
 const C=[],P=[];for(let j=1;j<=B;j++)(s[j]?P:C).push(j);
 function bis(a,x){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<=x)l=m+1;else r=m}return l}
 const M=[0,1,3,8,14];let K=bis(C,14);const exceptions=[];
 let prev=[9,10,12,14],used=new Set([1,2,3,4,6,8,...prev]);
 // Direct original rule, with no use of formula for eligibility.
 for(let n=5;n<=N;n++){
  let r=bis(P,Math.floor(M[n-1]/2))-bis(P,Math.floor(M[n-2]/2));
  req(r>=0&&r<n);K+=n-r;req(K<=C.length);M[n]=C[K-1];
  let L=M[n-1]-M[n-2];
  if(Math.min(L,M[n-2])<Math.floor(Math.sqrt(M[n]))){
   exceptions.push(n);let previous=[];
   for(let j=M[n-2]+1;j<=M[n-1];j++)if(!s[j])previous.push(j);
   for(let x=M[n-1]+1;x<=M[n];x++)if(!s[x])req(previous.some(j=>gcd(x,j)>1));
  }
  if(n<=60){
   let direct=[];for(let x=1;direct.length<n;x++)if(!used.has(x)&&prev.some(y=>gcd(x,y)>1))direct.push(x);
   let expected=[];for(let x=M[n-1]+1;x<=M[n];x++)if(!s[x])expected.push(x);
   for(let i=bis(P,Math.floor(M[n-2]/2));i<bis(P,Math.floor(M[n-1]/2));i++)expected.push(P[i]);
   expected.sort((a,b)=>a-b);req(JSON.stringify(expected)===JSON.stringify(direct));
   direct.forEach(x=>used.add(x));prev=direct;
  }
 }
 req(M[N]===2073910&&JSON.stringify(exceptions)==="[6]");
 return "PASS rows 5..2000, M_2000="+M[N]+", exceptional rows "+JSON.stringify(exceptions)+", direct gcd comparison through row 60";
}
console.log(verify());
