// Project mark: an eye whose iris is an intraocular lens (IOL), the clear
// artificial lens implanted during cataract surgery: a round optic with two
// curved "haptic" arms, plus a glint for restored clarity. 24x24 grid.
export const LOGO = {
  eye: 'M2.5 12C5 7.4 8.2 5.5 12 5.5s7 1.9 9.5 6.5c-2.5 4.6-5.7 6.5-9.5 6.5S5 16.6 2.5 12z',
  optic: { cx: 12, cy: 12, r: 2.9 },
  haptics: ['M13.45 9.5C14.6 7.7 16.7 9.6 16.4 13.1', 'M10.55 14.5C9.4 16.3 7.3 14.4 7.6 10.9'],
  glint: { cx: 13, cy: 11, r: 0.8 },
};

export const LOGO_COLORS = { line: '#FFFFFF', lens: '#F6C35C', glint: '#FFFFFF' };

// Draws the mark on a canvas, top-left at (x, y), `size` px square.
export function drawLogo(ctx, x, y, size, colors = LOGO_COLORS) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 24, size / 24);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.strokeStyle = colors.line;
  ctx.lineWidth = 1.7;
  ctx.stroke(new Path2D(LOGO.eye));

  ctx.strokeStyle = colors.lens;
  ctx.lineWidth = 1.25;
  LOGO.haptics.forEach((d) => ctx.stroke(new Path2D(d)));

  ctx.fillStyle = colors.lens;
  ctx.beginPath();
  ctx.arc(LOGO.optic.cx, LOGO.optic.cy, LOGO.optic.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = colors.glint;
  ctx.beginPath();
  ctx.arc(LOGO.glint.cx, LOGO.glint.cy, LOGO.glint.r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
