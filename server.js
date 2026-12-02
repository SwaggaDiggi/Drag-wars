// TikTok LIVE -> Drag Wars bridge
// Usage: node server.js <tiktok_username>   then open http://localhost:8080
const http = require('http');
const fs = require('fs');
const path = require('path');
const { WebSocketServer } = require('ws');

const username = (process.argv[2] || process.env.TIKTOK_USERNAME || '').replace(/^@/, '');
const PORT = Number(process.env.PORT) || 8080;
if (!username) {
  console.log('Usage: node server.js <tiktok_username>');
  process.exit(1);
}

const MODELS = path.join(__dirname, 'models');
function serveModels(req, res) {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/models/index.json') {   // list every models/<carId>.glb (+ optional models/models.json overrides)
    let list = [], over = {};
    try { over = JSON.parse(fs.readFileSync(path.join(MODELS, 'models.json'), 'utf8')); } catch (e) { }
    try { for (const f of fs.readdirSync(MODELS)) if (/\.glb$/i.test(f)) list.push({ id: f.replace(/\.glb$/i, '').toLowerCase(), file: f }); } catch (e) { }
    for (const id in over) { const it = list.find(x => x.id === id) || (over[id].file && list.find(x => x.file === over[id].file)); if (it) Object.assign(it, over[id], { id }); else if (over[id].file) list.push({ id, ...over[id] }); }
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(list)); return;
  }
  const file = path.join(MODELS, path.basename(url));
  if (!file.startsWith(MODELS) || !fs.existsSync(file)) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': 'model/gltf-binary' }); fs.createReadStream(file).pipe(res);
}
const server = http.createServer((req, res) => {
  if (req.url.startsWith('/models/')) return serveModels(req, res);
  const page = req.url.startsWith('/control') ? 'control.html' : (req.url === '/' || req.url.startsWith('/?') || req.url.startsWith('/game.html')) ? 'game.html' : null;
  if (!page) { res.writeHead(404); res.end('Not found'); return; }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  fs.createReadStream(path.join(__dirname, page)).pipe(res);
});
const wss = new WebSocketServer({ server });
let lastStatus = { state: 'connecting', username };

function send(event, data) {
  const msg = JSON.stringify({ event, data });
  wss.clients.forEach(c => { if (c.readyState === 1) c.send(msg); });
}
wss.on('connection', ws => {
  ws.send(JSON.stringify({ event: 'status', data: lastStatus }));
  // relay between the game and the streamer control page (control commands one way, game state the other)
  ws.on('message', raw => {
    let m; try { m = JSON.parse(String(raw)); } catch (e) { return; }
    if (!m || (m.event !== 'control' && m.event !== 'state')) return;
    const msg = JSON.stringify(m);
    wss.clients.forEach(c => { if (c !== ws && c.readyState === 1) c.send(msg); });
  });
});
function status(state, extra = {}) { lastStatus = { state, username, ...extra }; send('status', lastStatus); }

// Flatten v1 / v2 tiktok-live-connector payloads into one simple shape
const num = v => (v == null ? undefined : Number(v));
function user(d) {
  const u = d.user || {};
  const pic = u.profilePicture || {};
  return {
    uniqueId: d.uniqueId || u.uniqueId || u.displayId || String(d.userId || u.userId || 'viewer'),
    nickname: d.nickname || u.nickname || d.uniqueId || u.uniqueId || 'viewer',
    profilePictureUrl: d.profilePictureUrl || u.profilePictureUrl ||
      (pic.url && pic.url[0]) || (pic.urls && pic.urls[0]) || (pic.urlList && pic.urlList[0]) || ''
  };
}

const lib = require('tiktok-live-connector');
const Conn = lib.TikTokLiveConnection || lib.WebcastPushConnection;
// Optional free Euler Stream key (eulerstream.com) helps when TikTok blocks the room lookup:
//   set SIGN_API_KEY=your_key   (cmd)   before  node server.js <username>
const SIGN_KEY = process.env.SIGN_API_KEY || '';
// If TikTok blocks the room lookup, give the live room id directly:  node server.js <username> <roomId>   (or set ROOM_ID=...)
const ROOM_ID = String((process.argv[3] && !process.argv[3].startsWith('--') ? process.argv[3] : '') || process.env.ROOM_ID || '').trim();
if (SIGN_KEY && lib.SignConfig) lib.SignConfig.apiKey = SIGN_KEY;
const conn = new Conn(username, Object.assign({ processInitialData: false, enableExtendedGiftInfo: true }, SIGN_KEY ? { signApiKey: SIGN_KEY } : {}));
const EV = Object.assign({ GIFT: 'gift', CHAT: 'chat', LIKE: 'like', MEMBER: 'member', STREAM_END: 'streamEnd' }, lib.WebcastEvent || {});
const CE = Object.assign({ DISCONNECTED: 'disconnected' }, lib.ControlEvent || {});

