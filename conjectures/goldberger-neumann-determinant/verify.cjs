'use strict';
function check(){
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 const det=(m)=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
 let count=0;
 for(let q=2n;q<=40n;q++)for(let p=1n;p<q;p++){
  const B=[[0n,q,0n],[0n,0n,q],[q-p,p,0n]];
  ok(B.every(r=>r.every(v=>v>=0n)&&r.reduce((a,b)=>a+b,0n)===q));
  ok(det(B)===q*q*(q-p));
  const trace=B[0][0]+B[1][1]+B[2][2];
  let minor=0n;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)minor+=B[i][i]*B[j][j]-B[i][j]*B[j][i];
  ok(trace===0n&&minor===-p*q);
  for(let x=3n;x<=10n;x++){
   const D=det(B.map((r,i)=>r.map((v,j)=>(i===j?q*x:0n)-v)));
   const lhs=D+(-minor)*q*(x-1n)**2n, rhs=q**3n*(x**3n-1n);
   ok(lhs-rhs===p*q*q*(x-1n)*(x-2n)&&lhs>rhs);
   if(p===1n&&q===2n&&x===3n)ok(lhs===27n*8n&&rhs===26n*8n);
   count++;
  }
 }
 const P=[[0n,1n,0n],[0n,0n,1n],[0n,1n,0n]];
 const d=det(P.map((r,i)=>r.map((v,j)=>(i===j?3n:0n)-v)));
 ok(det(P)===0n&&d===24n&&d+4n===28n);
 return 'PASS '+count+' exact rational-family checks; 27 > 26; rank-two witness 28 > 26';
}
console.log(check());
