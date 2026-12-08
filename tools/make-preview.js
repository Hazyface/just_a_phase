// Makes the preview page for a change before it goes live: the app as it is on a branch, set up to run
// as the private claude.ai artifact "Just a Phase preview", which you open on a phone or iPad and turn
// to see portrait and landscape.
//
//   node tools/make-preview.js [git revision] [out file]
//
// With no revision it uses index.html as it is on disk. The out file defaults to preview.html in the
// current folder; publish that file to the preview artifact (same link every time).
//
// The preview copy differs from the app in three small ways, all at the top of <head>:
// - it loads the sample game (Aaron 430 on Phase 7, Corrina 575 on Phase 6) fresh for each new preview,
//   in the artifact's own storage, which is separate from the real game on GitHub Pages;
// - the update check can't look at the preview's own page, so no green dot shows there;
// - a small "Preview" tag sits at the top, so it's never mistaken for the real app.
const fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');

const root = path.join(__dirname, '..');
const [rev, outFile = 'preview.html'] = process.argv.slice(2);
let html = rev
  ? execFileSync('git', ['show', rev + ':index.html'], {cwd: root, encoding: 'utf8'})
  : fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const label = rev ? execFileSync('git', ['rev-parse', '--short', rev], {cwd: root, encoding: 'utf8'}).trim() : 'working copy';

// the same sample game the history pictures use
const made = {v: 0, c: true, n: [0, 0, 0], t: null}, behind = {v: 0, c: false, n: [0, 0, 0], t: 0};
const hands = [];
for (let k = 0; k < 6; k++) hands.push([made, k < 5 ? made : behind]);
hands.push([{v: 430, c: false, n: [0, 0, 0], t: 430}, {v: 575, c: false, n: [0, 0, 0], t: 575}]);
const game = JSON.stringify({names: ['Aaron', 'Corrina'], hands});
const build = label + ' ' + new Date().toISOString();

const head = `<title>Just a Phase preview</title>
<meta name="claude:search" content="A preview of the Just a Phase scorekeeper for a two-player card game: two player panels with scores, the current phase with example cards, and buttons to count cards and save each hand. Turn the phone to see the portrait and landscape layouts before a change goes live.">
<style>#pv-tag{position:fixed;z-index:9;top:calc(env(safe-area-inset-top) + 4px);left:50%;transform:translateX(-50%);font:700 11px/1 system-ui,sans-serif;letter-spacing:.02em;color:#2b1166;background:#ffd60a;border-radius:99px;padding:4px 9px;opacity:.85;pointer-events:none}</style>
<script>(()=>{/* preview only (tools/make-preview.js, ${build}) */
try{if(localStorage.p10preview!==${JSON.stringify(build)}){localStorage.p10=${JSON.stringify(game)};localStorage.p10preview=${JSON.stringify(build)};localStorage.removeItem('p10load')}}catch(e){}
const f=window.fetch.bind(window);window.fetch=(u,o)=>u===location.pathname?Promise.reject(new Error('preview')):f(u,o);
addEventListener('DOMContentLoaded',()=>{const t=document.createElement('div');t.id='pv-tag';t.textContent='Preview';document.body.append(t)})})()</script>`;

if ((html.match(/<title>[^<]*<\/title>/g) || []).length !== 1) throw new Error('expected one <title> in index.html');
html = html.replace(/<title>[^<]*<\/title>/, head);
fs.writeFileSync(outFile, html);
console.log(`wrote ${outFile} from ${label}`);
