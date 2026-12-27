// Phòng Bài Màu: máy chủ giữ bộ bài, mỗi người chỉ nhận bài của mình
const tables = new Map(), C = ['r', 'y', 'g', 'b'];
const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const deck = () => mix([...C.flatMap(c => ['0', ...[...'123456789SRD', ...'123456789SRD']].map(v => ({ c, v }))),
  ...[0, 1, 2, 3].flatMap(() => [{ c: 'w', v: 'W' }, { c: 'w', v: 'F' }])]);

module.exports = io => io.on('connection', socket => {
  let room = null;
  const view = t => {
    for (const sid of io.sockets.adapter.rooms.get(t.id) || []) {
      const me = t.seats.findIndex(s => s?.sid === sid);
      io.to(sid).emit('cards', {
        seats: t.seats.map(s => s && { name: s.name, n: s.hand.length }),
        me, hand: me < 0 ? [] : t.seats[me].hand, playing: t.playing, turn: t.turn,
        top: t.pile.at(-1), color: t.color, msg: t.msg, drawn: t.drawn, wait: !!t.timer
      });
    }
  };
  const get = () => {
    room = [...socket.rooms].find(r => r !== socket.id);
    if (!room) return;
    if (!tables.has(room)) tables.set(room, { id: room, seats: Array(5).fill(null), playing: false, turn: 0, dir: 1, deck: [], pile: [], color: '', msg: '', drawn: false });
    return tables.get(room);
  };
  const next = (t, from) => { let i = from; do i = (i + t.dir + 5) % 5; while (!t.seats[i]?.in); return i; };
  const draw = (t, i, n) => {
    while (n--) {
      if (!t.deck.length) t.deck = mix(t.pile.splice(0, t.pile.length - 1));
      if (t.deck.length) t.seats[i].hand.push(t.deck.pop());
    }
  };
  const ready = t => {
    if (t.playing || t.timer || t.seats.filter(Boolean).length < 2) return;
    t.msg = 'Trận bắt đầu sau 3 giây...';
    t.timer = setTimeout(() => {
      t.timer = null;
      if (t.seats.filter(Boolean).length < 2) return;
      Object.assign(t, { playing: true, dir: 1, deck: deck(), pile: [], drawn: false, msg: 'Chia bài!' });
      t.seats.forEach((s, i) => { if (s) { s.in = true; s.hand = []; draw(t, i, 7); } });
      const k = t.deck.findIndex(x => /\d/.test(x.v));
      t.pile.push(...t.deck.splice(k, 1));
      t.color = t.pile[0].c;
      t.turn = t.seats.findIndex(Boolean);
      view(t);
    }, 3000);
  };
  const leave = () => {
    const t = tables.get(room);
    if (!t) return;
    const i = t.seats.findIndex(s => s?.sid === socket.id);
    if (i >= 0) {
      t.deck.unshift(...t.seats[i].hand);
      t.seats[i] = null;
      const left = t.seats.filter(s => s?.in);
      if (t.playing && left.length < 2) { t.playing = false; t.msg = (left[0]?.name || '') + ' thắng vì mọi người đã rời bàn.'; }
      else if (t.playing && t.turn === i) { t.turn = next(t, i); t.drawn = false; }
    }
    if (t.seats.every(s => !s)) { clearTimeout(t.timer); tables.delete(room); }
    view(t);
  };

  socket.on('cards:look', () => { const t = get(); if (t) view(t); });
  socket.on('cards:sit', (i, name) => {
    const t = get();
    if (!t || !Number.isInteger(i) || i < 0 || i > 4 || t.seats[i] || t.seats.some(s => s?.sid === socket.id)) return;
    t.seats[i] = { sid: socket.id, name: String(name || 'Ghế ' + (i + 1)).slice(0, 16), hand: [], in: false };
    ready(t);
    view(t);
  });
  socket.on('cards:leave', leave);
  socket.on('disconnect', leave);

  const mine = () => { const t = tables.get(room); return t?.playing && t.seats[t.turn]?.sid === socket.id ? t : null; };
  socket.on('cards:play', (k, color) => {
    const t = mine();
    const s = t?.seats[t.turn], card = s?.hand[k], top = t?.pile.at(-1);
    if (!card || t.drawn && k !== s.hand.length - 1) return;
    if (!(card.c === 'w' || card.c === t.color || card.v === top.v) || card.c === 'w' && !C.includes(color)) return;
    s.hand.splice(k, 1);
    t.pile.push(card);
    t.color = card.c === 'w' ? color : card.c;
    t.drawn = false;
    t.msg = s.name + ' vừa đánh.' + (s.hand.length === 1 ? ' Còn 1 lá!' : '');
    if (!s.hand.length) {
      t.playing = false;
      t.msg = '🏆 ' + s.name + ' thắng! Ván mới sau ít giây.';
      view(t);
      return setTimeout(() => { ready(t); view(t); }, 5000);
    }
    const two = t.seats.filter(x => x?.in).length === 2;
    if (card.v === 'R') t.dir *= -1;
    let n = next(t, t.turn);
    if (card.v === 'D' || card.v === 'F') { draw(t, n, card.v === 'D' ? 2 : 4); n = next(t, n); }
    else if (card.v === 'S' || card.v === 'R' && two) n = next(t, n);
    t.turn = n;
    view(t);
  });
  socket.on('cards:draw', () => {
    const t = mine();
    if (!t) return;
    if (!t.drawn) {
      draw(t, t.turn, 1);
      const c = t.seats[t.turn].hand.at(-1);
      if (c.c === 'w' || c.c === t.color || c.v === t.pile.at(-1).v) t.drawn = true;
      else t.turn = next(t, t.turn);
    } else { t.drawn = false; t.turn = next(t, t.turn); }
    view(t);
  });
});
