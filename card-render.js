/* رندر کارت ویزیت روی canvas — مشترک بین PNG و GIF */

const RED = "#cf1f28";
const RED_DARK = "#8f1016";
const RED_LIGHT = "#ee4044";
const GOLD = "#c8a24c";
const GOLD_DEEP = "#a5801f";
const GOLD_LIGHT = "#e8d3a0";
const INK = "#14171d";

const FONT = '"Vazirmatn", "SF Pro Text", Tahoma, sans-serif';

const PHONE_PATH = new Path2D(
  "M6.6 3.4h2.6L10.7 7 8.9 8.5a11.6 11.6 0 0 0 6.6 6.6l1.5-1.8 3.6 1.5v2.6a2 2 0 0 1-2.1 2A15.9 15.9 0 0 1 4.6 5.5a2 2 0 0 1 2-2.1Z"
);

const FLAME_PATH = new Path2D(
  "M4.4 3.6c.7 1.3 1.7 1.9 1.7 3a2 2 0 0 1-4 0c0-1.1.7-1.9 1.5-2.8.3-.4.6-.5.8-.2Z"
);

const SERVICES = [
  "اخذ و تمدید تأییدیه آتش‌نشانی",
  "مشاوره و طراحی سیستم اعلام و اطفاء حریق",
  "تأمین و فروش تجهیزات آتش‌نشانی",
  "شارژ و سرویس تجهیزات آتش‌نشانی",
  "مشاوره معماری و طراحی فضاهای ایمن",
  "بازدید، بررسی و رفع نواقص ایمنی",
];

export function cardSize(k) {
  return { W: Math.round(85 * k), H: Math.round(55 * k) };
}

