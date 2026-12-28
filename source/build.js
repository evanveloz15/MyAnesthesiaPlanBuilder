const fs=require('fs'),S='src/';global.window={};eval(fs.readFileSync(S+'page.js','utf8'));
let html=window.PAGE('');for(const f of['fonts.js','jspdf.js','page.js','data.js','sheets.js','app.js','app.css'])fs.copyFileSync(S+f,'dist/art/'+f);fs.writeFileSync('dist/art/index.html',html);
let one=html.replace('<link rel="stylesheet" href="app.css">',()=>'<style>'+fs.readFileSync(S+'app.css','utf8')+'</style>').replace('<title>My Anesthesia Plan</title>','<title>My Anesthesia Plan Builder</title>\n<meta name="description" content="Fill in your OR cases, tap once, and print a foldable day sheet. Free, no account, nothing leaves your browser.">').replace(/<meta name="claude:search"[^>]*>\n/,'').replace('href="app.css"','');
one=one.replace('<script src="page.js"></script>','<script>window.SINGLE_FILE=true</script>');
for(const f of['fonts.js','jspdf.js','data.js','sheets.js','app.js'])one=one.replace(`<script src="${f}"></script>`,()=>'<script>'+fs.readFileSync(S+f,'utf8').replace(/<\/script/gi,'<\\/script')+'</script>');
fs.writeFileSync('dist/site/index.html',one);console.log(one.length);
