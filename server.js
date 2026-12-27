const express = require('express');
const http = require('http');
const crypto = require('crypto');
const { Server } = require('socket.io');

const fs = require('fs');
const path = require('path');
const media = path.join(require('os').tmpdir(), 'khangle');
fs.rmSync(media, { recursive: true, force: true });
fs.mkdirSync(media, { recursive: true });
const MAX = 2 * 1024 * 1024 * 1024;
const clean = p => ({
  name: String(p?.name || '').slice(0, 16),
  color: /^#[0-9a-f]{6}$/i.test(p?.color) ? p.color : '#ffffff',
  skin: [0, 1, 2, 3, 4, 5].includes(p?.skin) ? p.skin : 0
});
const drop = f => f && fs.rm(f, { force: true }, () => {});
const app = express();
app.use('/media', express.static(media));
// Chủ phòng tải phim theo từng mảnh, nhiều mảnh cùng lúc
const CHUNK = 8 * 1024 * 1024, jobs = new Map();
const sendList = (id, r) => io.to(id).emit('list', r.list.map(({ url, name }) => ({ url, name })));
const owner = req => { const r = rooms.get(req.params.room); return r && req.headers['x-key'] === r.key ? r : null; };
app.post('/start/:room', (req, res) => {
  const r = owner(req), name = String(req.query.name), size = Number(req.query.size);
  const ext = name.match(/\.(mp4|webm|ogg|m4v|mov)$/i)?.[1];
  const total = r?.list.reduce((n, m) => n + m.size, 0);
  if (!r || !ext || !(size > 0 && size <= MAX && total + size <= 2 * MAX)) return res.status(400).end();
  const uid = crypto.randomBytes(12).toString('hex');
  const fname = uid + '.' + (/webm|ogg/i.test(ext) ? ext.toLowerCase() : 'mp4');
  const file = path.join(media, fname);
  fs.writeFileSync(file, '');
  jobs.set(uid, { room: req.params.room, file, url: '/media/' + fname, name: name.slice(0, 80), size, got: new Set() });
  res.json({ uid, chunk: CHUNK });
});
app.post('/chunk/:room/:uid', (req, res) => {
  const r = owner(req), j = jobs.get(req.params.uid), i = Number(req.query.i);
  if (!r || !j || j.room !== req.params.room || !Number.isInteger(i) || i < 0 || i * CHUNK >= j.size) return res.status(400).end();
  const want = Math.min(CHUNK, j.size - i * CHUNK);
  if (Number(req.headers['content-length']) !== want) return res.status(400).end();
  const out = fs.createWriteStream(j.file, { flags: 'r+', start: i * CHUNK });
  req.on('aborted', () => out.destroy());
  out.on('error', () => res.status(500).end());
  out.on('finish', () => {
    j.got.add(i);
    if (j.got.size === Math.ceil(j.size / CHUNK) && jobs.delete(req.params.uid)) {
      r.list.push(j);
      sendList(j.room, r);
    }
    res.end();
  });
  req.pipe(out);
});
// Đổi link TikTok rút gọn thành mã video
app.get('/tt', async (req, res) => {
  try {
    const u = new URL(String(req.query.u));
    if (u.protocol !== 'https:' || !/^(vt|vm|www)\.tiktok\.com$/.test(u.hostname)) return res.json({});
    const r = await fetch(u, { redirect: 'manual', signal: AbortSignal.timeout(8000) });
    res.json({ id: r.headers.get('location')?.match(/\/video\/(\d+)/)?.[1] });
  } catch { res.json({}); }
});

app.use(express.static(__dirname + '/public', { setHeaders: res => res.setHeader('Cache-Control', 'no-cache') }));
const server = http.createServer(app);
const io = new Server(server);
const rooms = new Map(); // mã phòng -> trạng thái

