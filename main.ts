import {readdirSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs';
let name=null,data;
try{name=readdirSync('/input')[0];data=readFileSync('/input/'+name,'utf8');}
catch{data=readFileSync(0,'utf8');}
const rowsIn=JSON.parse(data);
const colIdx=new Map();
const rows=[];
function esc(s){
  return (s.includes(',')||s.includes('"')||s.includes('\n')||s.includes('\r'))
    ?'"'+s.replaceAll('"','""')+'"':s;
}
function walk(obj,prefix,out){
  for(const k in obj){
    const v=obj[k],key=prefix?prefix+'.'+k:k;
    if(v!==null&&typeof v==='object'){
      if(Array.isArray(v)){
        let i=colIdx.get(key);
        if(i===undefined){i=colIdx.size;colIdx.set(key,i);}
        out.push(i,esc(JSON.stringify(v)));
      }else walk(v,key,out);
    }else{
      let i=colIdx.get(key);
      if(i===undefined){i=colIdx.size;colIdx.set(key,i);}
      out.push(i,v===null?'':typeof v==='string'?esc(v):String(v));
    }
  }
}
for(let r=0;r<rowsIn.length;r++){const out=[];walk(rowsIn[r],'',out);rows.push(out);}
const cols=[...colIdx.keys()].sort();
const pos=new Int32Array(cols.length);
for(let i=0;i<cols.length;i++)pos[colIdx.get(cols[i])]=i;
const lines=new Array(rows.length+1);
lines[0]=cols.map(esc).join(',');
const ncols=cols.length;
for(let r=0;r<rows.length;r++){
  const cells=new Array(ncols).fill('');
  const out=rows[r];
  for(let i=0;i<out.length;i+=2)cells[pos[out[i]]]=out[i+1];
  lines[r+1]=cells.join(',');
}
const ans=lines.join('\n')+'\n';
if(name){mkdirSync('/output',{recursive:true});writeFileSync('/output/'+name.slice(0,-3)+'.out',ans);}
else process.stdout.write(ans);
