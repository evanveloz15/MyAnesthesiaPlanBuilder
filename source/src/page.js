/* The page shell. index.html is built from this, and Publish uses it to save a new shared template into the page. */
window.PAGE = json => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>My Anesthesia Plan</title>
<meta name="claude:search" content="Anesthetic plan builder. Structured pre-op assessment and VPMIAME plan with printable Day Sheet and Case Plan PDFs and a drug quick reference. Fields and options can be renamed, added and shared as templates. Teal and white form with a live sheet preview. Also known as a pre-op case prep form or OR day sheet maker.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="app.css">
<script>try{var l=JSON.parse(localStorage.getItem('map-look')||'{}'),r=document.documentElement;if(l.t)r.dataset.look=l.t;if(l.m&&l.m!='auto')r.dataset.theme=l.m;if(l.z)r.dataset.size='large'}catch(e){}<\/script></head><body>
<header><div class="ti"><h1>My Anesthesia Plan</h1><p id="tname"></p></div><button type="button" data-a="undo" id="undo" disabled>Undo</button><div class="hb"><button type="button" data-a="lib">Saved plans</button><button type="button" data-a="tpls">Templates</button><button type="button" data-a="edit" id="edit">Customize</button><button type="button" data-a="menu" id="menu">Menu</button></div></header>
<section aria-label="Notices"><div class="ban" id="old" hidden><span id="oldt"></span><button type="button" data-a="newday">Start new day</button><button type="button" data-a="oldno">Keep</button></div>
<div class="ban" id="exnote" hidden>Example with fictional patients.<button type="button" data-a="exout">Clear and start</button></div>
<div class="ban" id="upd" hidden>The standard template has been updated.<button type="button" data-a="updsee">Update my template</button><button type="button" data-a="updno">Not now</button></div></section>
<div id="stick"><nav id="cases" aria-label="Cases"></nav><nav id="steps" aria-label="Steps"></nav></div>
<div id="wrap"><main id="form"><p>Loading...</p></main><aside id="side" aria-label="Live preview"></aside><div id="bar"></div></div>
<footer><span id="stat"></span><button type="button" data-a="how">How it works</button><button type="button" data-a="appearance">Appearance</button><button type="button" data-a="about">About, privacy and references</button><span>For anesthesia clinicians and trainees. Does not replace clinical judgment.</span></footer>
<div id="toast" role="status"></div><dialog id="dlg"><button type="button" id="dclose" data-a="close">Close</button><div id="dbody"></div></dialog>
<script type="application/json" id="shared-template">${json}<\/script>
<script src="fonts.js"><\/script><script src="jspdf.js"><\/script><script src="page.js"><\/script><script src="data.js"><\/script><script src="sheets.js"><\/script><script src="app.js"><\/script>
</body></html>`;
