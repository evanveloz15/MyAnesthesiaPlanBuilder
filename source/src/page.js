/* The page shell. index.html is built from this, and Publish uses it to save a new shared template into the page. */
window.PAGE = json => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><title>My Anesthesia Plan</title>
<meta name="claude:search" content="Anesthesia plan builder. Tap through patient history and a VPMIAME plan with checkboxes, then create a printable foldable Day Sheet or a full Case Plan PDF with a drug quick reference. Fields and options can be renamed, added and shared as templates. Teal and white form with a live sheet preview. Also known as a pre-op case prep form or OR day sheet maker.">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="app.css"></head><body>
<header><div class="ti"><h1>My Anesthesia Plan</h1><p id="tname"></p></div><button type="button" data-a="undo" id="undo" disabled>Undo</button><div class="hb"><button type="button" data-a="lib">My plans</button><button type="button" data-a="tpls">Templates</button><button type="button" data-a="edit" id="edit">Edit fields</button></div></header>
<section aria-label="Notices"><div class="ban" id="old" hidden><span id="oldt"></span><button type="button" data-a="newday">Start a new day</button><button type="button" data-a="oldno">Keep it</button></div>
<div class="ban" id="exnote" hidden>Example day with made-up patients.<button type="button" data-a="exout">Clear it and start mine</button></div>
<div class="ban" id="upd" hidden>The shared template has an update.<button type="button" data-a="updsee">Add the new parts to mine</button><button type="button" data-a="updno">Not now</button></div></section>
<div id="stick"><nav id="cases" aria-label="Cases"></nav><nav id="steps" aria-label="Steps"></nav></div>
<div id="wrap"><main id="form"><p>Loading your form...</p></main><aside id="side" aria-label="Live preview"></aside><div id="bar"></div></div>
<footer><span id="stat"></span><button type="button" data-a="example">See an example day</button><button type="button" data-a="about">About, privacy and doses</button><span>Resident-made, unofficial.</span></footer>
<div id="toast" role="status"></div><dialog id="dlg"><button type="button" id="dclose" data-a="close">Close</button><div id="dbody"></div></dialog>
<script type="application/json" id="shared-template">${json}<\/script>
<script src="fonts.js"><\/script><script src="jspdf.js"><\/script><script src="page.js"><\/script><script src="data.js"><\/script><script src="sheets.js"><\/script><script src="app.js"><\/script>
</body></html>`;