function svgUrl(svg) {
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function emblemSvg(u, size) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u(size)}" height="${u(size)}" viewBox="0 0 100 100">
    <defs>
      <linearGradient id="s" x1="0" y1="0" x2="0.7" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#eff1f4"/></linearGradient>
      <linearGradient id="g" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stop-color="#f0e0b8"/><stop offset="0.45" stop-color="#c8a24c"/><stop offset="1" stop-color="#8e6d18"/></linearGradient>
      <linearGradient id="f" x1="0" y1="1" x2="0.4" y2="0"><stop offset="0" stop-color="#8f1016"/><stop offset="0.6" stop-color="#cf1f28"/><stop offset="1" stop-color="#ee4044"/></linearGradient>
    </defs>
    <path d="M50 5 11 21v27c0 25 16 43 39 50 23-7 39-25 39-50V21Z" fill="url(#s)" stroke="url(#g)" stroke-width="5" stroke-linejoin="round"/>
    <path d="M50 12.5 17.5 26v22c0 21 13.5 36.5 32.5 43 19-6.5 32.5-22 32.5-43V26Z" fill="none" stroke="#c8a24c" stroke-opacity="0.45" stroke-width="1.6"/>
    <path d="M50 27c6.5 12.5 16 17 16 28 0 10.5-7.5 18.5-17.5 18.5S31 65.5 31 56c0-9.5 5.5-15.5 11.5-21.5 3.5-3.5 6-5.5 7.5-7.5Z" fill="url(#f)"/>
    <path d="M49 51c-3.5 4.5-5.5 7.5-5.5 11a5.8 5.8 0 0 0 11.6 0c0-3.5-2.5-6.5-5.5-9.5Z" fill="#fff" opacity="0.92"/>
  </svg>`;
}

function artSvg(u) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${u(31)}" height="${u(55)}" viewBox="0 0 124 220">
    <defs>
      <linearGradient id="skyGrad" x1="0.1" y1="0" x2="0.9" y2="1"><stop offset="0" stop-color="#33404e"/><stop offset="0.5" stop-color="#161d26"/><stop offset="1" stop-color="#080b0f"/></linearGradient>
      <radialGradient id="glowGrad" cx="0.5" cy="0.55" r="0.5"><stop offset="0" stop-color="#e0413c" stop-opacity="0.55"/><stop offset="0.6" stop-color="#8f1016" stop-opacity="0.18"/><stop offset="1" stop-color="#8f1016" stop-opacity="0"/></radialGradient>
      <linearGradient id="bottleGrad" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7c0b11"/><stop offset="0.22" stop-color="#c01f26"/><stop offset="0.42" stop-color="#ee3a3f"/><stop offset="0.6" stop-color="#c01f26"/><stop offset="1" stop-color="#6d090f"/></linearGradient>
      <linearGradient id="shineGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
      <linearGradient id="hoseGrad" x1="0" y1="0" x2="1" y2="0.4"><stop offset="0" stop-color="#cdd4dc"/><stop offset="0.4" stop-color="#fbfcfd"/><stop offset="1" stop-color="#aab3bd"/></linearGradient>
      <linearGradient id="floorGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1e2630" stop-opacity="0.95"/><stop offset="1" stop-color="#070a0e"/></linearGradient>
    </defs>

    <rect width="124" height="220" fill="url(#skyGrad)"/>
    <ellipse cx="64" cy="126" rx="66" ry="96" fill="url(#glowGrad)"/>

    <g transform="skewY(-6)" fill="#a9c3da" opacity="0.17">
      <rect x="6" y="14" width="22" height="13" rx="1.4"/><rect x="32" y="14" width="22" height="13" rx="1.4"/>
      <rect x="58" y="14" width="22" height="13" rx="1.4"/><rect x="84" y="14" width="32" height="13" rx="1.4"/>
      <rect x="6" y="31" width="22" height="13" rx="1.4"/><rect x="32" y="31" width="22" height="13" rx="1.4"/>
      <rect x="58" y="31" width="22" height="13" rx="1.4"/><rect x="84" y="31" width="32" height="13" rx="1.4"/>
      <rect x="58" y="48" width="22" height="13" rx="1.4"/><rect x="84" y="48" width="32" height="13" rx="1.4"/>
      <rect x="84" y="65" width="32" height="13" rx="1.4"/>
    </g>
    <g transform="skewY(-6)" fill="#dceaf7" opacity="0.34">
      <rect x="9" y="16.5" width="7" height="8" rx="1"/><rect x="61" y="16.5" width="7" height="8" rx="1"/>
      <rect x="87" y="33.5" width="9" height="8" rx="1"/><rect x="61" y="50.5" width="7" height="8" rx="1"/>
    </g>

    <rect x="0" y="184" width="124" height="36" fill="url(#floorGrad)"/>
    <path d="M0 198 124 170v50H0Z" fill="#c01f26" opacity="0.18"/>
    <path d="M0 197.4 124 169.4" stroke="#e8d3a0" stroke-opacity="0.5" stroke-width="1.3"/>
    <path d="M0 201 124 173" stroke="#e8d3a0" stroke-opacity="0.2" stroke-width="1"/>
    <rect x="0" y="184" width="124" height="0.7" fill="#e8d3a0" opacity="0.18"/>

    <g opacity="0.95">
      <circle cx="88" cy="146" r="27" fill="none" stroke="url(#hoseGrad)" stroke-width="10.5"/>
      <circle cx="88" cy="146" r="13.5" fill="none" stroke="url(#hoseGrad)" stroke-width="9"/>
      <circle cx="88" cy="146" r="33" fill="none" stroke="#000" stroke-opacity="0.28" stroke-width="1.2"/>
      <circle cx="88" cy="146" r="34.6" fill="none" stroke="#e8d3a0" stroke-opacity="0.32" stroke-width="1"/>
    </g>

    <g>
      <ellipse cx="55" cy="172" rx="21" ry="5.5" fill="#000" opacity="0.35"/>
      <path d="M40 96c0-8.5 6.5-13.5 15-13.5s15 5 15 13.5v57c0 9.5-6.5 14.5-15 14.5s-15-5-15-14.5Z" fill="url(#bottleGrad)"/>
      <path d="M44.5 99c3.5-3.5 7-4.5 10.5-4.5v62c0 1.4-1 2.4-2.4 2.4s-2.4-1-2.4-2.4V99Z" fill="url(#shineGrad)" opacity="0.5"/>
      <path d="M69.4 103v42" stroke="#e8d3a0" stroke-opacity="0.3" stroke-width="1.4" stroke-linecap="round"/>
      <rect x="47" y="64" width="16" height="22" rx="3.2" fill="#a8161c"/>
      <rect x="41" y="55" width="28" height="9.5" rx="4.2" fill="#1b1f26"/>
      <path d="M44.5 59.5h21" stroke="#39414c" stroke-width="2.6" stroke-linecap="round"/>
      <circle cx="55" cy="81" r="7.8" fill="#eef1f4"/>
      <circle cx="55" cy="81" r="4.9" fill="#cfdae2"/>
      <path d="M55 81l2.8-2.8" stroke="#c01f26" stroke-width="1.5" stroke-linecap="round"/>
      <rect x="43.5" y="111" width="23" height="33" rx="3" fill="#f7f8fa" opacity="0.95"/>
      <path d="M55 117c3.2 5.4 6.4 7.6 6.4 11.6 0 4-2.9 7-6.4 7s-6.4-3-6.4-7c0-4 3.2-6.2 6.4-11.6Z" fill="#cf1f28"/>
      <path d="M70 91c14 5 17 31 9 46" fill="none" stroke="#14181e" stroke-width="5" stroke-linecap="round"/>
      <rect x="74" y="133" width="10" height="7" rx="2" fill="#2a3038" stroke="#c8a24c" stroke-opacity="0.7" stroke-width="0.9"/>
      <path d="M74 135h10M74 138.5h10" stroke="#5c6673" stroke-width="1"/>
    </g>

    <g>
      <ellipse cx="31" cy="168" rx="18" ry="7" fill="#0b0e12" opacity="0.5"/>
      <ellipse cx="31" cy="165" rx="18" ry="7" fill="#dfe5ec"/>
      <ellipse cx="31" cy="161.6" rx="18" ry="7" fill="#f9fafb"/>
      <ellipse cx="31" cy="161.6" rx="15.5" ry="5.8" fill="none" stroke="#c8a24c" stroke-opacity="0.4" stroke-width="0.9"/>
      <ellipse cx="31" cy="161.6" rx="5.2" ry="2" fill="#c8d0d9"/>
      <path d="M22 160.6h-2.4M24.5 157.2h-1.8M39.5 157.2h1.8M42 160.6h2.4" stroke="#c8d0d9" stroke-width="1.5" stroke-linecap="round"/>
    </g>
  </svg>`;
}

