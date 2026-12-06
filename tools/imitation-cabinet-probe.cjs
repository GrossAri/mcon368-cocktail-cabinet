// Usage: node tools/imitation-cabinet-probe.cjs "$PWD"   (needs Playwright; path below is the cloud container one)
// Two separate Chromium processes open the INTEGRATED cabinet (#imitation/normal),
// pair through the embedded iframe with real WebRTC, no ?fast or ?stun flags.
const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = process.argv[2];
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]);
  if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'text/plain' }); r.end(fs.readFileSync(f)); });
const T = (id) => `[data-testid="${id}"]`;
(async () => {
  await new Promise((r) => srv.listen(0, r));
  const url = `http://localhost:${srv.address().port}/#imitation/normal`;
  const args = ['--disable-features=WebRtcHideLocalIpsWithMdns', '--no-sandbox'];
  const b1 = await chromium.launch({ args }), b2 = await chromium.launch({ args });
  const hp = await b1.newPage(), gp = await b2.newPage(); const errors = [];
  for (const [n, p] of [['host', hp], ['guest', gp]]) { p.on('pageerror', (e) => errors.push(n + ' ' + e.message)); p.on('console', (m) => m.type() === 'error' && errors.push(n + ' ' + m.text())); }
  await hp.goto(url); await gp.goto(url);
  const h = hp.frameLocator('#embed'), g = gp.frameLocator('#embed');
  const t0 = Date.now();
  await h.locator(T('mode-pair')).click(); await h.locator(T('btn-host')).click();
  const inviteBox = h.locator(T('invite-code'));
  await inviteBox.evaluate((el) => new Promise((res) => { const i = setInterval(() => { if (el.value.startsWith('IMG1.')) { clearInterval(i); res(); } }, 100); }));
  const invite = await inviteBox.inputValue(); console.log('invite ready after', Date.now() - t0, 'ms, length', invite.length);
  await g.locator(T('mode-pair')).click(); await g.locator(T('btn-guest')).click();
  await g.locator(T('invite-input')).fill(invite); await g.locator(T('btn-accept')).click();
  const replyBox = g.locator(T('reply-code'));
  await replyBox.evaluate((el) => new Promise((res) => { const i = setInterval(() => { if (el.value.startsWith('IMG1.')) { clearInterval(i); res(); } }, 100); }));
  await h.locator(T('reply-input')).fill(await replyBox.inputValue()); await h.locator(T('btn-connect')).click();
  await h.locator(`${T('screen-wait')}, ${T('screen-chat')}`).first().waitFor({ timeout: 30000 });
  await g.locator(`${T('screen-wait')}, ${T('screen-chat')}`).first().waitFor({ timeout: 30000 });
  console.log('CONNECTED: both cabinet pages left the pairing screen after', Date.now() - t0, 'ms');
  // Round 1: host judges. Send a marker; if routed to the human, the guest's iframe must show it.
  const tw = Date.now();
  await h.locator(T('screen-chat')).waitFor({ timeout: 20000 });
  console.log('matchmaking wait before chat opened:', Date.now() - tw, 'ms');
  const marker = 'cabinet-probe-' + Math.random().toString(36).slice(2, 8);
  await h.locator(T('chat-input')).fill(marker); await h.locator(T('chat-send')).click();
  await hp.waitForTimeout(1500);
  const guestChat = await g.locator(T('screen-chat')).isVisible();
  const delivered = guestChat && (await g.locator(T('chat-log')).innerText()).includes(marker);
  console.log('round 1 route seen by guest:', guestChat ? 'human (guest in chat)' : 'bot (guest not in chat)', '| marker delivered to guest:', delivered);
  console.log('errors:', JSON.stringify(errors));
  await b1.close(); await b2.close(); srv.close();
})().catch((e) => { console.log('PROBE FAILED:', e.message.split('\n')[0]); process.exit(1); });