const onGift = d => {
  const g = d.giftDetails || d.gift || {};
  send('gift', {
    ...user(d),
    giftId: num(d.giftId ?? g.id ?? g.giftId),
    giftName: d.giftName || g.giftName || g.name || 'Gift',
    diamondCount: num(d.diamondCount ?? g.diamondCount ?? g.diamond_count) || 0,
    giftType: num(d.giftType ?? g.giftType ?? g.type),
    repeatCount: num(d.repeatCount) || 1,
    repeatEnd: !!d.repeatEnd
  });
};
conn.on(EV.GIFT, onGift);
const onChat = d => send('chat', { ...user(d), comment: String(d.comment || d.content || '') });
conn.on(EV.CHAT, onChat);
const onLike = d => send('like', { ...user(d), likeCount: num(d.likeCount ?? d.count) || 1 });
conn.on(EV.LIKE, onLike);
const onMember = d => send('member', user(d));
conn.on(EV.MEMBER, onMember);
conn.on(EV.STREAM_END, () => { status('offline'); });
conn.on(CE.DISCONNECTED, () => { if (useTikTools) return; status('reconnecting'); setTimeout(connect, 10000); });

// ---- Plan B: tik.tools hosted WebSocket (finds your room for you — no room id, works with their free demo key) ----
// Starts automatically after the normal connection fails to find your room, or force it:  node server.js <username> --tiktools
// Your own free key (tik.tools) gives higher limits:  set TIKTOOLS_KEY=tk_...
const TIKTOOLS_KEY = process.env.TIKTOOLS_KEY || 'your_api_key';
let useTikTools = process.argv.includes('--tiktools') || process.argv.includes('--tikfinity'), roomFails = 0, tt = null;
// ---- Plan C: TikFinity desktop app (free). Run TikFinity, log in, go LIVE, then:  node server.js <username> --tikfinity ----
const useTikFinity = process.argv.includes('--tikfinity');
const TIKFINITY_URL = process.env.TIKFINITY_URL || 'ws://localhost:21213/';
function connectTikTools() {
  status('connecting');
  const WebSocket = require('ws');
  const SRC = useTikFinity ? 'TikFinity' : 'tik.tools';
  const url = useTikFinity ? TIKFINITY_URL : `wss://api.tik.tools?uniqueId=${encodeURIComponent(username)}&apiKey=${encodeURIComponent(TIKTOOLS_KEY)}`;
  console.log(useTikFinity ? `Connecting to TikFinity at ${TIKFINITY_URL} (TikFinity must be open and connected to your LIVE)...`
    : `Connecting through tik.tools to @${username}${TIKTOOLS_KEY === 'your_api_key' ? ' (free demo key)' : ''}...`);
  tt = new WebSocket(url);
  let got = false;
  tt.on('message', raw => {
    let m; try { m = JSON.parse(String(raw)); } catch (e) { return; }
    const ev = String(m.event || m.type || '').toLowerCase(), d = m.data || m;
    if (!got && ['gift', 'chat', 'like', 'member', 'roomuser', 'connected'].includes(ev)) { got = true; console.log(`Connected to @${username}'s LIVE (${SRC})`); status('live'); }
    if (ev === 'gift') onGift({ ...d, giftDetails: d.giftDetails || d.gift || d });
    else if (ev === 'chat') onChat(d);
    else if (ev === 'like') onLike(d);
    else if (ev === 'member') onMember(d);
    else if (ev === 'streamend' || ev === 'stream_end') status('offline');
    else if (ev === 'error') console.log('tik.tools:', d.message || d.error || JSON.stringify(d).slice(0, 200));
  });
  tt.on('open', () => { console.log(SRC + ' socket open — waiting for LIVE events (you must be LIVE)'); if (useTikFinity) { console.log(`Connected to TikFinity`); status('live'); } });
  tt.on('close', (code, reason) => { console.log(SRC + ' closed:', code, String(reason || '') || '(no reason)', '— retrying in 15s'); status('reconnecting'); setTimeout(connectTikTools, 15000); });
  tt.on('error', e => console.log(SRC + ' error:', e.message, useTikFinity ? '(is TikFinity open?)' : ''));
}

function connect() {
  if (useTikTools) return connectTikTools();
  status('connecting');
  Promise.resolve().then(() => ROOM_ID ? conn.connect(ROOM_ID) : conn.connect())
    .then(() => { console.log(`Connected to @${username}'s LIVE`); status('live'); })
    .catch(err => {
      console.log('Connect failed (is the account LIVE?):', err && err.message ? err.message : err);
      if (!ROOM_ID && /room id|business plan|sign/i.test(String(err && err.message)) && ++roomFails >= 2) {
        console.log('TikTok is blocking the room lookup — switching to tik.tools (Plan B).'); useTikTools = true; }
      status('offline', { error: String(err && err.message || err) });
      setTimeout(connect, 15000);
    });
}

server.listen(PORT, () => {
  console.log(`Drag Wars running: http://localhost:${PORT}`);
  console.log(`Demo mode (no LIVE needed): http://localhost:${PORT}/?demo=1`);
  console.log(`Streamer control (open on your phone/PC, off-stream): http://localhost:${PORT}/control`);
  connect();
});
