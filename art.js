/* N.stars — mahsulot kartalari uchun hajmli, harakatlanuvchi SVG rasmlar (kutubxonasiz).
   script.js shu fayldagi NSTARS_ART.render() ni chaqiradi. */
(() => {
  "use strict";

  let uid = 0;
  const f = (n) => n.toFixed(1);

  /* shared gradients, defined once per page */
  const grad = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient>`;
  const ball = (id, stops) =>
    `<radialGradient id="${id}" cx="0.35" cy="0.3" r="0.8">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</radialGradient>`;

  const DEFS = [
    grad("g-gold", [[0, "#fff3b0"], [0.35, "#ffd34d"], [0.7, "#e89a0c"], [1, "#a85f00"]], 0.6, 1),
    grad("g-gold2", [[0, "#ffe27a"], [1, "#c67c00"]], 1, 1),
    grad("g-edge", [[0, "#b56a00"], [1, "#6b3a00"]]),
    ball("g-coin", [[0, "#fff6bf"], [0.45, "#ffcb3d"], [1, "#c27400"]]),
    ball("g-red", [[0, "#ff9aa8"], [0.45, "#f0294a"], [1, "#8d0522"]]),
    grad("g-redbox", [[0, "#ff4d5e"], [1, "#a30d2c"]], 1, 1),
    ball("g-fur", [[0, "#e8b47c"], [0.6, "#b9773f"], [1, "#7a4519"]]),
    ball("g-muzzle", [[0, "#fff0d8"], [1, "#e0b988"]]),
    ball("g-pink", [[0, "#ffc3da"], [0.6, "#f4569a"], [1, "#a81d63"]]),
    ball("g-violet", [[0, "#e2d0ff"], [0.6, "#9a6bf5"], [1, "#5327b8"]]),
    grad("g-leaf", [[0, "#7ee08a"], [1, "#14703a"]], 1, 1),
    grad("g-paper", [[0, "#fff4e2"], [1, "#d9b88a"]], 1, 1),
    grad("g-white", [[0, "#8e9bb5"], [0.3, "#ffffff"], [0.65, "#e3e9f6"], [1, "#7d89a6"]], 1, 0),
    ball("g-glass", [[0, "#c9f7ff"], [0.6, "#3aa9e8"], [1, "#12509c"]]),
    grad("g-bottle", [[0, "#06321f"], [0.3, "#2f9a62"], [0.55, "#0f5c39"], [1, "#042416"]], 1, 0),
    grad("g-prem", [[0, "#ffb8f0"], [0.45, "#a66bff"], [1, "#3d5bff"]], 1, 1),
    grad("g-prem-edge", [[0, "#5b2fb5"], [1, "#1f2a8c"]]),
    grad("g-shine", [[0, "rgba(255,255,255,0)"], [0.5, "rgba(255,255,255,.85)"], [1, "rgba(255,255,255,0)"]], 1, 0),
  ].join("");

  /* helpers */
  const g = (cls, body, style = "") => `<g class="${cls}"${style ? ` style="${style}"` : ""}>${body}</g>`;
  const path = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
  const circle = (cx, cy, r, fill, extra = "") => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" ${extra}/>`;
  const gloss = (cx, cy, rx, ry, rot = -25, o = 0.55) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" opacity="${o}" transform="rotate(${rot} ${cx} ${cy})"/>`;

  // a light that sweeps across the silhouette
  function shine(silhouette) {
    uid += 1;
    return `<clipPath id="c${uid}">${silhouette}</clipPath><g clip-path="url(#c${uid})"><rect class="a-shine" x="-50" y="-10" width="26" height="150" fill="url(#g-shine)"/></g>`;
  }

  function sparkle(x, y, s, delay) {
    return `<path class="a-twinkle" style="animation-delay:${delay}s" d="M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z" fill="#fff"/>`;
  }

  function starPoints(cx, cy, R, ratio = 0.5) {
    return Array.from({ length: 10 }, (_, i) => {
      const r = i % 2 ? R * ratio : R;
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
  }
  const poly = (pts) => pts.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

  // bevelled star: thick edge, lit and shaded facets
  function star(cx, cy, R, fill = "url(#g-gold)", edge = "url(#g-edge)") {
    const pts = starPoints(cx, cy, R);
    const depth = R * 0.14;
    const back = starPoints(cx, cy + depth, R);
    const facets = pts
      .map((p, i) => {
        const q = pts[(i + 1) % 10];
        const mx = (p[0] + q[0]) / 2 - cx;
        const my = (p[1] + q[1]) / 2 - cy;
        const light = (-mx * 0.6 - my * 0.8) / Math.hypot(mx, my);
        const tone = (i % 2 ? -0.12 : 0.12) + light * 0.3;
        return `<polygon points="${f(cx)},${f(cy)} ${poly([p, q])}" fill="${tone > 0 ? "#fff" : "#5a2500"}" opacity="${f(Math.min(0.55, Math.abs(tone)))}"/>`;
      })
      .join("");
    const round = 'stroke-linejoin="round"';
    return (
      `<polygon points="${poly(back)}" fill="${edge}" stroke="${edge}" stroke-width="${f(R * 0.12)}" ${round}/>` +
      `<polygon points="${poly(pts)}" fill="${fill}" stroke="${fill}" stroke-width="${f(R * 0.12)}" ${round}/>` +
      facets +
      shine(`<polygon points="${poly(pts)}"/>`)
    );
  }

  function coin(cx, cy, r) {
    return (
      circle(cx, cy + r * 0.16, r, "url(#g-edge)") +
      circle(cx, cy, r, "url(#g-coin)", `stroke="#fff0a8" stroke-width="${f(r * 0.05)}"`) +
      circle(cx, cy, r * 0.84, "none", `stroke="#a96300" stroke-width="${f(r * 0.09)}" stroke-dasharray="${f(r * 0.07)} ${f(r * 0.09)}"`) +
      circle(cx, cy, r * 0.68, "url(#g-gold2)", `stroke="#fff3b8" stroke-width="${f(r * 0.05)}"`) +
      `<polygon points="${poly(starPoints(cx, cy + r * 0.05, r * 0.44))}" fill="#8a4d00" opacity=".55"/>` +
      `<polygon points="${poly(starPoints(cx, cy, r * 0.44))}" fill="#fff0a0"/>` +
      gloss(cx - r * 0.35, cy - r * 0.45, r * 0.32, r * 0.14, -35) +
      shine(`<circle cx="${cx}" cy="${cy}" r="${r}"/>`)
    );
  }

  // flat pile of coins seen from the side
  function stack(x, base, count, w = 26) {
    let out = "";
    for (let i = 0; i < count; i += 1) {
      const y = base - i * 7;
      out += path(`M${x - w / 2} ${y}v5c0 3 ${w / 4} 5 ${w / 2} 5s${w / 2}-2 ${w / 2}-5v-5z`, "url(#g-edge)");
      out += `<ellipse cx="${x}" cy="${y}" rx="${w / 2}" ry="5" fill="url(#g-coin)" stroke="#fff0a8" stroke-width=".8"/>`;
    }
    return out;
  }

  function bar(x, y) {
    return (
      path(`M${x + 7} ${y}h30l7 16h-44z`, "url(#g-gold)") +
      path(`M${x + 7} ${y}h30l-4 4h-22z`, "#fff6c4", 'opacity=".8"') +
      path(`M${x} ${y + 16}h44v4h-44z`, "url(#g-edge)") +
      shine(`<path d="M${x + 7} ${y}h30l7 16h-44z"/>`)
    );
  }

  /* gifts */
  const HEART = "M60 101C25 79 15 59 19 43c4-19 28-24 41-6 13-18 37-13 41 6 4 16-6 36-41 58z";
  const bow = (cx, cy, s, fill) =>
    g("a-bow", path(`M${cx} ${cy}c${-6 * s} ${-12 * s} ${-22 * s} ${-12 * s} ${-18 * s} ${-1 * s}c${2 * s} ${8 * s} ${12 * s} ${6 * s} ${18 * s} ${1 * s}z`, fill) +
      path(`M${cx} ${cy}c${6 * s} ${-12 * s} ${22 * s} ${-12 * s} ${18 * s} ${-1 * s}c${-2 * s} ${8 * s} ${-12 * s} ${6 * s} ${-18 * s} ${1 * s}z`, fill) +
      circle(cx, cy, 4 * s, fill, 'stroke="#000" stroke-opacity=".18"'), `transform-origin:${cx}px ${cy}px`);

  const flower = (cx, cy, r, fill) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (i * Math.PI) / 3;
      return circle(f(cx + Math.cos(a) * r * 0.75), f(cy + Math.sin(a) * r * 0.75), f(r * 0.6), fill);
    }).join("") + circle(cx, cy, r * 0.5, "url(#g-coin)");

  const flame = (x, y, delay) =>
    g("a-flame", path(`M${x} ${y - 13}c6 7 6 13 0 13s-6-6 0-13z`, "#ff9a1f") + path(`M${x} ${y - 7}c3 4 3 7 0 7s-3-3 0-7z`, "#fff2a8"), `transform-origin:${x}px ${y}px;animation-delay:${delay}s`);

  const GIFTS = {
    heart: () => g("a-beat", path(HEART, "#7a0018", 'transform="translate(0 5)"') + path(HEART, "url(#g-red)") + gloss(38, 45, 12, 7, -40) + gloss(82, 40, 5, 3, 30, 0.4) + shine(`<path d="${HEART}"/>`)),
    bear: () =>
      g("a-swing",
        circle(38, 29, 12, "url(#g-fur)") + circle(82, 29, 12, "url(#g-fur)") + circle(38, 29, 6, "url(#g-muzzle)") + circle(82, 29, 6, "url(#g-muzzle)") +
        circle(32, 74, 11, "url(#g-fur)") + circle(88, 74, 11, "url(#g-fur)") +
        `<ellipse cx="60" cy="83" rx="27" ry="24" fill="url(#g-fur)"/>` + `<ellipse cx="60" cy="87" rx="15" ry="15" fill="url(#g-muzzle)"/>` +
        circle(40, 101, 12, "url(#g-fur)") + circle(80, 101, 12, "url(#g-fur)") + circle(40, 102, 6, "url(#g-muzzle)") + circle(80, 102, 6, "url(#g-muzzle)") +
        circle(60, 44, 27, "url(#g-fur)") + `<ellipse cx="60" cy="54" rx="13" ry="10" fill="url(#g-muzzle)"/>` +
        g("a-blink", circle(49, 41, 4, "#22130a") + circle(71, 41, 4, "#22130a") + circle(50.5, 39.5, 1.4, "#fff") + circle(72.5, 39.5, 1.4, "#fff"), "transform-origin:60px 41px") +
        `<ellipse cx="60" cy="50" rx="5" ry="3.5" fill="#3a2010"/>` + path("M60 53v5m-6 1q6 5 12 0", "none", 'stroke="#3a2010" stroke-width="1.8" stroke-linecap="round"') +
        bow(60, 69, 0.85, "url(#g-red)"), "transform-origin:60px 105px"),
    box: () =>
      path("M26 58h68v45q0 4-4 4H30q-4 0-4-4z", "url(#g-redbox)") + path("M52 58h16v49H52z", "url(#g-gold)") + path("M26 58h68v7H26z", "#000", 'opacity=".2"') +
      shine('<path d="M26 58h68v49H26z"/>') +
      g("a-lid", path("M21 43h78q3 0 3 3v12H18V46q0-3 3-3z", "url(#g-redbox)") + path("M52 43h16v15H52z", "url(#g-gold)") + path("M21 43h78v4H21z", "#fff", 'opacity=".3"') + bow(60, 40, 1.15, "url(#g-gold2)")),
    rose: () =>
      g("a-swing",
        path("M60 62q-3 22 1 46", "none", 'stroke="url(#g-leaf)" stroke-width="5" stroke-linecap="round"') +
        path("M60 88C45 90 33 81 31 72c15-3 27 3 29 16z", "url(#g-leaf)") + path("M61 98c13 2 25-6 27-15-14-3-25 3-27 15z", "url(#g-leaf)") +
        path("M60 72C36 71 27 52 31 31c10 0 15 5 17 9 2-10 7-16 12-20 6 4 11 10 12 20 2-4 8-9 17-9 4 21-5 40-29 41z", "url(#g-red)") +
        path("M60 66c-17-1-23-14-21-27 10 3 17 9 21 17 4-8 11-14 21-17 2 13-4 26-21 27z", "url(#g-redbox)") +
        path("M60 25c9 7 12 17 7 25-4 6-12 6-15 0-3-7 0-12 7-13 6 0 8 6 4 9", "none", 'stroke="#ff93a3" stroke-width="2.4" stroke-linecap="round"') +
        gloss(40, 43, 4, 9, -20, 0.35), "transform-origin:60px 108px"),
    cake: () =>
      `<ellipse cx="60" cy="105" rx="46" ry="7" fill="url(#g-white)"/>` +
      path("M24 74h72v26q0 5-36 5t-36-5z", "url(#g-pink)") + `<ellipse cx="60" cy="74" rx="36" ry="7" fill="#fff3f8"/>` +
      path("M24 74q2 14 8 6t9 4 10 0 10 5 10-5 10 1 9-4 6-7z", "#fff3f8") +
      path("M38 52h44v21q0 4-22 4t-22-4z", "url(#g-violet)") + `<ellipse cx="60" cy="52" rx="22" ry="5" fill="#fff3f8"/>` +
      path("M38 52q2 11 7 5t7 3 8 1 8-2 8 1 6-8z", "#fff3f8") +
      [48, 60, 72].map((x, i) => path(`M${x - 2} 36h4v16h-4z`, "url(#g-gold)") + flame(x, 36, i * -0.27)).join("") +
      [36, 48, 60, 72, 84].map((x) => circle(x, 92, 3, "url(#g-red)")).join("") + shine('<path d="M24 74h72v30H24z"/>'),
    bouquet: () =>
      g("a-swing",
        path("M40 56l-4-18m24 16V26m20 30l5-19", "none", 'stroke="url(#g-leaf)" stroke-width="4"') +
        path("M34 52C20 50 16 40 18 32c12 0 18 8 16 20zM86 52c14-2 18-12 16-20-12 0-18 8-16 20z", "url(#g-leaf)") +
        flower(38, 40, 13, "url(#g-pink)") + flower(82, 40, 13, "url(#g-violet)") + flower(60, 27, 14, "url(#g-red)") + flower(50, 54, 11, "url(#g-violet)") + flower(72, 54, 11, "url(#g-pink)") +
        path("M27 56l33 9 33-9-24 52q-9 6-18 0z", "url(#g-paper)") + path("M27 56l33 9-9 46q-4-1-6-4z", "#000", 'opacity=".1"') + bow(60, 84, 0.9, "url(#g-red)"), "transform-origin:60px 108px"),
    rocket: () =>
      g("a-fly",
        g("a-flame", path("M49 86q11 34 11 34t11-34z", "#ff8a1f") + path("M54 86q6 22 6 22t6-22z", "#ffe27a"), "transform-origin:60px 86px") +
        path("M42 62L27 90l18-6zM78 62l15 28-18-6z", "url(#g-redbox)") +
        path("M60 8c22 16 23 48 15 78H45C37 56 38 24 60 8z", "url(#g-white)") + path("M60 8c8 6 13 13 15 22H45c2-9 7-16 15-22z", "url(#g-redbox)") +
        circle(60, 49, 12, "url(#g-gold)") + circle(60, 49, 8.5, "url(#g-glass)") + gloss(56, 45, 3.5, 2) +
        path("M57 66h6v26h-6z", "url(#g-redbox)") + path("M46 80h28v7H46z", "#59627a") + shine('<path d="M60 8c22 16 23 48 15 78H45C37 56 38 24 60 8z"/>')),
    champagne: () => {
      const bottle = "M50 12h20v24q0 8 7 16 6 7 6 18v34q0 6-6 6H43q-6 0-6-6V70q0-11 6-18 7-8 7-16z";
      return (
        g("a-swing", path(bottle, "url(#g-bottle)") + path("M49 10h22v22q-11 5-22 0z", "url(#g-gold)") + path("M48 9h24v6H48z", "url(#g-gold2)") +
          path("M37 72h46v25H37z", "url(#g-paper)") + `<polygon points="${poly(starPoints(60, 85, 9))}" fill="url(#g-gold)"/>` +
          path("M44 60q-3 6-3 12v35", "none", 'stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"') + shine(`<path d="${bottle}"/>`), "transform-origin:60px 110px") +
        [[30, 60, 3, 0], [91, 70, 4, -0.8], [24, 88, 2.5, -1.5], [96, 46, 3, -2.1], [86, 30, 2, -0.4]]
          .map(([x, y, r, d]) => circle(x, y, r, "none", `class="a-bubble" style="animation-delay:${d}s" stroke="#ffe9a8" stroke-width="1.3"`)).join("")
      );
    },
    trophy: () => {
      const cup = "M34 20h52v22c0 21-12 34-26 34S34 63 34 42z";
      return g("a-float",
        path("M36 27H21c0 20 9 29 22 30m41-30h15c0 20-9 29-22 30", "none", 'stroke="url(#g-gold)" stroke-width="7" stroke-linecap="round"') +
        path("M54 72h12v17H54z", "url(#g-gold2)") + path("M42 88h36l4 10H38z", "url(#g-gold)") + path("M33 98h54v11H33z", "#4a2a12") + path("M48 101h24v5H48z", "url(#g-gold)") +
        path(cup, "url(#g-gold)") + path("M32 18h56v6H32z", "url(#g-gold2)") + `<polygon points="${poly(starPoints(60, 45, 13))}" fill="#fff3b0"/>` +
        path("M41 28q-1 24 9 37", "none", 'stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"') + shine(`<path d="${cup}"/>`));
    },
    ring: () =>
      g("a-float",
        `<ellipse cx="60" cy="76" rx="31" ry="30" fill="none" stroke="url(#g-edge)" stroke-width="11" transform="translate(0 3)"/>` +
        `<ellipse cx="60" cy="76" rx="31" ry="30" fill="none" stroke="url(#g-gold)" stroke-width="10"/>` +
        path("M35 66q5-15 20-19", "none", 'stroke="#fff" stroke-opacity=".75" stroke-width="3" stroke-linecap="round"') +
        path("M49 40h22l-4 11H53z", "url(#g-gold2)") + gem(60, 27, 0.48)),
    diamond: () => g("a-float", gem(60, 60, 1)),
  };

  function gem(cx, cy, s) {
    const P = (x, y) => `${f(cx + x * s)},${f(cy + y * s)}`;
    const face = (pts, fill) => `<polygon points="${pts.map((p) => P(...p)).join(" ")}" fill="${fill}" stroke="#e9fbff" stroke-opacity=".55" stroke-width="${f(0.8 * s + 0.2)}"/>`;
    const outline = [[-26, -28], [26, -28], [46, -6], [0, 44], [-46, -6]];
    return (
      face(outline, "url(#g-glass)") +
      face([[-26, -28], [-13, -6], [-46, -6]], "#8fe0ff") + face([[-26, -28], [0, -28], [-13, -6]], "#e6fbff") +
      face([[0, -28], [13, -6], [-13, -6]], "#5cc2f5") + face([[0, -28], [26, -28], [13, -6]], "#bdf0ff") +
      face([[26, -28], [46, -6], [13, -6]], "#3d9be0") + face([[-46, -6], [-13, -6], [0, 44]], "#4fb4ee") +
      face([[-13, -6], [13, -6], [0, 44]], "#a9e9ff") + face([[13, -6], [46, -6], [0, 44]], "#1f6fc0") +
      shine(`<polygon points="${outline.map((p) => P(...p)).join(" ")}"/>`)
    );
  }

  /* categories */
  function stars(amount) {
    const small = (x, y, r, d) => g("a-float", star(x, y, r), `animation-delay:${d}s`);
    let body;
    if (amount <= 75) body = small(60, 58, 40, 0);
    else if (amount <= 150) body = small(78, 43, 26, -1.2) + small(49, 67, 36, 0);
    else if (amount <= 350) body = small(29, 45, 21, -0.8) + small(92, 45, 21, -1.8) + small(60, 63, 37, 0);
    else body = small(25, 34, 15, -0.5) + small(96, 32, 17, -1.6) + small(27, 80, 21, -2.2) + small(93, 79, 22, -1) + small(60, 57, 39, 0);
    return body;
  }

  function premium(months) {
    return (
      circle(60, 56, 47, "none", 'class="a-spin" stroke="url(#g-prem)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="60 38" style="transform-origin:60px 56px"') +
      g("a-float", star(60, 55, 38, "url(#g-prem)", "url(#g-prem-edge)")) +
      `<g><rect x="40" y="91" width="40" height="22" rx="11" fill="url(#g-gold)" stroke="#fff3b0"/><text x="60" y="107" text-anchor="middle" font-size="15" font-weight="800" fill="#4a2700">${months}M</text></g>`
    );
  }

  function gold(amount) {
    if (amount <= 300) return g("a-flip", coin(60, 58, 36), "transform-origin:60px 58px");
    if (amount <= 1000) return stack(34, 98, 4) + stack(86, 98, 3) + g("a-float", g("a-flip", coin(60, 52, 31), "transform-origin:60px 52px"));
    if (amount <= 3000) return stack(24, 100, 5, 28) + stack(96, 100, 7, 28) + stack(60, 104, 3, 30) + g("a-float", g("a-flip", coin(58, 43, 29), "transform-origin:58px 43px"));
    return stack(21, 94, 6, 26) + stack(99, 94, 8, 26) + bar(16, 86) + bar(60, 86) + bar(38, 66) + g("a-float", g("a-flip", coin(60, 36, 25), "transform-origin:60px 36px"));
  }

  let defsReady = false;
  function addDefs() {
    if (defsReady || !document.body) return;
    defsReady = true;
    document.body.insertAdjacentHTML("afterbegin", `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${DEFS}</defs></svg>`);
  }

  function render(product) {
    addDefs();
    let body;
    if (product.category === "stars") body = stars(product.amount);
    else if (product.category === "gifts") body = GIFTS[product.key] ? GIFTS[product.key]() : GIFTS.box();
    else if (product.category === "premium") body = premium(product.months);
    else body = gold(product.amount);
    const sparks = sparkle(16, 22, 7, 0) + sparkle(104, 18, 5, -0.9) + sparkle(107, 84, 6, -1.7);
    return `<svg class="art art--${product.category}" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><ellipse class="art__shadow" cx="60" cy="112" rx="34" ry="5"/>${body}${sparks}</svg>`;
  }

  // animations run only for cards that are on screen, so 32 of them stay light
  let observer = null;
  function watch() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".art").forEach((a) => a.classList.add("is-live"));
      return;
    }
    if (observer) observer.disconnect();
    observer = new IntersectionObserver((entries) => entries.forEach((e) => e.target.classList.toggle("is-live", e.isIntersecting)), { rootMargin: "80px" });
    document.querySelectorAll(".art").forEach((a) => observer.observe(a));
  }

  window.NSTARS_ART = { render, watch };
})();