// Vị trí video hiện tại, tính theo đồng hồ máy chủ
const snapshot = r => ({
  url: r.url,
  playing: r.playing,
  now: Date.now(),
  time: r.playing ? r.time + (Date.now() - r.at) / 1000 : r.time
});
// Danh sách người trong phòng: số thứ tự và vị trí trong rạp
const roster = id => {
  const r = rooms.get(id);
  if (r) io.to(id).emit('peers', [...r.members].map(([sid, m]) => ({ id: sid, ...m })));
};
const count = id => io.sockets.adapter.rooms.get(id)?.size || 0;

io.on('connection', socket => {
  let id = null, host = false;

  socket.on('create', cb => {
    if (typeof cb !== 'function') return;
    const room = crypto.randomBytes(4).toString('hex');
    const key = crypto.randomBytes(16).toString('hex');
    rooms.set(room, { key, url: '', playing: false, time: 0, at: Date.now(), members: new Map(), list: [] });
    cb({ room, key });
  });

  socket.on('join', (data, cb) => {
    if (typeof cb !== 'function') return;
    let r = rooms.get(data?.room);
    // Máy chủ vừa khởi động lại: chủ phòng vào lại thì dựng lại đúng phòng cũ
    if (!r && /^[0-9a-f]{8}$/.test(data?.room) && /^[0-9a-f]{32}$/.test(data?.key)) {
      r = { key: data.key, url: '', playing: false, time: 0, at: Date.now(), members: new Map(), list: [] };
      rooms.set(data.room, r);
    }
    if (!r) return cb({ error: 'Phòng không tồn tại hoặc đã đóng.' });
    id = data.room;
    host = data.key === r.key;
    clearTimeout(r.timer);
    socket.join(id);
    const used = new Set([...r.members.values()].map(m => m.n));
    let n = 0;
    while (used.has(n)) n++;
    r.members.set(socket.id, { n, host, p: null, ...clean(data.profile) });
    cb({ host, state: snapshot(r) });
    if (host) sendList(id, r);
    io.to(id).emit('count', count(id));
    roster(id);
  });

  // Chỉ chủ phòng được thay đổi video; máy chủ tự kiểm tra quyền
  socket.on('update', s => {
    const r = rooms.get(id);
    if (!r || !host || typeof s?.url !== 'string') return;
    Object.assign(r, {
      url: s.url.slice(0, 2000),
      playing: !!s.playing,
      time: Number(s.time) || 0,
      at: Math.abs(Date.now() - s.at) < 3000 ? s.at : Date.now()
    });
    socket.to(id).emit('state', snapshot(r));
  });

  socket.on('clock', cb => typeof cb === 'function' && cb(Date.now()));
  socket.on('remove', url => {
    const r = rooms.get(id);
    if (!r || !host) return;
    drop(r.list.find(m => m.url === url)?.file);
    r.list = r.list.filter(m => m.url !== url);
    sendList(id, r);
  });

  socket.on('profile', p => {
    const m = rooms.get(id)?.members.get(socket.id);
    if (m) { Object.assign(m, clean(p)); roster(id); }
  });

  // Vị trí người trong rạp 3D
  socket.on('pos', p => {
    const m = rooms.get(id)?.members.get(socket.id);
    if (!m) return;
    const ok = p && [p.x, p.z, p.s].every(Number.isFinite);
    m.p = ok ? { x: p.x, z: p.z, s: p.s } : null;
    socket.to(id).emit('pos', { id: socket.id, p: m.p });
  });

  socket.on('disconnect', () => {
    const r = rooms.get(id);
    if (!r) return;
    r.members.delete(socket.id);
    roster(id);
    const n = count(id);
    io.to(id).emit('count', n);
    if (host) {
      Object.assign(r, { time: snapshot(r).time, playing: false, at: Date.now() });
      socket.to(id).emit('state', snapshot(r));
    }
    if (!n) r.timer = setTimeout(() => { r.list.forEach(m => drop(m.file)); rooms.delete(id); }, 30 * 60 * 1000);
  });
});

require('./cards-server')(io);

const port = process.env.PORT || 3000;
server.listen(port, () => console.log('Mở http://localhost:' + port));
