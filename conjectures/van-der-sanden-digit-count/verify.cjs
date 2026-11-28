'use strict';
function check(){
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 const digits=(x,b)=>{const a=[];while(x){a.push(x%b);x=Math.floor(x/b);}return a;};
 const published=[1,2,3,4,5,6,7,8,9,11,12,13,14,15,16,17,18,19,22,23,24,25,26,27,28,29,33,34,35,36,37,38,39,44,45,46,47,48,49,55,56,57,58,59,66,67,68,69,77,78,79,88,89,99,111,112,113,114,115,116,117,118,119,122,123,124,125,126,127,128,129,133];
 let steps=0;const witnesses=[];
 for(let b=2;b<=30;b++){
  const c=Array(b).fill(0);c[1]=1;let i=0,a=1,z=null;
  const bound=b===2?4:b**3-2*b*b+2*b;
  while(i<bound){
   const next=Math.min(...c.map((v,d)=>b*v+d).filter(x=>x>0));
   if(b<=10){let literal=1;while(Math.floor(literal/b)!==c[literal%b])literal++;ok(literal===next);}
   if(z===null)ok(next>a);
   a=next;i++;steps++;
   const ds=digits(a,b);if(ds.includes(0)&&z===null)z=[i,a];
   for(const d of ds)c[d]++;
   if(b===10&&i<published.length)ok(a===published[i]);
   if(a%b===0)break;
  }
  ok(z!==null&&a%b===0&&i===z[0]+1&&i<=bound&&(a===b||a===2*b));
  if(b===2)ok(i===4&&a===2);
  if(b===4)ok(z[0]===21&&z[1]===66&&i===22&&a===8);
  if(b===10)ok(z[0]===331&&z[1]===1002&&i===332&&a===20);
  if(b<=10)witnesses.push(b+':'+i+','+a);
 }
 return 'PASS bases 2..30, '+steps+' exact transitions, 72 published decimal terms; first multiples '+witnesses.join('; ');
}
console.log(check());
