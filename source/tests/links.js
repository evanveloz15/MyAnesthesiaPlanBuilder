global.window={};require('fs');eval(require('fs').readFileSync('/home/claude/map/src/data.js','utf8'));const w=window,T=w.SHARED_DEFAULT,h=(b,c)=>T.boxes.find(x=>x.id==b)?.chips.some(x=>x.id==c);let bad=[];
for(const b of T.boxes){const s=new Set();b.chips.forEach(c=>{if(s.has(c.id))bad.push('dup '+b.id+':'+c.id);s.add(c.id)})}
for(const[k,to]of w.LINKS)for(const x of[k,...to.split(' ')]){const[b,c]=x.split(':');if(!h(b,c))bad.push('link '+x)}
for(const[k,s]of Object.entries(w.STARTERS))for(const[b,l]of Object.entries(s.c))for(const c of l)if(!h(b,c))bad.push('start '+k+' '+b+':'+c);
for(const k in w.LEARN){const[b,c]=k.split(':');if(b!='starter'&&!h(b,c))bad.push('learn '+k)}
for(const c of w.EXAMPLE.cases)for(const[b,v]of Object.entries(c.v))for(const i in v.c||{})if(!h(b,i))bad.push('ex '+b+':'+i);
for(const l of Object.values(w.PROCS))for(const p of l)if(p[2]&&!w.STARTERS[p[2]])bad.push(p[2]);console.log(bad.length?bad:'all links ok')
