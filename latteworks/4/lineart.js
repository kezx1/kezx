// خط الكوب: ساحل الجبيل بخط واحد متصل، 2400×420، خط الأرض عند y=340
const Coast = (() => {
  const palm = (x, h, l = 0) => {
    const tx = x + l, ty = 340 - h; let s = `M${x} 340C${x + 3} ${340 - h * .4} ${tx - l * .3} ${ty + h * .3} ${tx} ${ty}M${x + 9} 340C${x + 11} ${340 - h * .4} ${tx + 6 - l * .3} ${ty + h * .3} ${tx + 4} ${ty}`;
    for (let i = 1; i < 7; i++) { const y = 340 - h * i / 8; s += `M${x + l * (i / 8) ** 2 + 2} ${y}l7 -3`; }
    [[-74, 18], [-62, -20], [-34, -46], [4, -56], [40, -44], [66, -16], [74, 22], [-50, 46], [50, 48]].forEach(([dx, dy]) => {
      const k = h / 190; dx *= k; dy *= k; const cx = dx * .5, cy = dy * .5 - 26 * k; s += `M${tx} ${ty}q${cx} ${cy} ${dx} ${dy}`;
      for (let t = .3; t < 1; t += .14) { const X = tx + 2 * t * (1 - t) * cx + t * t * dx, Y = ty + 2 * t * (1 - t) * cy + t * t * dy; s += `M${X.toFixed(1)} ${Y.toFixed(1)}l${(dx * .1).toFixed(1)} ${(15 * k).toFixed(1)}`; }
    });
    return s;
  };
  const gull = (x, y, k = 1) => `M${x} ${y}q${12 * k} ${-13 * k} ${22 * k} ${2 * k}q${11 * k} ${-14 * k} ${25 * k} ${-4 * k}`;
  // السفينة الشراعية (أصلها عند 0,0 = منتصف خط الماء)
  const dhow = 'M-92 -22C-60 -8 40 -8 104 -40C96 -14 78 4 52 6L-54 6C-74 4 -86 -8 -92 -22M-84 -14C-50 0 40 -1 97 -28M-6 -14L10 -178M-66 -34L62 -196M62 -196C78 -130 72 -76 44 -36L-66 -34M62 -196C46 -130 14 -76 -66 -34M52 -183C60 -128 52 -78 20 -36M-60 -18L-70 -62M-70 -62l-16 6 13 7M104 -40l16 -9';
  const tower = (x, w, h) => `M${x} 340V${340 - h}h${w}V340M${x - 4} ${340 - h}v-9h${w + 8}v9M${x + w * .24} ${340 - h + 14}v${h * .2}M${x + w * .5} ${340 - h + 14}v${h * .2}M${x + w * .76} ${340 - h + 14}v${h * .2}`;
  const house = (x, w, h) => `M${x} 340V${340 - h}h${w}V340M${x + 8} ${340 - h}v-7h8v7M${x + w - 16} ${340 - h}v-7h8v7M${x + w * .38} 340v-26q0 -${w * .12} ${w * .12} -${w * .12}t${w * .12} ${w * .12}v26M${x + w * .14} ${340 - h * .55}v-14h12v14zM${x + w * .72} ${340 - h * .55}v-14h12v14z`;
  const wave = (x, n, y = 340) => { let s = `M${x} ${y}`; for (let i = 0; i < n; i++) s += 'q14 -11 28 0t28 0'; return s; };
  const land = `M0 340H640${wave(640, 14)}M1424 340H2400${wave(700, 5, 362)}${wave(1080, 4, 366)}`
    + palm(120, 200, -18) + palm(215, 150, 14) + palm(520, 230, 26) + house(300, 96, 74) + tower(396, 38, 138) + house(434, 62, 60)
    + tower(1500, 44, 166) + house(1544, 120, 86) + tower(1690, 32, 120) + house(1722, 84, 62) + palm(1880, 220, -20) + palm(1975, 160, 16) + house(2050, 110, 70) + palm(2240, 190, 22) + 'M1454 340v-118h26v118M1450 222h34M1460 222v-22h14v22M1467 200v-14';
  const birds = gull(700, 120, 1.3) + gull(790, 160, .9) + gull(1240, 90, 1.2) + gull(1330, 130, .8) + gull(1180, 150, .7) + gull(330, 90, .9);
  return { land, birds, dhow, svg: (cls = '') => `<svg class="coast ${cls}" viewBox="0 0 2400 380" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="${land}"/><path class="birds" d="${birds}"/><g class="boat" transform="translate(1010 338)"><path d="${dhow}"/></g></svg>` };
})();
