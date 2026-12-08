// Renders the four history screenshots of one version of the app: iPhone and iPad, portrait and landscape.
//
//   node history/shoot.js <id> <source> [phases]
//   node history/shoot.js all          (every entry in history/revisions.json)
//
// <source> is a git revision (git:98a2a99) or a saved page (history/early/1_first-landscape-redesign.html.txt).
// Add "phases" to shoot the Phases view instead of the game. Writes history/shots/<id>/*.webp.
// Every shot shows the same sample game (Aaron 430 on Phase 7, Corrina 575 on Phase 6) at the first frame
// of the card animation, so the pictures differ only where the app changed. Needs Node and Playwright.
const {chromium, devices} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), {execFileSync} = require('child_process');

const root = path.join(__dirname, '..');
const args = process.argv.slice(2);
const jobs = args[0] === 'all'
  ? JSON.parse(fs.readFileSync(path.join(__dirname, 'revisions.json'))).map(r => [r.id, r.source, r.view])
  : [args];
if (!jobs[0][0] || !jobs[0][1]) { console.error('usage: node history/shoot.js <id> <git:rev | file> [phases] | all'); process.exit(1); }

// the sample game, in the saved-game format every version reads (localStorage key p10)
const made = {v: 0, c: true, n: [0, 0, 0], t: null}, behind = {v: 0, c: false, n: [0, 0, 0], t: 0};
const hands = [];
for (let k = 0; k < 6; k++) hands.push([made, k < 5 ? made : behind]);
hands.push([{v: 430, c: false, n: [0, 0, 0], t: 430}, {v: 575, c: false, n: [0, 0, 0], t: 575}]);
const game = JSON.stringify({names: ['Aaron', 'Corrina'], hands});

const SIZES = [['iphone-portrait', 'iPhone 13'], ['iphone-landscape', 'iPhone 13 landscape'],
               ['ipad-portrait', 'iPad Pro 11'], ['ipad-landscape', 'iPad Pro 11 landscape']];

(async () => {
  let page;
  const server = http.createServer((q, r) => { r.writeHead(200, {'content-type': 'text/html; charset=utf-8'}); r.end(page); });
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  for (const [id, src, view] of jobs) {
    page = src.startsWith('git:')
      ? execFileSync('git', ['show', src.slice(4) + ':index.html'], {cwd: root})
      : fs.readFileSync(path.resolve(root, src));
    const out = path.join(__dirname, 'shots', id);
    fs.mkdirSync(out, {recursive: true});
    for (const [name, device] of SIZES) {
      const ctx = await browser.newContext({...devices[device], deviceScaleFactor: 2, reducedMotion: 'reduce'});
      // load the sample game, and hold the card animation still
      await ctx.addInitScript(g => { localStorage.p10 = g; window.setInterval = () => 0; }, game);
      const p = await ctx.newPage();
      const errors = [];
      p.on('pageerror', e => errors.push(e.message));
      await p.goto(url, {waitUntil: 'networkidle'});
      await p.evaluate(() => document.fonts.ready);
      if (view === 'phases') await p.click('#tP');
      await p.waitForTimeout(300);
      const png = await p.screenshot();
      // WebP keeps the pictures small; the browser does the encoding
      const webp = await p.evaluate(async b64 => {
        const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
        const cv = document.createElement('canvas'); cv.width = img.naturalWidth; cv.height = img.naturalHeight;
        cv.getContext('2d').drawImage(img, 0, 0);
        return cv.toDataURL('image/webp', 0.85).split(',')[1];
      }, png.toString('base64'));
      fs.writeFileSync(path.join(out, name + '.webp'), Buffer.from(webp, 'base64'));
      console.log(`${id}/${name}.webp` + (errors.length ? '  page errors: ' + errors.join('; ') : ''));
      await ctx.close();
    }
  }
  await browser.close();
  server.close();
})();
