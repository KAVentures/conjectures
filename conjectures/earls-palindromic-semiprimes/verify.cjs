'use strict';
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 const prime=n=>{if(n<2)return false;if(n%2===0)return n===2;for(let d=3;d*d<=n;d+=2)if(n%d===0)return false;return true};
 const pal=s=>s===s.split("").reverse().join("");
 let ps=[];
 for(let L=1;L<=7;L++){const h=Math.ceil(L/2);for(let n=10**(h-1);n<10**h;n++){const s=String(n);if(/[01]/.test(s))continue;const t=s+s.slice(0,Math.floor(L/2)).split("").reverse().join("");const p=Number(t);if(prime(p))ps.push(p)}}
 let pairs=0,hits=[];
 for(let i=0;i<ps.length;i++)for(let j=i;j<ps.length;j++){
  const p=ps[i],q=ps[j],v=p*q;
  req(Number.isSafeInteger(v),"unsafe product");
  const predicted=[4,6,9].includes(v)||(q>=10&&((p===2&&/^[234]+$/.test(String(q)))||(p===3&&/^[23]+$/.test(String(q)))));
  req(pal(String(v))===predicted,"pair "+p+" "+q);pairs++;
  if(predicted)hits.push(v);
 }
 let carryChecks=0;
 for(let b=2;b<=16;b++)for(let n=1;n<=3000;n++){
  let s=n.toString(b);if(!pal(s))continue;for(let k=1;k<b;k++){let t=(n*k).toString(b);req((t.length===s.length&&pal(t))===[...s].every(d=>k*parseInt(d,b)<b),"carry lemma");carryChecks++}
 }
 req([64646,64846,96969,6444446,9666669].every(n=>hits.includes(n)),"examples");
 return `PASS ${ps.length} restricted palindromic primes; ${pairs} unordered pairs; ${hits.length} palindromic products; ${carryChecks} carry-lemma tests in bases 2..16`;
}
console.log(verify());
