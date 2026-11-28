'use strict';
function verify(){
 const req=(x,m)=>{if(!x)throw Error(m)};
 function digits(x,b){let a=[];while(x){a.push(x%b);x=Math.floor(x/b)}return a}
 function fast(b){let c=Array(b).fill(0);c[1]=1;let a=[1],before=null;
  for(let n=1;n<=b*b*(b-1)+2;n++){
   let x=Infinity;for(let d=0;d<b;d++){let y=b*c[d]+d;if(y>0)x=Math.min(x,y)}
   if(b===10&&n===331)before=c.slice();
   a.push(x);
   if(x%b===0)return {n,x,a,before};
   for(let d of digits(x,b))c[d]++;
  }throw Error("bound "+b)
 }
 let transitions=0,independent=0;let summary=[];
 for(let b=2;b<=40;b++){
  const r=fast(b);req(r.n<=b*b*(b-1)+2,"index");req([b,2*b].includes(r.x),"value");transitions+=r.n;
  if(b<=10){let seq=[1];for(let n=1;n<=r.n;n++){
   let c=Array(b).fill(0);for(let x of seq)for(let d of x.toString(b))c[Number(d)]++;
   let x=1;while(Math.floor(x/b)!==c[x%b])x++;
   req(x===r.a[n],"independent b="+b+" n="+n);seq.push(x);independent++;
  }}
  if([2,3,4,5,8,10,16,32,40].includes(b))summary.push([b,r.n,r.x]);
 }
 let r=fast(10),q=fast(4);
 req(r.n===332&&r.x===20,"decimal");req(q.n===22&&q.x===8&&q.a[21]===66,"base four");
 req(r.before.join(",")==="0,102,100,100,100,100,100,100,100,128","decimal inventory");
 req(r.a.slice(-3).join(",")==="998,1002,20","decimal tail");
 const prefix=[1,2,3,5,6,7,10,11,15,21,22,23,26,27,31,38,39,43,47,55,62,66];
 req(q.a.slice(0,22).join(",")===prefix.join(","),"base-four prefix");
 return `PASS 39 bases (2..40); ${transitions} transitions; ${independent} independent candidate searches; decimal a(332)=20, base-four a(22)=8; examples ${summary.map(x=>x.join(":")).join(",")}`;
}
console.log(verify());
