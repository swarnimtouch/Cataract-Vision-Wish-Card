import { WISHES, CHECK } from './wishes';
import { drawLogo } from './logo';

const W = 1080;
const H = 1350;
const C = {
  ink: '#1D2A2F',
  soft: '#5A686D',
  coral: '#F26B5B',
  teal: '#1E8C86',
  tealDeep: '#14615D',
  sun: '#F6C35C',
  ribbon: '#FFF3D6',
  ribbonTail: '#F2DDB0',
};
const DISPLAY = 'Fraunces, Georgia, serif';
const BODY = '"Plus Jakarta Sans", system-ui, sans-serif';

const loadImage = (src) =>
  new Promise((res, rej) => {
    const img = new Image();
    img.onload = () => res(img);
    img.onerror = rej;
    img.src = src;
  });

async function ensureFonts() {
  if (!document.fonts) return;
  try {
    await Promise.all([
      document.fonts.load(`italic 500 64px Fraunces`),
      document.fonts.load(`600 100px Fraunces`),
      document.fonts.load(`700 24px "Plus Jakarta Sans"`),
      document.fonts.load(`500 24px "Plus Jakarta Sans"`),
    ]);
  } catch {
    /* fall back to system fonts */
  }
}

function drawIcon(ctx, paths, x, y, size, color, lw = 1.7) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  paths.forEach((d) => ctx.stroke(new Path2D(d)));
  ctx.restore();
}

function flower(ctx, x, y, r, petal, center, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = petal;
  for (let i = 0; i < 5; i++) {
    ctx.rotate((Math.PI * 2) / 5);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.58, r * 0.4, r * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = center;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.28, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function sparkle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
}

function heart(ctx, x, y, s, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s / 24, s / 24);
  ctx.fillStyle = color;
  ctx.fill(
    new Path2D(
      'M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.8 1.3 5.3 3.2 1.5-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z'
    )
  );
  ctx.restore();
}

function archPath(ctx, x, y, w, h, br = 30) {
  const r = w / 2;
  ctx.beginPath();
  ctx.moveTo(x, y + r);
  ctx.arc(x + r, y + r, r, Math.PI, 0);
  ctx.lineTo(x + w, y + h - br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - br, y + h);
  ctx.lineTo(x + br, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - br);
  ctx.closePath();
}

