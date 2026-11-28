'use strict';
function check(){
 const ok=(b)=>{if(!b)throw Error('verification failed');};
 const composite=x=>{if(x<4)return false;for(let p=2;p*p<=x;p++)if(x%p===0)return true;return false;};
 const expected=[4,6,9,10,14,20,25,32,40,49,60,70,82,95,110,124,140,158,175,194,214,235,258,280,304,329,355,382,410,440,469,500,532,565,600,634,670,707,745,784,824,865,908,950,994,1040,1085,1132,1180,1230,1281,1330,1382,1435];
 const cases=[[4,[]],[9,[]],[25,[1,2,4,9,100]],[6,[2,6,8,10]],[49,[1,3,5,7,11,101]],[100,[4,5,6,1000]]];
 let transitions=0;
 for(const [a,F] of cases){
  const used=new Set(F),seen=new Set();let x=a;
  ok(composite(x));
  for(let j=1;j<=1000;j++){
   if(a===4&&F.length===0&&j<=expected.length)ok(x===expected[j-1]);
   let d=1;while(used.has(d)||!composite(x+d))d++;
   ok(!used.has(d)&&d<=2*(j+F.length));used.add(d);seen.add(d);x+=d;
   ok(composite(x)&&x>=a+j*(j+1)/2&&x<=a+j*(j+1)+2*F.length*j);
   transitions++;
  }
  ok(seen.size===1000);
  for(let r=1;r<=100;r++)if(!F.includes(r))ok(seen.has(r));
 }
 return 'PASS 54 published terms, '+transitions+' exact greedy transitions, six seeds and eligible gaps through 100';
}
console.log(check());
