'use strict';
const fs=require('node:fs');
const path=require('node:path');
const cp=require('node:child_process');
const root=path.resolve(__dirname,'..');
const cat=JSON.parse(fs.readFileSync(path.join(root,'catalogue.json'),'utf8'));
const ids=new Set();
for(const p of cat.entries){
 if(ids.has(p.id))throw Error('duplicate id');ids.add(p.id);
 for(const f of [p.path+'/README.md',p.path+'/SOURCES.md',p.path+'/paper/paper.md',p.checker,p.expected])if(!fs.existsSync(path.join(root,f)))throw Error('missing '+f);
 const cmd=p.runtime==='node'?process.execPath:p.runtime==='python3'?'python3':null;
 if(!cmd)throw Error('unknown runtime '+p.runtime);
 const out=cp.execFileSync(cmd,[path.join(root,p.checker)],{encoding:'utf8'}).trim();
 const exp=fs.readFileSync(path.join(root,p.expected),'utf8').trim();
 if(out!==exp)throw Error(p.id+': unexpected output '+out);
 console.log(out);
}
console.log('PASS '+ids.size+' packages');
