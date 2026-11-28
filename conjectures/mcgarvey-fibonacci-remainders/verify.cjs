'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const N=350,prefix=[0n,0n,0n,1n,3n,5n,10n,15n,28n,46n,79n,120n,207n,330n,540n,867n,1428n,2293n,3737n,6009n];
 let modChecks=0,sumChecks=0,prefixChecks=0,productChecks=0;
 for(let P=1;P<=8;P++){
  const p=BigInt(P),U=[0n,1n],V=[2n,p];
  for(let n=2;n<=N;n++){U[n]=p*U[n-1]+U[n-2];V[n]=p*V[n-1]+V[n-2];}
  for(let n=1;n<=N;n++){
   let direct=0n;for(let k=1;k<n;k++)direct+=U[n]%U[k];
   if(P===1&&n<=prefix.length){assert(direct===prefix[n-1],"OEIS prefix");prefixChecks++;}
   if(n<4)continue;
   const m=Math.floor(n/2),t=Math.floor((n-1)/2);
   let split=0n;for(let k=1;k<=m;k++)split+=U[n]%U[k];
   for(let j=1;j<=t;j++){
    const sign=j%2===0?1n:-1n;
    assert(U[n]===V[j]*U[n-j]-sign*U[n-2*j],"Lucas identity");productChecks++;
    const expected=j%2===1?U[n-2*j]:U[n-j]-U[n-2*j];
    assert(expected>=0n&&expected<U[n-j]&&expected===U[n]%U[n-j],"remainder identity");
    modChecks++;split+=expected;
   }
   assert(direct===split,"sum identity");sumChecks++;
  }
 }
 return `PASS 8 parameters; indices 4..350; ${sumChecks} sum comparisons; ${productChecks} Lucas identities; ${modChecks} exact remainder identities; ${prefixChecks} OEIS prefix checks`;
};
console.log(check());