export async function preload(k) {
  const u = (v) => v * k;
  const [art, emblem] = await Promise.all([
    loadImage(svgUrl(artSvg(u))),
    loadImage(svgUrl(emblemSvg(u, 8.4))),
  ]);
  return { art, emblem };
}

export function drawCard(canvas, k, t, imgs) {
  const u = (v) => v * k;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  const W = canvas.width;
  const H = canvas.height;

  const frameT = ((t % 1) + 1) % 1;
  const pulse = 0.5 + 0.5 * Math.sin(frameT * Math.PI * 2);

  function roundRectPath(x, y, w, h, r) {
    const X = u(x), Y = u(y), Wd = u(w), Hd = u(h), R = u(r);
    ctx.beginPath();
    ctx.moveTo(X + R, Y);
    ctx.lineTo(X + Wd - R, Y);
    ctx.quadraticCurveTo(X + Wd, Y, X + Wd, Y + R);
    ctx.lineTo(X + Wd, Y + Hd - R);
    ctx.quadraticCurveTo(X + Wd, Y + Hd, X + Wd - R, Y + Hd);
    ctx.lineTo(X + R, Y + Hd);
    ctx.quadraticCurveTo(X, Y + Hd, X, Y + Hd - R);
    ctx.lineTo(X, Y + R);
    ctx.quadraticCurveTo(X, Y, X + R, Y);
    ctx.closePath();
  }

  function linear(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(u(x0), u(y0), u(x1), u(y1));
    stops.forEach((s) => g.addColorStop(s[0], s[1]));
    return g;
  }

  function radial(x, y, r, stops) {
    const g = ctx.createRadialGradient(u(x), u(y), 0, u(x), u(y), u(r));
    stops.forEach((s) => g.addColorStop(s[0], s[1]));
    return g;
  }

  function setFont(size, weight) {
    ctx.font = weight + " " + u(size) + "px " + FONT;
  }

  function textWidth(str, size, weight, spacing) {
    setFont(size, weight);
    try { ctx.letterSpacing = (spacing || 0) * u(size) + "px"; } catch (e) {}
    const w = ctx.measureText(str).width;
    try { ctx.letterSpacing = "0px"; } catch (e) {}
    return w;
  }

  function drawText(str, x, y, opt) {
    const o = opt || {};
    ctx.save();
    ctx.direction = o.dir || "rtl";
    ctx.textAlign = o.align || "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = o.color || INK;
    setFont(o.size || 2, o.weight || 500);
    try { ctx.letterSpacing = (o.spacing || 0) * u(o.size || 2) + "px"; } catch (e) {}
    ctx.fillText(str, u(x), u(y));
    try { ctx.letterSpacing = "0px"; } catch (e) {}
    ctx.restore();
  }

  function drawPhoneIcon(x, y, size, color) {
    ctx.save();
    ctx.translate(u(x), u(y));
    ctx.scale(u(size) / 24, u(size) / 24);
    ctx.fillStyle = color;
    ctx.fill(PHONE_PATH);
    ctx.restore();
  }

  /* زمینه */
  ctx.fillStyle = linear(0, 0, 0, 55, [
    [0, "#ffffff"],
    [0.62, "#fcfcfd"],
    [1, "#f6f7f9"],
  ]);
  ctx.fillRect(0, 0, W, H);

  /* بافت خط‌چین */
  ctx.save();
  ctx.strokeStyle = "rgba(20,23,29,0.032)";
  ctx.lineWidth = u(0.26);
  for (let i = -80; i < 140; i += 1.32) {
    ctx.beginPath();
    ctx.moveTo(u(i), 0);
    ctx.lineTo(u(i + 55), H);
    ctx.stroke();
  }
  ctx.restore();

  /* زمینه سفید: نشان‌های ریز و کمان‌ها */
  ctx.save();
  ctx.beginPath();
  ctx.rect(u(31), 0, u(54), u(45.5));
  ctx.clip();

  ctx.fillStyle = "rgba(200,162,76,0.055)";
  const step = 7;
  for (let row = 0; row < 7; row += 1) {
    for (let col = 0; col < 9; col += 1) {
      const x = 31 + col * step + (row % 2 ? step / 2 : 0);
      const y = 1.6 + row * step;
      ctx.save();
      ctx.translate(u(x), u(y));
      ctx.scale(u(1.05) / 8, u(1.05) / 8);
      ctx.rotate(-0.24);
      ctx.fill(FLAME_PATH);
      ctx.restore();
    }
  }

  ctx.strokeStyle = "rgba(200,162,76,0.16)";
  ctx.lineWidth = u(0.25);
  [30, 21, 12].forEach((r) => {
    ctx.beginPath();
    ctx.arc(u(85), u(45.5), u(r), 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.strokeStyle = "rgba(207,31,40,0.12)";
  [30, 21, 12].forEach((r) => {
    ctx.beginPath();
    ctx.arc(u(85), u(45.5), u(r - 0.35), 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  /* گوشه رنگی بالا راست */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(u(85), 0);
  ctx.lineTo(u(73.56), 0);
  ctx.lineTo(u(85), u(11.44));
  ctx.closePath();
  ctx.fillStyle = linear(85, 0, 73.5, 13, [
    [0, "rgba(207,31,40,0.14)"],
    [1, "rgba(207,31,40,0)"],
  ]);
  ctx.fill();
  ctx.restore();

  /* پنل تصویر */
  ctx.drawImage(imgs.art, u(0), 0, u(31), u(55));

  /* هاله قرمز نفس‌کشنده و درخشش متحرک روی پنل */
  ctx.save();
  ctx.beginPath();
  ctx.rect(u(0), 0, u(31), u(55));
  ctx.clip();

  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = radial(6, 26, 27, [
    [0, "rgba(224,65,60," + (0.08 + 0.16 * pulse).toFixed(3) + ")"],
    [1, "rgba(224,65,60,0)"],
  ]);
  ctx.fillRect(u(0), 0, u(31), u(55));
  ctx.globalCompositeOperation = "source-over";

  const sweep = -10 + frameT * 48;
  ctx.fillStyle = linear(sweep - 6, 0, sweep + 6, 0, [
    [0, "rgba(255,255,255,0)"],
    [0.5, "rgba(255,255,255,0.1)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  ctx.fillRect(u(0), 0, u(31), u(55));
  ctx.restore();

  /* سایه لبه پنل */
  ctx.fillStyle = linear(28, 0, 32, 0, [
    [0, "rgba(11,13,17,0.35)"],
    [1, "rgba(11,13,17,0)"],
  ]);
  ctx.fillRect(u(28), 0, u(4), u(55));

  /* نشان محو پشت متن */
  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.drawImage(imgs.emblem, u(55.6), u(18), u(26), u(26));
  ctx.restore();

  /* خط لبه تصویر */
  ctx.fillStyle = linear(0, 0, 0, 45.5, [
    [0, GOLD_LIGHT],
    [0.16, GOLD],
    [0.34, RED],
    [1, "rgba(207,31,40,0)"],
  ]);
  ctx.fillRect(u(31), 0, u(0.55), u(45.5));

  /* قاب طلایی */
  ctx.save();
  roundRectPath(1.5, 1.5, 82, 52, 1.2);
  ctx.strokeStyle = "rgba(200,162,76,0.3)";
  ctx.lineWidth = u(0.12);
  ctx.stroke();
  ctx.restore();

  /* نام و سمت */
  drawText("حمید ایمانی", 81.6, 5.77, { size: 4.85, weight: 800, color: INK });
  drawText("کارشناس و مشاور تخصصی", 81.6, 10.3, { size: 1.95, weight: 600, color: RED });
  drawText("FIRE SAFETY & APPROVAL CONSULTANT", 81.6, 12.7, {
    size: 1.05,
    weight: 600,
    color: GOLD_DEEP,
    spacing: 0.26,
  });

  /* نشان */
  ctx.drawImage(imgs.emblem, u(34.2), u(3.3), u(8.4), u(8.4));

  /* حلقه تپش دور نشان */
  ctx.save();
  ctx.strokeStyle = "rgba(200,162,76," + (0.06 + 0.22 * (1 - pulse)).toFixed(3) + ")";
  ctx.lineWidth = u(0.3);
  ctx.beginPath();
  ctx.arc(u(38.4), u(7.5), u(5.1 + 1.1 * (1 - pulse)), 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  /* خط طلایی زیر نام */
  ctx.fillStyle = "rgba(200,162,76,0.45)";
  ctx.fillRect(u(34.2), u(14.23), u(47.4), u(0.14));

  /* روبان */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(u(34.2), u(16.33));
  ctx.lineTo(u(81.6), u(16.33));
  ctx.lineTo(u(81.6), u(21.03));
  ctx.lineTo(u(36.8), u(21.03));
  ctx.closePath();
  ctx.fillStyle = linear(34.2, 0, 81.6, 0, [
    [0, RED_DARK],
    [0.52, RED],
    [1, RED_LIGHT],
  ]);
  ctx.fill();
  ctx.fillStyle = GOLD;
  ctx.fillRect(u(36.9), u(20.63), u(44.7), u(0.4));
  ctx.restore();

  drawText("تأییدیه آتش‌نشانی و خدمات جامع ایمنی", 78.2, 18.68, {
    size: 1.9,
    weight: 700,
    color: "#ffffff",
  });

  /* خدمات */
  const rowH = 3.287;
  const gap = (20.2 - rowH * 6) / 5;
  const startY = 23.1;

  SERVICES.forEach((item, i) => {
    const top = startY + i * (rowH + gap);
    if (i > 0) {
      ctx.fillStyle = "rgba(200,162,76,0.42)";
      ctx.fillRect(u(34.2), u(top), u(47.4), u(0.12));
    }
    drawText(item, 81.6, top + 1.64, { size: 1.78, weight: 500, color: "#21252c" });
  });

  /* نوار پایین */
  ctx.fillStyle = linear(0, 0, 85, 0, [
    [0, "#101318"],
    [0.45, "#14171c"],
    [1, "#1a1e24"],
  ]);
  ctx.fillRect(0, u(45.5), W, u(9.5));

  /* هاله قرمز نوار */
  ctx.fillStyle = radial(85, 50.25, 40, [
    [0, "rgba(207,31,40,0.22)"],
    [1, "rgba(207,31,40,0)"],
  ]);
  ctx.fillRect(0, u(45.5), W, u(9.5));

  /* خط‌خطی نوار */
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, u(45.5), W, u(9.5));
  ctx.clip();
  ctx.strokeStyle = "rgba(255,255,255,0.035)";
  ctx.lineWidth = u(0.26);
  for (let i = -20; i < 130; i += 1.06) {
    ctx.beginPath();
    ctx.moveTo(u(i), u(45.5));
    ctx.lineTo(u(i + 9.5), u(55));
    ctx.stroke();
  }
  ctx.restore();

  /* کلاهک قرمز */
  ctx.fillStyle = linear(0, 45.5, 0, 55, [
    [0, RED_LIGHT],
    [1, RED_DARK],
  ]);
  ctx.fillRect(0, u(45.5), u(2.4), u(9.5));

  /* خط طلایی بالای نوار */
  ctx.fillStyle = linear(0, 0, 85, 0, [
    [0, GOLD_LIGHT],
    [0.2, GOLD],
    [0.42, RED],
    [0.8, "rgba(207,31,40,0)"],
  ]);
  ctx.fillRect(0, u(45.5), W, u(0.3));

  /* درخشش طلایی متحرک روی خط بالای نوار */
  const glint = -8 + frameT * 101;
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, u(45.5), W, u(0.8));
  ctx.clip();
  ctx.fillStyle = linear(glint - 5, 0, glint + 5, 0, [
    [0, "rgba(255,244,215,0)"],
    [0.5, "rgba(255,246,222,0.95)"],
    [1, "rgba(255,244,215,0)"],
  ]);
  ctx.fillRect(0, u(45.5), W, u(0.3));
  ctx.restore();

  /* شعار */
  drawText("ایمنی، آرامش، اعتبار", 81.6, 50.25, { size: 2, weight: 700, color: "#ffffff" });
  const tagW = textWidth("ایمنی، آرامش، اعتبار", 2, 700, 0);
  ctx.beginPath();
  ctx.arc(u(81.6) - tagW - u(2.5), u(50.25), u(0.55), 0, Math.PI * 2);
  ctx.fillStyle = GOLD_LIGHT;
  ctx.fill();

  /* شماره‌ها — از چپ به راست */
  const numbers = ["۰۹۱۲۱۷۸۵۷۴۵", "۰۹۰۲۱۷۸۵۷۴۵"];
  let x = 3.9;
  numbers.forEach((num) => {
    drawPhoneIcon(x, 49.1, 2.3, GOLD_LIGHT);
    x += 2.3 + 1.1;
    drawText(num, x, 50.25, { size: 1.95, weight: 600, color: "#ffffff", align: "left", dir: "ltr" });
    x += textWidth(num, 1.95, 600, 0.02) / k + 2.8;
  });
}
