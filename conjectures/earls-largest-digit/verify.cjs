'use strict';
const check=function check(){
 const assert=(x,m)=>{if(!x)throw Error(m)};
 const digit=n=>{let m=0;for(const c of String(n))m=Math.max(m,Number(c));return m};
 const g=x=>x+Math.max(1,digit(x));
 const A=[0,1,2,4,8,16,22,24,28,36,42,46,52,57,64,70,77,84,92,101],B=[5,10,11,12,14,18,26,32,35,40,44,48,56,62,68,76,83,91,100,101];
 for(const path of [A,B,[3,6,12],[7,14]])for(let i=1;i<path.length;i++)assert(g(path[i-1])===path[i],"certificate edge");
 let max=0,steps=[];
 for(let s=0;s<9;s++){let x=s,t=0;while(x<101){x=g(x);t++;}assert(x===101,"entrance");steps.push(t);max=Math.max(max,t);}
 let translations=0;
 for(let d=3;d<=100;d++){const N=10n**BigInt(d);for(let s=0;s<9;s++){let x=N+BigInt(s),t=0;while(x<N+101n){x+=BigInt(digit(x));t++;}assert(x===N+101n&&t===steps[s],"translation");translations++;}}
 const target=1000101,reachable=new Uint8Array(target+10);reachable[target]=1;
 for(let x=target-1;x>=1;x--)reachable[x]=reachable[x+digit(x)];
 for(let s=1;s<1000000;s++)assert(reachable[s]===1,"start "+s);
 return `PASS 9 entrance states; max ${max} iterations; 41 certificate edges; ${translations} translated entrance checks; 999999 starting values by backward dynamic programming`;
};
console.log(check());
