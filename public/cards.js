(() => {
const CSS = `#cards{position:fixed;inset:0;z-index:40;overflow:auto;padding:12px;text-align:center;background:radial-gradient(#3a1f4f,#0b0814);color:#fff}
#felt{position:relative;height:340px;max-width:420px;margin:8px auto}
#felt .tb{position:absolute;inset:60px 55px;border-radius:50%;background:radial-gradient(#1f8a5b,#0d4b32);border:8px solid #6b4226;display:flex;align-items:center;justify-content:center;gap:10px}
#felt .ch{position:absolute;width:92px;min-height:56px;transform:translate(-50%,-50%);border-radius:16px;font-size:12px;padding:6px}
#felt .turn{outline:3px solid #ffd54a}
.pc{width:54px;height:80px;border-radius:10px;border:3px solid #fff;font:700 22px system-ui;color:#fff;padding:0;flex:none}
#hand{display:flex;gap:6px;overflow-x:auto;padding:8px 0}`;
const COL = { r: '#d6323b', y: '#d99a00', g: '#22944a', b: '#2367c9', w: '#222' };
const TXT = { S: '⊘', R: '⇄', D: '+2', W: '★', F: '+4' };
document.head.insertAdjacentHTML('beforeend', `<style>${CSS}</style>`);
const box = document.createElement('div');
box.id = 'cards'; box.hidden = true;
document.body.append(box);
const el = (tag, cls, text, click) => {
  const e = document.createElement(tag);
  e.className = cls || ''; e.textContent = text || ''; e.onclick = click || null;
  return e;
};
const card = (c, click) => {
  const b = el('button', 'pc', TXT[c.v] || c.v, click);
  b.style.background = COL[c.c];
  return b;
};
let st = null, pick = null;

function render() {
  const felt = el('div'), table = el('div', 'tb'), hand = el('div'), bar = el('div');
  felt.id = 'felt'; hand.id = 'hand';
  const my = st.playing && st.turn === st.me;
  if (st.playing) {
    const top = card({ ...st.top, c: st.top.c === 'w' ? st.color : st.top.c });
    table.append(top, el('button', 'pc', my && st.drawn ? 'Bỏ lượt' : 'Rút', () => socket.emit('cards:draw')));
    table.lastChild.style.cssText = 'background:#333;font-size:13px';
  } else table.textContent = st.wait ? 'Sắp vào trận...' : 'Cần từ 2 người';
  felt.append(table);
  st.seats.forEach((s, i) => {
    const a = (90 + i * 72) * Math.PI / 180;
    const chair = el('button', 'ch' + (st.playing && st.turn === i ? ' turn' : ''),
      s ? `${i === st.me ? '🙂 ' : '👤 '}${s.name}${st.playing ? ' · ' + s.n + ' lá' : ''}` : '🪑 Ngồi',
      () => !s && socket.emit('cards:sit', i, $('#cards').dataset.name));
    chair.style.left = 50 + 38 * Math.cos(a) + '%';
    chair.style.top = 50 + 40 * Math.sin(a) + '%';
    felt.append(chair);
  });
  st.hand.forEach((c, k) => hand.append(card(c, () => {
    if (!my) return;
    if (c.c === 'w') { pick = k; render(); } else socket.emit('cards:play', k);
  })));
  if (pick !== null && my) ['r', 'y', 'g', 'b'].forEach((c, i) => {
    const b = el('button', '', ['Đỏ', 'Vàng', 'Lục', 'Lam'][i], () => { socket.emit('cards:play', pick, c); pick = null; });
    b.style.background = COL[c];
    bar.append(b);
  });
  if (st.me >= 0) bar.append(el('button', '', 'Đứng dậy', () => socket.emit('cards:leave')));
  bar.append(el('button', '', 'Về rạp', () => { socket.emit('cards:leave'); box.hidden = true; }));
  box.replaceChildren(el('h2', '', 'Phòng Bài Màu'), el('p', '', my ? 'Đến lượt bạn!' : st.msg), felt, hand, bar);
}
socket.on('cards', s => { st = s; if (!s.playing || s.turn !== s.me) pick = null; if (!box.hidden) render(); });
socket.on('connect', () => setTimeout(() => !box.hidden && socket.emit('cards:look'), 1000));
const open = el('button', '', '🃏 Phòng Bài Màu', () => {
  box.dataset.name = prompt('Tên của bạn?') || '';
  box.hidden = false;
  socket.emit('cards:look');
});
$('#copy').after(open);
})();
