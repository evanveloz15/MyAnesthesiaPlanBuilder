global.window={};for(const f of['data','procs'])eval(require('fs').readFileSync('/home/claude/map/src/'+f+'.js','utf8'));const w=window,T=w.SHARED_DEFAULT,B=b=>T.boxes.find(x=>x.id==b),C=(b,c)=>B(b)?.chips.find(x=>x.id==c),U=s=>s.replace(/_/g,' ');let bad=[];
for(const b of T.boxes){const s=new Set();b.chips.forEach(c=>{if(s.has(c.id))bad.push('dup '+b.id+':'+c.id);s.add(c.id)})}
for(const[k,to]of w.LINKS){const[b,c,n]=k.split(':');if(!C(b,c)||n&&!C(b,c).o.includes(n))bad.push('from '+k);for(const x of to.split(' ')){const[b,c,p]=x.split(':');if(!C(b,c)||p&&!C(b,c).o.includes(U(p)))bad.push('to '+x)}}
for(const[k,s]of Object.entries(w.STARTERS))for(const[b,l]of Object.entries(s.c))for(const x of l){const[c,p]=x.split('~');if(!C(b,c)||p&&!p.split(';').every(q=>C(b,c).o.includes(q)))bad.push('start '+k+' '+b+':'+x)}
for(const k in w.LEARN){const[b,c]=k.split(':');if(b=='starter'?!w.STARTERS[c]:!C(b,c))bad.push('learn '+k)}
for(const c of w.EXAMPLE.cases)for(const[b,v]of Object.entries(c.v))for(const i in v.c||{})if(!C(b,i))bad.push('ex '+b+':'+i);
for(const l of Object.values(w.PROCS))for(const p of l)if(p[2]&&!w.STARTERS[p[2]])bad.push(p[2]);
// ids used in app.js rules must exist
const a=require('fs').readFileSync('/home/claude/map/src/app.js','utf8');for(const m of a.matchAll(/\b(?:add|has|hit|put|cut)\('([a-z0-9]+)', '([a-z0-9-]+)'/g))if(B(m[1])&&!C(m[1],m[2]))bad.push('app '+m[1]+':'+m[2]);
// every old option still exists, so saved plans keep working (meds:nkda and meds:allergy moved to Allergies)
const N=T;global.window={};eval(require('fs').readFileSync('/home/claude/map/keep_v3/data.js','utf8'));for(const b of window.SHARED_DEFAULT.boxes)for(const c of b.chips){const n=N.boxes.find(x=>x.id==b.id)?.chips.find(x=>x.id==c.id);if(!n&&!(b.id=='meds'&&/^(nkda|allergy)$/.test(c.id)))bad.push('lost '+b.id+':'+c.id);else if(n)for(const o of c.o)if(!n.o.includes(o)&&!n.o.includes(w.REPICK[o]))bad.push('lost pick '+b.id+':'+c.id+':'+o)}
console.log(bad.length?bad:'all links ok')
