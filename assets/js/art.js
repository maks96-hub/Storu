/* STORU — генератор SVG-иллюстраций мебели.
   Каждая функция возвращает строку <svg> с viewBox 0 0 400 300.
   Цвет обивки/корпуса передаётся параметром, тени считаются автоматически. */
(function () {
  function clamp(v) { return Math.max(0, Math.min(255, Math.round(v))); }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    if (amt >= 0) { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
    else { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
    return '#' + ((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1);
  }
  const WOOD = '#A47148', WOOD_D = '#7A5233', METAL = '#2B2B28';
  const floor = (rx = 150, cy = 262) => `<ellipse cx="200" cy="${cy}" rx="${rx}" ry="9" fill="#000" opacity=".10"/>`;
  const wrap = (inner, label) =>
    `<svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || ''}">${inner}</svg>`;

  const art = {
    sofa(c, legs = WOOD_D) {
      const d = shade(c, -0.18), l = shade(c, 0.12);
      return wrap(`${floor(165)}
        <rect x="68" y="232" width="9" height="28" rx="2" fill="${legs}"/><rect x="323" y="232" width="9" height="28" rx="2" fill="${legs}"/>
        <rect x="62" y="96" width="276" height="100" rx="26" fill="${c}"/>
        <rect x="74" y="108" width="122" height="70" rx="18" fill="${l}" opacity=".55"/>
        <rect x="204" y="108" width="122" height="70" rx="18" fill="${l}" opacity=".55"/>
        <rect x="52" y="196" width="296" height="40" rx="12" fill="${d}"/>
        <rect x="80" y="170" width="118" height="40" rx="12" fill="${l}"/>
        <rect x="202" y="170" width="118" height="40" rx="12" fill="${l}"/>
        <rect x="36" y="140" width="52" height="96" rx="22" fill="${c}"/>
        <rect x="312" y="140" width="52" height="96" rx="22" fill="${c}"/>
        <rect x="36" y="140" width="52" height="22" rx="11" fill="${l}" opacity=".5"/>
        <rect x="312" y="140" width="52" height="22" rx="11" fill="${l}" opacity=".5"/>`, 'Диван');
    },
    corner(c, legs = METAL) {
      const d = shade(c, -0.18), l = shade(c, 0.12);
      return wrap(`${floor(175)}
        <rect x="40" y="236" width="8" height="22" fill="${legs}"/><rect x="352" y="236" width="8" height="22" fill="${legs}"/>
        <rect x="30" y="100" width="250" height="96" rx="22" fill="${c}"/>
        <rect x="30" y="196" width="340" height="44" rx="12" fill="${d}"/>
        <rect x="44" y="168" width="110" height="40" rx="12" fill="${l}"/>
        <rect x="158" y="168" width="110" height="40" rx="12" fill="${l}"/>
        <rect x="272" y="160" width="98" height="54" rx="12" fill="${l}"/>
        <rect x="18" y="140" width="44" height="100" rx="20" fill="${c}"/>
        <rect x="60" y="120" width="50" height="40" rx="14" fill="${shade(c, 0.3)}" transform="rotate(-8 85 140)"/>`, 'Угловой диван');
    },
    armchair(c, legs = WOOD) {
      const d = shade(c, -0.18), l = shade(c, 0.12);
      return wrap(`${floor(110)}
        <polygon points="128,228 138,228 132,262 126,262" fill="${legs}"/><polygon points="262,228 272,228 274,262 268,262" fill="${legs}"/>
        <path d="M120 200 V110 Q120 78 200 78 Q280 78 280 110 V200 Z" fill="${c}"/>
        <path d="M136 186 V116 Q136 94 200 94 Q264 94 264 116 V186 Z" fill="${l}" opacity=".5"/>
        <rect x="112" y="196" width="176" height="36" rx="12" fill="${d}"/>
        <rect x="136" y="166" width="128" height="40" rx="14" fill="${l}"/>
        <rect x="98" y="138" width="42" height="92" rx="18" fill="${c}"/>
        <rect x="260" y="138" width="42" height="92" rx="18" fill="${c}"/>`, 'Кресло');
    },
    lounge(c, legs = WOOD) {
      const d = shade(c, -0.2), l = shade(c, 0.14);
      return wrap(`${floor(120)}
        <path d="M110 250 L150 200 M290 250 L250 200 M140 250 L170 196 M262 250 L232 196" stroke="${legs}" stroke-width="8" stroke-linecap="round"/>
        <path d="M100 196 Q96 90 160 70 Q200 60 240 70 Q304 90 300 196 Z" fill="${c}"/>
        <path d="M122 180 Q122 104 168 88 Q200 80 232 88 Q278 104 278 180 Z" fill="${l}" opacity=".45"/>
        <ellipse cx="200" cy="196" rx="104" ry="24" fill="${d}"/>
        <ellipse cx="200" cy="186" rx="86" ry="18" fill="${l}"/>`, 'Кресло-лаунж');
    },
    chair(c, legs = WOOD) {
      const l = shade(c, 0.12);
      return wrap(`${floor(80)}
        <polygon points="158,184 168,184 160,262 152,262" fill="${legs}"/><polygon points="232,184 242,184 248,262 240,262" fill="${legs}"/>
        <polygon points="172,184 180,184 178,250 172,250" fill="${shade(legs, -0.2)}"/><polygon points="220,184 228,184 228,250 222,250" fill="${shade(legs, -0.2)}"/>
        <rect x="160" y="60" width="80" height="104" rx="34" fill="${c}"/>
        <rect x="170" y="70" width="60" height="80" rx="26" fill="${l}" opacity=".45"/>
        <rect x="190" y="150" width="20" height="26" fill="${legs}"/>
        <rect x="144" y="168" width="112" height="22" rx="9" fill="${shade(c, -0.12)}"/>
        <rect x="148" y="162" width="104" height="14" rx="7" fill="${l}"/>`, 'Стул');
    },
    stool(c, legs = METAL) {
      return wrap(`${floor(60)}
        <path d="M172 130 L156 262 M228 130 L244 262 M190 130 L186 250 M210 130 L214 250" stroke="${legs}" stroke-width="6" stroke-linecap="round"/>
        <rect x="166" y="200" width="68" height="5" rx="2" fill="${legs}"/>
        <ellipse cx="200" cy="128" rx="48" ry="14" fill="${shade(c, -0.15)}"/>
        <ellipse cx="200" cy="120" rx="48" ry="14" fill="${c}"/>`, 'Барный стул');
    },
    table(c = WOOD, legs) {
      const d = shade(c, -0.22); legs = legs || d;
      return wrap(`${floor(160)}
        <polygon points="86,150 100,150 96,262 88,262" fill="${legs}"/><polygon points="300,150 314,150 312,262 304,262" fill="${legs}"/>
        <polygon points="120,150 130,150 128,240 122,240" fill="${shade(legs, -0.2)}"/><polygon points="270,150 280,150 278,240 272,240" fill="${shade(legs, -0.2)}"/>
        <rect x="76" y="140" width="248" height="14" fill="${d}"/>
        <rect x="52" y="124" width="296" height="20" rx="4" fill="${c}"/>
        <rect x="52" y="124" width="296" height="6" rx="3" fill="${shade(c, 0.2)}"/>`, 'Обеденный стол');
    },
    coffee(c, legs = METAL) {
      return wrap(`${floor(140)}
        <path d="M120 200 L110 258 M280 200 L290 258 M200 210 L200 262" stroke="${legs}" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="200" cy="196" rx="134" ry="32" fill="${shade(c, -0.25)}"/>
        <ellipse cx="200" cy="186" rx="134" ry="32" fill="${c}"/>
        <ellipse cx="200" cy="182" rx="110" ry="22" fill="${shade(c, 0.12)}" opacity=".6"/>
        <rect x="216" y="150" width="34" height="28" rx="4" fill="#E8DFD0"/><rect x="216" y="150" width="34" height="5" fill="#C9BBA4"/>
        <path d="M150 178 q0 -40 10 -50 q10 10 10 50 z" fill="#5F6B4E"/>`, 'Журнальный столик');
    },
    bed(c, blanket = '#C9B79C') {
      const d = shade(c, -0.18), l = shade(c, 0.12);
      return wrap(`${floor(170)}
        <rect x="62" y="236" width="10" height="22" fill="${WOOD_D}"/><rect x="328" y="236" width="10" height="22" fill="${WOOD_D}"/>
        <rect x="66" y="66" width="268" height="130" rx="18" fill="${c}"/>
        <path d="M96 66 V196 M134 66 V196 M172 66 V196 M210 66 V196 M248 66 V196 M286 66 V196" stroke="${d}" stroke-width="2" opacity=".5"/>
        <rect x="56" y="170" width="288" height="48" rx="10" fill="#F4EFE6"/>
        <ellipse cx="140" cy="164" rx="52" ry="16" fill="#FBF8F2"/><ellipse cx="260" cy="164" rx="52" ry="16" fill="#FBF8F2"/>
        <rect x="56" y="186" width="288" height="40" rx="10" fill="${blanket}"/>
        <rect x="56" y="186" width="288" height="8" rx="4" fill="${shade(blanket, 0.18)}"/>
        <rect x="50" y="216" width="300" height="24" rx="8" fill="${d}"/>`, 'Кровать');
    },
    lamp(c, base = METAL) {
      return wrap(`${floor(60)}
        <defs><radialGradient id="glow${c.slice(1)}" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".9"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="200" cy="120" rx="110" ry="80" fill="url(#glow${c.slice(1)})"/>
        <rect x="197" y="96" width="6" height="160" fill="${base}"/>
        <ellipse cx="200" cy="258" rx="42" ry="9" fill="${base}"/>
        <polygon points="156,34 244,34 270,104 130,104" fill="${c}"/>
        <polygon points="156,34 244,34 248,44 152,44" fill="${shade(c, 0.2)}"/>
        <ellipse cx="200" cy="104" rx="70" ry="7" fill="${shade(c, -0.25)}"/>`, 'Торшер');
    },
    pendant(c) {
      return wrap(`<line x1="200" y1="0" x2="200" y2="110" stroke="#2B2B28" stroke-width="3"/>
        <defs><radialGradient id="pg${c.slice(1)}" cx="50%" cy="20%" r="70%"><stop offset="0" stop-color="#FFE7B0" stop-opacity=".85"/><stop offset="1" stop-color="#FFE7B0" stop-opacity="0"/></radialGradient></defs>
        <ellipse cx="200" cy="230" rx="140" ry="70" fill="url(#pg${c.slice(1)})"/>
        <path d="M110 190 Q110 110 200 110 Q290 110 290 190 Z" fill="${c}"/>
        <path d="M130 170 Q140 126 200 122" stroke="${shade(c, 0.3)}" stroke-width="6" fill="none" stroke-linecap="round"/>
        <ellipse cx="200" cy="190" rx="90" ry="10" fill="${shade(c, -0.3)}"/>
        <ellipse cx="200" cy="194" rx="22" ry="8" fill="#FFF3D6"/>`, 'Подвесной светильник');
    },
    shelf(c = WOOD) {
      const d = shade(c, -0.2);
      const books = (x, y, cols) => cols.map((col, i) => `<rect x="${x + i * 13}" y="${y - (i % 3 === 1 ? 44 : 38)}" width="11" height="${i % 3 === 1 ? 44 : 38}" fill="${col}"/>`).join('');
      return wrap(`${floor(110)}
        <rect x="100" y="30" width="10" height="232" fill="${d}"/><rect x="290" y="30" width="10" height="232" fill="${d}"/>
        ${[30, 90, 150, 210, 252].map(y => `<rect x="96" y="${y}" width="208" height="9" fill="${c}"/>`).join('')}
        ${books(118, 90, ['#3D4A3A', '#B4532A', '#D9C9AE', '#6B6A63'])}
        <path d="M232 90 q-6 -26 10 -40 q16 14 10 40 z" fill="#5F6B4E"/><rect x="236" y="74" width="14" height="16" rx="3" fill="#E8DFD0"/>
        <circle cx="140" cy="132" r="17" fill="#E8DFD0"/><rect x="200" y="118" width="70" height="32" fill="#C9BBA4"/>
        ${books(214, 210, ['#D9C9AE', '#2F3A33', '#A47148', '#B4532A', '#6B6A63'])}
        <rect x="124" y="186" width="40" height="24" rx="2" fill="#B4532A" opacity=".8"/>`, 'Стеллаж');
    },
    sideboard(c, legs = WOOD_D) {
      const d = shade(c, -0.18);
      return wrap(`${floor(160)}
        <polygon points="78,214 88,214 84,262 76,262" fill="${legs}"/><polygon points="312,214 322,214 324,262 316,262" fill="${legs}"/>
        <rect x="56" y="114" width="288" height="104" rx="6" fill="${c}"/>
        <rect x="56" y="114" width="288" height="8" rx="3" fill="${shade(c, 0.15)}"/>
        <path d="M152 126 V210 M248 126 V210" stroke="${d}" stroke-width="2"/>
        ${[0, 1, 2].map(i => `<g>${Array.from({ length: 9 }, (_, k) => `<line x1="${68 + i * 96 + k * 9}" y1="128" x2="${68 + i * 96 + k * 9}" y2="208" stroke="${d}" stroke-width="1.4" opacity=".55"/>`).join('')}</g>`).join('')}
        <rect x="140" y="160" width="4" height="22" rx="2" fill="#2B2B28"/><rect x="256" y="160" width="4" height="22" rx="2" fill="#2B2B28"/>
        <path d="M96 114 q-4 -40 14 -56 q16 18 12 56 z" fill="#E3D6C1"/>
        <rect x="248" y="60" width="64" height="54" fill="#EDE5D8" stroke="#2B2B28" stroke-width="3"/>
        <circle cx="280" cy="88" r="12" fill="#B4532A" opacity=".8"/>`, 'Комод');
    },
    pouf(c) {
      const d = shade(c, -0.2), l = shade(c, 0.12);
      return wrap(`${floor(90)}
        <path d="M118 150 Q118 120 200 120 Q282 120 282 150 V226 Q282 252 200 252 Q118 252 118 226 Z" fill="${c}"/>
        <ellipse cx="200" cy="144" rx="82" ry="24" fill="${l}"/>
        <path d="M118 200 Q200 226 282 200" stroke="${d}" stroke-width="3" fill="none" opacity=".5"/>`, 'Пуф');
    },
    plant(pot = '#E3D6C1') {
      return wrap(`${floor(60)}
        <path d="M200 180 C150 150 120 100 140 50 C170 90 190 120 200 180" fill="#5F6B4E"/>
        <path d="M200 180 C250 140 280 90 262 40 C232 80 212 120 200 180" fill="#4A5640"/>
        <path d="M200 180 C196 120 200 70 212 30 C226 80 214 130 200 180" fill="#6E7D5B"/>
        <path d="M200 180 C170 170 130 160 110 120 C150 124 180 150 200 180" fill="#4A5640"/>
        <path d="M164 176 H236 L226 258 H174 Z" fill="${pot}"/>`, 'Растение');
    },
    mirror(c = '#C9A86A') {
      return wrap(`${floor(70)}
        <rect x="140" y="20" width="120" height="236" rx="60" fill="${c}"/>
        <rect x="150" y="30" width="100" height="216" rx="50" fill="#DCE3E0"/>
        <path d="M170 70 L220 40 M170 110 L240 60" stroke="#fff" stroke-width="6" opacity=".6" stroke-linecap="round"/>`, 'Зеркало');
    },
    desk(c = WOOD, legs = METAL) {
      return wrap(`${floor(150)}
        <path d="M80 140 V262 M320 140 V262" stroke="${legs}" stroke-width="8"/>
        <path d="M80 250 H120 M280 250 H320" stroke="${legs}" stroke-width="8"/>
        <rect x="60" y="128" width="280" height="16" rx="3" fill="${c}"/>
        <rect x="220" y="144" width="110" height="40" rx="3" fill="${shade(c, -0.15)}"/>
        <rect x="140" y="60" width="96" height="62" rx="4" fill="#2B2B28"/><rect x="183" y="120" width="10" height="10" fill="#2B2B28"/>
        <rect x="146" y="66" width="84" height="50" rx="2" fill="#7C8C79"/>
        <path d="M290 128 L276 76 M276 76 L304 66" stroke="#2B2B28" stroke-width="4"/><path d="M296 60 L320 70 L310 86 Z" fill="#B4532A"/>`, 'Рабочий стол');
    }
  };

  /* Интерьер для первого экрана: композиция из нескольких предметов. */
  art.room = function () {
    const place = (svg, x, y, w) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${w * 0.75}" `);
    return `<svg viewBox="0 0 1000 700" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Гостиная с диваном Норд, торшером Лумен и столиком Орбита">
      <rect width="1000" height="700" fill="#E6DCCB"/>
      <rect y="560" width="1000" height="140" fill="#D6C7AE"/>
      <path d="M0 560 H1000" stroke="#C3B194" stroke-width="2"/>
      <rect x="610" y="70" width="230" height="300" fill="#EFE7DA"/>
      <rect x="626" y="86" width="198" height="268" fill="#3D4A3A"/>
      <circle cx="760" cy="170" r="54" fill="#B4532A"/>
      <path d="M626 300 Q700 230 824 290 V354 H626 Z" fill="#2F3A33"/>
      <rect x="170" y="140" width="150" height="190" fill="#F4EFE6" stroke="#2B2B28" stroke-width="4"/>
      <path d="M190 300 C220 200 260 260 300 170" stroke="#B4532A" stroke-width="5" fill="none"/>
      ${place(art.lamp('#E9DFC9'), -30, 170, 380)}
      ${place(art.sofa('#7B8A6E'), 180, 270, 560)}
      ${place(art.plant('#E3D6C1'), 690, 330, 330)}
      ${place(art.coffee('#A47148'), 300, 470, 300)}
    </svg>`;
  };

  window.StoruArt = art;
  window.StoruShade = shade;
})();