function fitFont(ctx, text, style, max, maxWidth, family) {
  let size = max;
  for (; size > 12; size--) {
    ctx.font = `${style} ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
  }
  return size;
}

function drawCover(ctx, img, x, y, w, h) {
  const ir = img.width / img.height;
  const r = w / h;
  let sw, sh, sx, sy;
  if (ir > r) {
    sh = img.height;
    sw = sh * r;
    sx = (img.width - sw) / 2;
    sy = 0;
  } else {
    sw = img.width;
    sh = sw / r;
    sx = 0;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function setSpacing(ctx, px) {
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
}

function background(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#D6F0E6');
  g.addColorStop(0.55, '#F4F8EF');
  g.addColorStop(1, '#FFF3E4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // warm glow behind the sun
  const glow = ctx.createRadialGradient(990, 140, 10, 990, 140, 300);
  glow.addColorStop(0, 'rgba(246,195,92,.55)');
  glow.addColorStop(1, 'rgba(246,195,92,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // soft peach glow lower left
  const peach = ctx.createRadialGradient(80, 900, 10, 80, 900, 420);
  peach.addColorStop(0, 'rgba(242,107,91,.14)');
  peach.addColorStop(1, 'rgba(242,107,91,0)');
  ctx.fillStyle = peach;
  ctx.fillRect(0, 0, W, H);

  // sun
  ctx.save();
  ctx.strokeStyle = C.sun;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(990 + Math.cos(a) * 80, 140 + Math.sin(a) * 80);
    ctx.lineTo(990 + Math.cos(a) * 102, 140 + Math.sin(a) * 102);
    ctx.stroke();
  }
  ctx.fillStyle = C.sun;
  ctx.beginPath();
  ctx.arc(990, 140, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // confetti dots
  const dots = [
    [520, 92, 6, C.coral],
    [470, 560, 5, C.teal],
    [60, 640, 7, C.sun],
    [1030, 820, 6, C.coral],
    [1040, 610, 5, C.sun],
  ];
  dots.forEach(([x, y, r, c]) => {
    ctx.globalAlpha = 0.7;
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // hills
  ctx.fillStyle = 'rgba(150,210,190,.45)';
  ctx.beginPath();
  ctx.moveTo(0, 1180);
  ctx.bezierCurveTo(260, 1110, 520, 1235, 780, 1170);
  ctx.bezierCurveTo(900, 1140, 1000, 1150, W, 1165);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();

  ctx.fillStyle = 'rgba(190,230,214,.9)';
  ctx.beginPath();
  ctx.moveTo(0, 1235);
  ctx.bezierCurveTo(300, 1195, 620, 1290, W, 1215);
  ctx.lineTo(W, H);
  ctx.lineTo(0, H);
  ctx.fill();
}

function header(ctx) {
  ctx.font = `700 19px ${BODY}`;
  setSpacing(ctx, 3.5);
  const label = 'MY VISION WISH CARD';
  const tw = ctx.measureText(label).width;
  const x = 70;
  const y = 58;
  const w = tw + 92;
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, 50, 25);
  ctx.fill();
  ctx.fillStyle = C.teal;
  ctx.beginPath();
  ctx.arc(x + 26, y + 25, 17, 0, Math.PI * 2);
  ctx.fill();
  drawLogo(ctx, x + 12, y + 11, 28);
  ctx.fillStyle = C.ink;
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 56, y + 26);
  setSpacing(ctx, 0);
  ctx.textBaseline = 'alphabetic';
}

function title(ctx, name) {
  ctx.fillStyle = C.coral;
  ctx.font = `italic 500 68px ${DISPLAY}`;
  ctx.fillText('Your', 70, 238);

  ctx.fillStyle = C.ink;
  ctx.font = `600 104px ${DISPLAY}`;
  ctx.fillText('Vision', 66, 338);
  ctx.fillText('Wishlist', 66, 438);
  const wl = Math.min(ctx.measureText('Wishlist').width, 450);

  // hand-drawn squiggle
  ctx.strokeStyle = C.teal;
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const y = 470;
  ctx.moveTo(72, y);
  for (let x = 72; x <= 72 + wl; x += 6) ctx.lineTo(x, y + Math.sin((x - 72) / 14) * 5);
  ctx.stroke();

  if (name) {
    ctx.fillStyle = C.soft;
    ctx.font = `700 18px ${BODY}`;
    setSpacing(ctx, 3);
    ctx.fillText('THE WISH CARD OF', 72, 540);
    setSpacing(ctx, 0);
    ctx.fillStyle = C.ink;
    fitFont(ctx, name, 'italic 500', 50, 450, DISPLAY);
    ctx.fillText(name, 70, 594);
  } else {
    ctx.fillStyle = C.soft;
    ctx.font = `italic 400 34px ${DISPLAY}`;
    ctx.fillText('Every wish, a little', 72, 548);
    ctx.fillText('clearer each day.', 72, 590);
  }
}

function photoArch(ctx, img) {
  const x = 590;
  const y = 130;
  const w = 410;
  const h = 530;

  // offset outline
  ctx.strokeStyle = C.coral;
  ctx.lineWidth = 4;
  archPath(ctx, x + 6, y + 22, w + 30, h + 12, 34);
  ctx.stroke();

  // white mount with shadow
  ctx.save();
  ctx.shadowColor = 'rgba(29,42,47,.22)';
  ctx.shadowBlur = 40;
  ctx.shadowOffsetY = 18;
  ctx.fillStyle = '#FFFDF9';
  archPath(ctx, x - 14, y - 14, w + 28, h + 28, 38);
  ctx.fill();
  ctx.restore();

  ctx.save();
  archPath(ctx, x, y, w, h, 26);
  ctx.clip();
  drawCover(ctx, img, x, y, w, h);
  // gentle warm light from the top-right ("after" glow)
  const lg = ctx.createLinearGradient(x + w, y, x, y + h);
  lg.addColorStop(0, 'rgba(255,214,140,.22)');
  lg.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = lg;
  ctx.fillRect(x, y, w, h);
  ctx.restore();

  flower(ctx, x - 6, y + h - 120, 38, '#F59A8C', C.sun, 0.3);
  flower(ctx, x + 36, y + h - 64, 22, '#F9C1B6', C.sun, 1.1);
  flower(ctx, x + w + 18, y + 250, 26, '#F59A8C', C.sun, 0.7);
  sparkle(ctx, 548, 175, 20, C.sun);
  sparkle(ctx, 1044, 470, 13, C.teal);
  sparkle(ctx, 565, 238, 9, C.coral);
}

function ribbon(ctx) {
  const text = 'Looking forward to clearer everyday moments';
  ctx.save();
  ctx.translate(540, 712);
  ctx.rotate(-0.022);

  // tails
  ctx.fillStyle = C.ribbonTail;
  const tail = (dir) => {
    ctx.beginPath();
    ctx.moveTo(dir * 440, -30);
    ctx.lineTo(dir * 515, -30);
    ctx.lineTo(dir * 490, 4);
    ctx.lineTo(dir * 515, 38);
    ctx.lineTo(dir * 440, 38);
    ctx.closePath();
    ctx.fill();
  };
  tail(-1);
  tail(1);

  ctx.shadowColor = 'rgba(29,42,47,.16)';
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = C.ribbon;
  ctx.beginPath();
  ctx.roundRect(-468, -46, 936, 92, 10);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // stitched edge
  ctx.strokeStyle = 'rgba(217,130,43,.35)';
  ctx.setLineDash([8, 8]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-456, -36, 912, 72, 6);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = C.ink;
  const size = fitFont(ctx, text, 'italic 500', 40, 800, DISPLAY);
  const tw = ctx.measureText(text).width;
  const hs = size * 0.95;
  const total = tw + 14 + hs;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, -total / 2, 2);
  heart(ctx, -total / 2 + tw + 14, -hs / 2 + 2, hs, C.coral);
  ctx.restore();
  ctx.textBaseline = 'alphabetic';
}

function wishTiles(ctx, chosen) {
  const top = 800;
  // section label with rule
  ctx.font = `700 19px ${BODY}`;
  setSpacing(ctx, 4);
  ctx.fillStyle = C.teal;
  const label = "I'M LOOKING FORWARD TO";
  ctx.fillText(label, 70, top);
  const lw = ctx.measureText(label).width;
  setSpacing(ctx, 0);
  ctx.strokeStyle = 'rgba(30,140,134,.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(70 + lw + 18, top - 7);
  ctx.lineTo(1010, top - 7);
  ctx.stroke();

  const n = chosen.length;
  const rows = n <= 4 ? [chosen] : [chosen.slice(0, Math.ceil(n / 2)), chosen.slice(Math.ceil(n / 2))];
  const gap = 20;
  const areaTop = top + 32;
  const areaH = 1165 - areaTop;
  const maxK = Math.max(...rows.map((r) => r.length));
  const tw = Math.min(n <= 2 ? 330 : 228, (940 - (maxK - 1) * gap) / maxK);
  const big = rows.length === 1;
  const th = big ? Math.min(300, areaH) : (areaH - gap) / 2;
  const startY = areaTop + (areaH - (th * rows.length + gap * (rows.length - 1))) / 2;
  // one text size for every tile, so the labels look even
  const maxFont = big ? 26 : 20;
  const size = Math.min(
    ...chosen.flatMap((wish) => wish.card.map((line) => fitFont(ctx, line, '700', maxFont, tw - 14, BODY)))
  );

  rows.forEach((row, ri) => {
    const rowW = row.length * tw + (row.length - 1) * gap;
    const x0 = (W - rowW) / 2;
    const y = startY + ri * (th + gap);
    row.forEach((wish, i) => {
      const x = x0 + i * (tw + gap);
      ctx.save();
      ctx.shadowColor = 'rgba(29,42,47,.10)';
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 8;
      ctx.fillStyle = 'rgba(255,253,249,.95)';
      ctx.beginPath();
      ctx.roundRect(x, y, tw, th, 26);
      ctx.fill();
      ctx.restore();

      // colour band at the top of the tile
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, y, tw, th, 26);
      ctx.clip();
      ctx.fillStyle = wish.color;
      ctx.fillRect(x, y, tw, 7);
      ctx.restore();

      const cr = big ? 54 : 33;
      const cy = y + (big ? 34 : 18) + cr;
      ctx.fillStyle = wish.tint;
      ctx.beginPath();
      ctx.arc(x + tw / 2, cy, cr, 0, Math.PI * 2);
      ctx.fill();
      const is = big ? 58 : 38;
      drawIcon(ctx, wish.icon, x + tw / 2 - is / 2, cy - is / 2, is, wish.color, 1.8);

      // little check badge
      const bx = x + tw / 2 + cr * 0.72;
      const by = cy + cr * 0.72;
      const br = big ? 15 : 11;
      ctx.fillStyle = wish.color;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.stroke();
      drawIcon(ctx, CHECK, bx - br * 0.65, by - br * 0.65, br * 1.3, '#fff', 3.4);

      ctx.fillStyle = C.ink;
      ctx.textAlign = 'center';
      ctx.font = `700 ${size}px ${BODY}`;
      const ly = cy + cr + (big ? 50 : 30);
      wish.card.forEach((line, li) => ctx.fillText(line, x + tw / 2, ly + li * size * 1.28));
      ctx.textAlign = 'left';
    });
  });
}

function footer(ctx) {
  const y = 1272;
  ctx.fillStyle = C.teal;
  ctx.beginPath();
  ctx.arc(102, y, 32, 0, Math.PI * 2);
  ctx.fill();
  drawLogo(ctx, 102 - 23, y - 23, 46);

  ctx.fillStyle = C.ink;
  ctx.font = `700 27px ${BODY}`;
  ctx.fillText('Cataract Surgery', 152, y - 4);
  ctx.fillStyle = C.tealDeep;
  ctx.font = `500 20px ${BODY}`;
  ctx.fillText('A step toward clearer vision', 152, y + 26);
}

export async function renderPoster({ wishes, photo, name }) {
  await ensureFonts();
  const img = await loadImage(photo);
  const chosen = WISHES.filter((w) => wishes.includes(w.id));
  const cleanName = (name || '').trim();

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  background(ctx);
  header(ctx);
  title(ctx, cleanName);
  photoArch(ctx, img);
  ribbon(ctx);
  wishTiles(ctx, chosen);
  footer(ctx);

  // inset keyline
  ctx.strokeStyle = 'rgba(255,255,255,.8)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(22, 22, W - 44, H - 44, 30);
  ctx.stroke();

  return canvas;
}
