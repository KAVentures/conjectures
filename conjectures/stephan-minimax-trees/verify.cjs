'use strict';
const check=function check(){
 const N=200,C=[[1n]],m=[1n],b=[1n];
 const assert=(cond,msg)=>{if(!cond)throw Error(msg)};
 for(let n=1;n<=N;n++){
  C[n]=Array.from({length:n+1},(_,k)=>k===0||k===n?1n:C[n-1][k-1]+C[n-1][k]);
  let t=0n,u=0n;
  for(let k=0;k<n;k++)t+=C[n-1][k]*m[k]*m[n-1-k];
  m[n]=(n===1?1n:2n)*t;
  for(let k=1;k<=n;k+=2)u+=C[n][k]*b[n-k];
  b[n]=u;
 }
 const bp=[1n,1n,2n,7n,32n,181n,1232n,9787n,88832n,907081n,10291712n];
 const mp=[1n,1n,4n,20n,128n];
 for(let k=0;k<bp.length;k++)assert(b[k]===bp[k],"OEIS A006154 prefix");
 for(let k=0;k<mp.length;k++)assert(m[k]===mp[k],"A080795 prefix");
 for(let n=0;n<=N;n+=2)assert(m[n]===(2n**BigInt(n/2))*b[n],"identity "+n);
 return `PASS 101 exact even-index identities through n=200; 16 prefix checks\n`+[2,4,6,8,10].map(n=>`${n}: ${m[n]} = ${2n**BigInt(n/2)} * ${b[n]}`).join("\n");
};
console.log(check());
