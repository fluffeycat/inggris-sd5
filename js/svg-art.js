/**
 * Cute Kawaii Storybook SVG Art Library for "My Fun English Adventure" (Fase C - Kelas 5 SD)
 * Covers all 10 units of "My Next Words Grade 5" (Kurikulum Merdeka)
 */
const CuteSVG = (() => {
  const kawaiiFace = (cx = 50, cy = 54, scale = 1, mood = 'happy') => {
    const s = scale;
    const eyeY = cy - 4 * s;
    const eyeDX = 10 * s;
    const cheekY = cy + 2 * s;
    const cheekDX = 15 * s;
    let mouth = `<path d="M ${cx - 6 * s} ${cy + 2 * s} Q ${cx} ${cy + 9 * s} ${cx + 6 * s} ${cy + 2 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    if (mood === 'sad') {
      mouth = `<path d="M ${cx - 6 * s} ${cy + 7 * s} Q ${cx} ${cy + 1 * s} ${cx + 6 * s} ${cy + 7 * s}" fill="none" stroke="#3b2820" stroke-width="${2.4 * s}" stroke-linecap="round"/>`;
    } else if (mood === 'wow') {
      mouth = `<circle cx="${cx}" cy="${cy + 5 * s}" r="${4.2 * s}" fill="#ff6b6b" stroke="#3b2820" stroke-width="${1.8 * s}"/>`;
    } else if (mood === 'sour') {
      mouth = `<path d="M ${cx - 6 * s} ${cy + 4 * s} Q ${cx - 2 * s} ${cy + 1 * s} ${cx} ${cy + 5 * s} Q ${cx + 2 * s} ${cy + 8 * s} ${cx + 6 * s} ${cy + 4 * s}" fill="none" stroke="#3b2820" stroke-width="${2.2 * s}" stroke-linecap="round"/>`;
    }
    const eyes = mood === 'sour'
      ? `<path d="M ${cx - eyeDX - 4 * s} ${eyeY - 3 * s} L ${cx - eyeDX + 3 * s} ${eyeY} L ${cx - eyeDX - 4 * s} ${eyeY + 3 * s}" fill="none" stroke="#3b2820" stroke-width="${2.2 * s}" stroke-linecap="round"/>
         <path d="M ${cx + eyeDX + 4 * s} ${eyeY - 3 * s} L ${cx + eyeDX - 3 * s} ${eyeY} L ${cx + eyeDX + 4 * s} ${eyeY + 3 * s}" fill="none" stroke="#3b2820" stroke-width="${2.2 * s}" stroke-linecap="round"/>`
      : `<circle cx="${cx - eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
         <circle cx="${cx - eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>
         <circle cx="${cx + eyeDX}" cy="${eyeY}" r="${3.4 * s}" fill="#3b2820"/>
         <circle cx="${cx + eyeDX - 1 * s}" cy="${eyeY - 1.2 * s}" r="${1.2 * s}" fill="#fff"/>`;
    return `
      ${eyes}
      <ellipse cx="${cx - cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      <ellipse cx="${cx + cheekDX}" cy="${cheekY}" rx="${4 * s}" ry="${2.4 * s}" fill="#ff8fab" opacity="0.65"/>
      ${mouth}
    `;
  };

  const wrap = (bg, inner, vb = '0 0 100 100') =>
    `<svg viewBox="${vb}" class="cute-svg"><rect width="100" height="100" rx="22" fill="${bg}"/>${inner}</svg>`;

  const personSvg = (shirt, hair, style = 'short', bg = '#eef2ff', skin = '#ffe0bd', mood = 'happy') => {
    let hairEl = `<path d="M26 44 Q34 20 50 20 Q66 20 74 44 Q62 34 50 36 Q38 34 26 44 Z" fill="${hair}"/>`;
    if (style === 'pigtails') {
      hairEl += `<circle cx="22" cy="44" r="9" fill="${hair}"/><circle cx="78" cy="44" r="9" fill="${hair}"/>`;
    } else if (style === 'hijab') {
      hairEl = `<path d="M24 52 C22 24 78 24 76 52 L78 86 L22 86 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.2"/>`;
    } else if (style === 'glasses') {
      hairEl += `<circle cx="41" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/><circle cx="59" cy="49" r="7" fill="none" stroke="#3b2820" stroke-width="2"/>`;
    } else if (style === 'doctor') {
      hairEl = `<path d="M28 40 Q50 20 72 40 Z" fill="${hair}"/><rect x="34" y="14" width="32" height="16" rx="4" fill="#fff" stroke="#339af0" stroke-width="2"/><path d="M50 18 L50 26 M46 22 L54 22" stroke="#fa5252" stroke-width="3" stroke-linecap="round"/>`;
    } else if (style === 'gray') {
      hairEl = `<path d="M26 44 Q34 20 50 20 Q66 20 74 44 Q62 34 50 36 Q38 34 26 44 Z" fill="#adb5bd"/>`;
    }
    return wrap(
      bg,
      `<path d="M20 96 C20 70, 80 70, 80 96 Z" fill="${shirt}" stroke="#3b2820" stroke-width="2.4"/>
       ${hairEl}
       <circle cx="50" cy="50" r="22" fill="${skin}" stroke="#3b2820" stroke-width="2.4"/>
       ${style === 'glasses' ? `<circle cx="41" cy="49" r="6.5" fill="none" stroke="#3b2820" stroke-width="1.8"/><circle cx="59" cy="49" r="6.5" fill="none" stroke="#3b2820" stroke-width="1.8"/><line x1="47.5" y1="49" x2="52.5" y2="49" stroke="#3b2820" stroke-width="1.8"/>` : ''}
       ${kawaiiFace(50, 52, 0.78, mood)}`
    );
  };

  const icons = {
    // Characters
    kid_aisyah: () => personSvg('#40c057', '#3b2820', 'hijab', '#ebfbee'),
    kid_cici: () => personSvg('#ffd43b', '#3b2820', 'pigtails', '#fff9db'),
    kid_made: () => personSvg('#ff6b6b', '#3b2820', 'short', '#fff5f5'),
    kid_joshua: () => personSvg('#339af0', '#3b2820', 'short', '#e7f5ff', '#f3c69f'),
    kid_ujang: () => personSvg('#ff922b', '#3b2820', 'glasses', '#fff4e6'),
    mom_neneng: () => personSvg('#51cf66', '#2b2d42', 'short', '#ebfbee'),
    dad_ilham: () => personSvg('#4dabf7', '#2b2d42', 'short', '#e7f5ff'),
    doctor_nurse: () => personSvg('#ffffff', '#3b2820', 'doctor', '#e7f5ff'),
    grandpa: () => personSvg('#ffa94d', '#adb5bd', 'gray', '#fff4e6'),
    kimi_cat: () => wrap('#fff4e6', `
      <polygon points="24,42 28,16 46,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <polygon points="76,42 72,16 54,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="29" ry="26" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      ${kawaiiFace(50, 54, 0.78)}`),

    // UNIT 1: What delicious bakso! (Tastes & Foods)
    food_bakso: () => wrap('#fff5f5', `
      <path d="M16 48 L84 48 C82 76 68 84 50 84 C32 84 18 76 16 48 Z" fill="#fa5252" stroke="#c92a2a" stroke-width="2.5"/>
      <ellipse cx="50" cy="48" rx="34" ry="8" fill="#ffe8cc" stroke="#c92a2a" stroke-width="2"/>
      <circle cx="36" cy="44" r="9" fill="#a67c52" stroke="#5c3d2e" stroke-width="2"/>
      <circle cx="54" cy="41" r="10" fill="#b08968" stroke="#5c3d2e" stroke-width="2"/>
      <circle cx="67" cy="46" r="8" fill="#a67c52" stroke="#5c3d2e" stroke-width="2"/>
      <path d="M36 24 Q39 18 36 14 M50 22 Q53 16 50 12 M64 24 Q67 18 64 14" fill="none" stroke="#ff922b" stroke-width="2.5" stroke-linecap="round"/>
      ${kawaiiFace(50, 67, 0.55)}`),
    taste_sweet: () => wrap('#fff0f6', `
      <circle cx="50" cy="44" r="24" fill="#ff85c0" stroke="#c2255c" stroke-width="2.5"/>
      <path d="M34 40 Q50 24 66 40 Q50 56 34 40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>
      <rect x="47" y="68" width="6" height="22" rx="3" fill="#ffd8a8" stroke="#d97706" stroke-width="2"/>
      ${kawaiiFace(50, 44, 0.58)}`),
    taste_bitter: () => wrap('#ebfbee', `
      <ellipse cx="50" cy="52" rx="30" ry="18" transform="rotate(-18 50 52)" fill="#2f9e44" stroke="#1b5e20" stroke-width="2.5"/>
      <circle cx="34" cy="48" r="4" fill="#69db7c"/><circle cx="48" cy="42" r="4" fill="#69db7c"/>
      <circle cx="62" cy="46" r="4" fill="#69db7c"/><circle cx="54" cy="58" r="4" fill="#69db7c"/>
      ${kawaiiFace(50, 52, 0.55, 'sour')}`),
    taste_salty: () => wrap('#e7f5ff', `
      <rect x="30" y="34" width="40" height="50" rx="10" fill="#ffffff" stroke="#339af0" stroke-width="2.5"/>
      <rect x="34" y="20" width="32" height="14" rx="5" fill="#adb5bd" stroke="#495057" stroke-width="2.2"/>
      <circle cx="43" cy="26" r="1.5" fill="#334155"/><circle cx="50" cy="26" r="1.5" fill="#334155"/><circle cx="57" cy="26" r="1.5" fill="#334155"/>
      <text x="50" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#1864ab">SALT</text>`),
    taste_sour: () => wrap('#fff9db', `
      <ellipse cx="50" cy="52" rx="30" ry="24" fill="#ffd43b" stroke="#e67700" stroke-width="2.5"/>
      <circle cx="20" cy="52" r="5" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>
      <circle cx="80" cy="52" r="5" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>
      <path d="M52 28 Q62 14 72 22 Q64 32 52 28 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      ${kawaiiFace(50, 54, 0.65, 'sour')}`),
    food_lime: () => wrap('#ebfbee', `
      <circle cx="50" cy="54" r="28" fill="#51cf66" stroke="#2b8a3e" stroke-width="2.5"/>
      <circle cx="50" cy="54" r="20" fill="#d3f9d8"/>
      <line x1="50" y1="34" x2="50" y2="74" stroke="#51cf66" stroke-width="2"/>
      <line x1="30" y1="54" x2="70" y2="54" stroke="#51cf66" stroke-width="2"/>
      ${kawaiiFace(50, 56, 0.52, 'sour')}`),
    food_bitter_melon: () => wrap('#ebfbee', `
      <ellipse cx="50" cy="52" rx="32" ry="16" fill="#37b24d" stroke="#2b8a3e" stroke-width="2.5"/>
      <circle cx="30" cy="48" r="4" fill="#8ce99a"/><circle cx="44" cy="44" r="4" fill="#8ce99a"/>
      <circle cx="58" cy="46" r="4" fill="#8ce99a"/><circle cx="70" cy="52" r="4" fill="#8ce99a"/>
      <circle cx="42" cy="58" r="4" fill="#8ce99a"/><circle cx="56" cy="58" r="4" fill="#8ce99a"/>`),
    food_honey: () => wrap('#fff9db', `
      <rect x="26" y="34" width="48" height="48" rx="16" fill="#fcc419" stroke="#d97706" stroke-width="2.5"/>
      <rect x="32" y="22" width="36" height="12" rx="4" fill="#e67700" stroke="#78350f" stroke-width="2"/>
      <path d="M28 40 Q38 50 48 40 Q58 52 72 40" fill="none" stroke="#fff3bf" stroke-width="4" stroke-linecap="round"/>
      ${kawaiiFace(50, 62, 0.58)}`),
    food_coffee: () => wrap('#fff4e6', `
      <path d="M22 38 L70 38 L66 76 C65 82 58 84 46 84 C34 84 27 82 26 76 Z" fill="#fff" stroke="#5c3d2e" stroke-width="2.5"/>
      <path d="M70 44 C84 44 84 66 68 66" fill="none" stroke="#5c3d2e" stroke-width="4"/>
      <ellipse cx="46" cy="38" rx="24" ry="6" fill="#4a2c2a"/>
      <path d="M38 26 Q42 18 38 14 M52 26 Q56 18 52 14" fill="none" stroke="#adb5bd" stroke-width="2.5" stroke-linecap="round"/>`),
    food_mango: () => wrap('#fff9db', `
      <path d="M52 24 C74 26 80 56 64 76 C48 88 26 76 26 54 C26 34 38 22 52 24 Z" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      <path d="M50 24 Q62 12 72 20 Q60 28 50 24 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2"/>
      ${kawaiiFace(49, 56, 0.6)}`),
    food_cake: () => wrap('#fff0f6', `
      <rect x="20" y="44" width="60" height="38" rx="8" fill="#ffd8a8" stroke="#d97706" stroke-width="2.5"/>
      <path d="M20 48 Q30 60 40 48 Q50 60 60 48 Q70 60 80 48 L80 40 L20 40 Z" fill="#ff85c0" stroke="#c2255c" stroke-width="2"/>
      <circle cx="50" cy="32" r="7" fill="#fa5252" stroke="#c92a2a" stroke-width="2"/>
      ${kawaiiFace(50, 67, 0.52)}`),
    food_salt: () => wrap('#e7f5ff', `
      <polygon points="20,76 50,28 80,76" fill="#ffffff" stroke="#74c0fc" stroke-width="2.5"/>
      <circle cx="42" cy="56" r="2.5" fill="#74c0fc"/><circle cx="56" cy="60" r="2.5" fill="#74c0fc"/><circle cx="48" cy="46" r="2.5" fill="#74c0fc"/>
      ${kawaiiFace(50, 64, 0.5)}`),

    // UNIT 2: I want an ice cream cone (Quantifying Nouns)
    quant_ice_cream_cone: () => wrap('#fff0f6', `
      <polygon points="34,52 66,52 50,88" fill="#f59f00" stroke="#b45309" stroke-width="2.5"/>
      <line x1="40" y1="62" x2="60" y2="62" stroke="#b45309" stroke-width="1.8"/>
      <line x1="44" y1="72" x2="56" y2="72" stroke="#b45309" stroke-width="1.8"/>
      <circle cx="50" cy="38" r="19" fill="#ff85c0" stroke="#c2255c" stroke-width="2.5"/>
      <circle cx="50" cy="18" r="5" fill="#fa5252"/>
      ${kawaiiFace(50, 39, 0.52)}`),
    quant_water_bottle: () => wrap('#e7f5ff', `
      <rect x="42" y="14" width="16" height="10" rx="3" fill="#1864ab"/>
      <path d="M36 24 L64 24 L70 36 L70 82 C70 86 66 88 62 88 L38 88 C34 88 30 86 30 82 L30 36 Z" fill="#a5d8ff" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="30" y="46" width="40" height="22" fill="#4dabf7"/>
      ${kawaiiFace(50, 58, 0.52)}`),
    quant_bananas: () => wrap('#fff9db', `
      <path d="M22 68 Q40 80 72 48 Q74 36 64 36 Q46 58 22 68 Z" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>
      <path d="M26 56 Q44 68 74 36 Q74 24 64 24 Q48 46 26 56 Z" fill="#ffe066" stroke="#d97706" stroke-width="2.4"/>
      <rect x="64" y="20" width="10" height="12" rx="3" fill="#78350f"/>`),
    quant_chocolate_bar: () => wrap('#fff4e6', `
      <rect x="24" y="18" width="52" height="64" rx="8" fill="#6f4e37" stroke="#3b2820" stroke-width="2.5"/>
      <line x1="50" y1="18" x2="50" y2="82" stroke="#3b2820" stroke-width="2"/>
      <line x1="24" y1="40" x2="76" y2="40" stroke="#3b2820" stroke-width="2"/>
      <line x1="24" y1="60" x2="76" y2="60" stroke="#3b2820" stroke-width="2"/>
      <rect x="22" y="54" width="56" height="28" rx="6" fill="#fa5252" stroke="#c92a2a" stroke-width="2.2"/>
      ${kawaiiFace(50, 68, 0.5)}`),
    quant_bread_loaf: () => wrap('#fff9db', `
      <path d="M18 52 C18 30 82 30 82 52 L80 76 C80 80 76 82 72 82 L28 82 C24 82 20 80 20 76 Z" fill="#f08c00" stroke="#8f4f00" stroke-width="2.5"/>
      <path d="M28 50 C28 38 72 38 72 50 L72 78 L28 78 Z" fill="#ffe8cc"/>
      <line x1="36" y1="36" x2="42" y2="46" stroke="#8f4f00" stroke-width="2.2" stroke-linecap="round"/>
      <line x1="52" y1="34" x2="58" y2="44" stroke="#8f4f00" stroke-width="2.2" stroke-linecap="round"/>
      ${kawaiiFace(50, 64, 0.56)}`),
    quant_orange_juice: () => wrap('#fff4e6', `
      <polygon points="28,28 72,28 66,84 34,84" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <line x1="60" y1="12" x2="52" y2="34" stroke="#40c057" stroke-width="4" stroke-linecap="round"/>
      <circle cx="70" cy="28" r="11" fill="#ffd43b" stroke="#e67700" stroke-width="2"/>
      ${kawaiiFace(50, 58, 0.55)}`),
    quant_pizza_slice: () => wrap('#fff5f5', `
      <polygon points="50,18 82,78 18,78" fill="#ffd43b" stroke="#d97706" stroke-width="2.5"/>
      <rect x="16" y="72" width="68" height="10" rx="5" fill="#e67700" stroke="#8f4f00" stroke-width="2"/>
      <circle cx="50" cy="46" r="6" fill="#fa5252"/><circle cx="38" cy="62" r="6" fill="#fa5252"/><circle cx="62" cy="60" r="6" fill="#fa5252"/>`),
    quant_noodle_bowl: () => wrap('#fff9db', `
      <path d="M16 50 L84 50 C82 76 68 84 50 84 C32 84 18 76 16 50 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>
      <path d="M24 48 Q38 34 50 48 Q62 34 76 48" fill="none" stroke="#ffd43b" stroke-width="6" stroke-linecap="round"/>
      <line x1="56" y1="20" x2="82" y2="42" stroke="#8f4f00" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="62" y1="16" x2="86" y2="36" stroke="#8f4f00" stroke-width="3.5" stroke-linecap="round"/>`),

    // UNIT 3: How much is it? (Prices & Menu)
    price_sugar_kilo: () => wrap('#f3f0ff', `
      <rect x="22" y="28" width="56" height="56" rx="10" fill="#ffffff" stroke="#7950f2" stroke-width="2.5"/>
      <path d="M30 28 L38 18 L62 18 L70 28 Z" fill="#d0bfff" stroke="#7950f2" stroke-width="2.2"/>
      <text x="50" y="54" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#5f3dc4">1 KG</text>
      <text x="50" y="72" text-anchor="middle" font-family="Nunito,sans-serif" font-size="12" font-weight="800" fill="#3b2820">SUGAR</text>`),
    price_gado_gado: () => wrap('#ebfbee', `
      <ellipse cx="50" cy="60" rx="36" ry="20" fill="#fff" stroke="#40c057" stroke-width="2.5"/>
      <circle cx="36" cy="54" r="10" fill="#51cf66"/><circle cx="62" cy="54" r="10" fill="#69db7c"/>
      <ellipse cx="50" cy="58" rx="18" ry="10" fill="#c08457" stroke="#78350f" stroke-width="2"/>
      <circle cx="44" cy="46" r="7" fill="#fff" stroke="#d97706" stroke-width="2"/><circle cx="44" cy="46" r="3" fill="#ffd43b"/>`),
    price_rupiah: () => wrap('#ebfbee', `
      <rect x="14" y="28" width="72" height="44" rx="8" fill="#51cf66" stroke="#2b8a3e" stroke-width="2.5"/>
      <circle cx="50" cy="50" r="14" fill="#d3f9d8"/>
      <text x="50" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#2b8a3e">Rp</text>`),
    price_menu_board: () => wrap('#fff4e6', `
      <rect x="20" y="16" width="60" height="68" rx="8" fill="#334155" stroke="#d97706" stroke-width="3.5"/>
      <text x="50" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#ffd43b">MENU</text>
      <line x1="30" y1="46" x2="70" y2="46" stroke="#fff" stroke-width="2.5"/>
      <line x1="30" y1="58" x2="66" y2="58" stroke="#fff" stroke-width="2.5"/>
      <line x1="30" y1="70" x2="62" y2="70" stroke="#fff" stroke-width="2.5"/>`),
    price_iced_tea: () => wrap('#fff4e6', `
      <polygon points="30,28 70,28 64,84 36,84" fill="#d97706" stroke="#78350f" stroke-width="2.5"/>
      <rect x="38" y="38" width="10" height="10" rx="2" fill="#e7f5ff" opacity="0.85"/>
      <rect x="52" y="46" width="10" height="10" rx="2" fill="#e7f5ff" opacity="0.85"/>
      <line x1="60" y1="12" x2="54" y2="34" stroke="#ff6b6b" stroke-width="4" stroke-linecap="round"/>`),
    price_fried_rice: () => wrap('#fff9db', `
      <ellipse cx="50" cy="60" rx="36" ry="20" fill="#fff" stroke="#ff922b" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="26" ry="13" fill="#e67700"/>
      <ellipse cx="56" cy="48" rx="10" ry="7" fill="#fff" stroke="#adb5bd" stroke-width="1.5"/>
      <circle cx="56" cy="48" r="4" fill="#ffd43b"/>`),
    price_tag: () => wrap('#fff5f5', `
      <polygon points="22,38 56,20 82,46 48,80 22,54" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.5"/>
      <circle cx="34" cy="46" r="5" fill="#fff"/>
      <text x="54" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#fff">Rp</text>`),

    // UNIT 4: I've got a stomachache (Health Problems)
    health_stomachache: () => wrap('#fff5f5', `
      <circle cx="50" cy="30" r="14" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.2"/>
      <path d="M28 84 C28 50 72 50 72 84 Z" fill="#74c0fc" stroke="#1864ab" stroke-width="2.2"/>
      <circle cx="50" cy="68" r="12" fill="#ffa8a8" stroke="#fa5252" stroke-width="2" stroke-dasharray="3 2"/>
      <path d="M44 68 L50 62 L56 68 L50 74 Z" fill="#fa5252"/>
      ${kawaiiFace(50, 31, 0.45, 'sad')}`),
    health_sore_eyes: () => wrap('#fff0f6', `
      <ellipse cx="32" cy="50" rx="14" ry="10" fill="#fff" stroke="#fa5252" stroke-width="3"/>
      <circle cx="32" cy="50" r="5" fill="#3b2820"/>
      <ellipse cx="68" cy="50" rx="14" ry="10" fill="#fff" stroke="#fa5252" stroke-width="3"/>
      <circle cx="68" cy="50" r="5" fill="#3b2820"/>
      <path d="M22 34 L30 40 M78 34 L70 40" stroke="#fa5252" stroke-width="2.5" stroke-linecap="round"/>`),
    health_headache: () => wrap('#fff9db', `
      <circle cx="50" cy="56" r="24" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.4"/>
      <path d="M24 28 L34 36 M76 28 L66 36 M50 18 L50 28" stroke="#fa5252" stroke-width="3.5" stroke-linecap="round"/>
      ${kawaiiFace(50, 58, 0.72, 'sad')}`),
    health_toothache: () => wrap('#e7f5ff', `
      <path d="M32 30 C26 30 22 42 26 56 L32 78 C34 84 42 84 44 74 L50 62 L56 74 C58 84 66 84 68 78 L74 56 C78 42 74 30 68 30 C60 30 55 36 50 36 C45 36 40 30 32 30 Z" fill="#fff" stroke="#339af0" stroke-width="2.5"/>
      <path d="M62 24 L74 16 M74 34 L86 30" stroke="#fa5252" stroke-width="3" stroke-linecap="round"/>
      ${kawaiiFace(50, 50, 0.55, 'sad')}`),
    health_sore_throat: () => wrap('#fff4e6', `
      <circle cx="50" cy="36" r="18" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.2"/>
      <rect x="40" y="54" width="20" height="22" fill="#ffe0bd" stroke="#3b2820" stroke-width="2"/>
      <rect x="34" y="56" width="32" height="12" rx="6" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2"/>
      ${kawaiiFace(50, 38, 0.52, 'sad')}`),
    health_cold: () => wrap('#e3fafc', `
      <circle cx="50" cy="52" r="25" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.4"/>
      <circle cx="50" cy="56" r="6" fill="#ff6b6b"/>
      <path d="M54 62 Q64 76 58 82 Q52 76 54 62 Z" fill="#74c0fc"/>
      ${kawaiiFace(50, 48, 0.65, 'sad')}`),
    health_cough: () => wrap('#f3f0ff', `
      <circle cx="44" cy="52" r="24" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.4"/>
      <path d="M66 56 Q78 50 84 56 M66 64 Q78 64 86 70" fill="none" stroke="#7950f2" stroke-width="3" stroke-linecap="round"/>
      ${kawaiiFace(44, 52, 0.65, 'wow')}`),
    health_medicine: () => wrap('#ebfbee', `
      <rect x="26" y="34" width="48" height="48" rx="10" fill="#fff" stroke="#40c057" stroke-width="2.5"/>
      <rect x="34" y="20" width="32" height="14" rx="4" fill="#40c057"/>
      <path d="M50 46 L50 70 M38 58 L62 58" stroke="#fa5252" stroke-width="6" stroke-linecap="round"/>`),

    // UNIT 5: What a nice skirt! (Clothes)
    cloth_skirt: () => wrap('#fff0f6', `
      <rect x="32" y="24" width="36" height="10" rx="3" fill="#e64980" stroke="#a61e4d" stroke-width="2.2"/>
      <polygon points="32,34 68,34 80,80 20,80" fill="#ff85c0" stroke="#a61e4d" stroke-width="2.5"/>
      <line x1="42" y1="34" x2="36" y2="80" stroke="#a61e4d" stroke-width="1.8"/>
      <line x1="58" y1="34" x2="64" y2="80" stroke="#a61e4d" stroke-width="1.8"/>`),
    cloth_blouse: () => wrap('#f3f0ff', `
      <path d="M32 24 L20 38 L28 48 L34 42 L34 78 L66 78 L66 42 L72 48 L80 38 L68 24 L58 28 Q50 34 42 28 Z" fill="#d0bfff" stroke="#6741d9" stroke-width="2.5"/>
      <circle cx="50" cy="44" r="2.5" fill="#6741d9"/><circle cx="50" cy="56" r="2.5" fill="#6741d9"/><circle cx="50" cy="68" r="2.5" fill="#6741d9"/>`),
    cloth_shoes: () => wrap('#e7f5ff', `
      <path d="M16 66 C16 54 28 46 42 46 L56 54 L80 58 C86 60 86 72 80 74 L18 74 Z" fill="#339af0" stroke="#1864ab" stroke-width="2.5"/>
      <rect x="16" y="70" width="68" height="7" rx="3" fill="#fff" stroke="#1864ab" stroke-width="2"/>
      <line x1="44" y1="50" x2="50" y2="56" stroke="#fff" stroke-width="2.5"/>`),
    cloth_hat: () => wrap('#fff9db', `
      <path d="M26 56 C26 30 74 30 74 56 Z" fill="#ffd43b" stroke="#d97706" stroke-width="2.5"/>
      <ellipse cx="50" cy="58" rx="38" ry="10" fill="#fab005" stroke="#d97706" stroke-width="2.5"/>
      <rect x="28" y="48" width="44" height="7" fill="#fa5252"/>`),
    cloth_socks: () => wrap('#ebfbee', `
      <path d="M34 20 L56 20 L56 58 L72 68 C78 72 74 82 64 82 L42 74 C36 72 34 66 34 60 Z" fill="#51cf66" stroke="#2b8a3e" stroke-width="2.5"/>
      <line x1="34" y1="30" x2="56" y2="30" stroke="#fff" stroke-width="4"/>
      <line x1="34" y1="38" x2="56" y2="38" stroke="#ffd43b" stroke-width="4"/>`),
    cloth_trousers: () => wrap('#e7f5ff', `
      <path d="M28 20 L72 20 L76 84 L56 84 L50 48 L44 84 L24 84 Z" fill="#1c7ed6" stroke="#1864ab" stroke-width="2.5"/>
      <line x1="28" y1="30" x2="72" y2="30" stroke="#ffd43b" stroke-width="3"/>`),
    cloth_long_dress: () => wrap('#fff0f6', `
      <path d="M36 18 L64 18 L60 40 L76 84 L24 84 L40 40 Z" fill="#f06595" stroke="#a61e4d" stroke-width="2.5"/>
      <rect x="38" y="38" width="24" height="6" fill="#ffd43b"/>`),
    cloth_uniform: () => wrap('#fff5f5', `
      <path d="M30 20 L20 34 L28 42 L34 38 L34 56 L66 56 L66 38 L72 42 L80 34 L70 20 Z" fill="#ffffff" stroke="#495057" stroke-width="2.2"/>
      <polygon points="34,56 66,56 70,84 30,84" fill="#fa5252" stroke="#c92a2a" stroke-width="2.2"/>
      <polygon points="48,22 52,22 54,48 50,53 46,48" fill="#fa5252"/>`),
    cloth_shorts: () => wrap('#fff4e6', `
      <path d="M24 28 L76 28 L80 74 L56 74 L50 54 L44 74 L20 74 Z" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <line x1="24" y1="36" x2="76" y2="36" stroke="#fff" stroke-width="3"/>`),
    cloth_tie: () => wrap('#fff5f5', `
      <polygon points="40,18 60,18 56,30 44,30" fill="#fa5252" stroke="#c92a2a" stroke-width="2.2"/>
      <polygon points="44,30 56,30 62,72 50,86 38,72" fill="#fa5252" stroke="#c92a2a" stroke-width="2.4"/>
      <line x1="42" y1="46" x2="58" y2="46" stroke="#fff" stroke-width="3"/>
      <line x1="40" y1="60" x2="60" y2="60" stroke="#fff" stroke-width="3"/>`),
    cloth_tshirt: () => wrap('#e3fafc', `
      <path d="M32 22 L16 36 L26 48 L34 42 L34 80 L66 80 L66 42 L74 48 L84 36 L68 22 Q50 32 32 22 Z" fill="#22b8cf" stroke="#0b7285" stroke-width="2.5"/>
      <text x="50" y="60" text-anchor="middle" font-size="20">⭐</text>`),

    // UNIT 6: Parts of our body that work together
    body_hair: () => wrap('#fff9db', `
      <circle cx="50" cy="56" r="24" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.2"/>
      <path d="M22 52 C20 18 80 18 78 52 C70 36 58 34 50 38 C42 34 30 36 22 52 Z" fill="#3b2820"/>
      ${kawaiiFace(50, 58, 0.65)}`),
    body_eyes: () => wrap('#e7f5ff', `
      <ellipse cx="32" cy="50" rx="14" ry="11" fill="#fff" stroke="#3b2820" stroke-width="2.5"/>
      <circle cx="32" cy="50" r="6" fill="#1864ab"/><circle cx="30" cy="48" r="2" fill="#fff"/>
      <ellipse cx="68" cy="50" rx="14" ry="11" fill="#fff" stroke="#3b2820" stroke-width="2.5"/>
      <circle cx="68" cy="50" r="6" fill="#1864ab"/><circle cx="66" cy="48" r="2" fill="#fff"/>`),
    body_nose: () => wrap('#fff4e6', `
      <path d="M46 26 C44 46 34 54 36 66 C38 74 58 76 62 66 C64 58 56 54 54 26" fill="#ffe0bd" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <path d="M68 42 Q76 38 78 46 M70 54 Q80 50 82 58" fill="none" stroke="#ff85c0" stroke-width="2.5" stroke-linecap="round"/>`),
    body_ears_headset: () => wrap('#f3f0ff', `
      <path d="M24 54 C24 22 76 22 76 54" fill="none" stroke="#7950f2" stroke-width="6" stroke-linecap="round"/>
      <rect x="16" y="48" width="16" height="28" rx="8" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/>
      <rect x="68" y="48" width="16" height="28" rx="8" fill="#ff6b6b" stroke="#c92a2a" stroke-width="2.2"/>
      <text x="50" y="66" text-anchor="middle" font-size="24">🎵</text>`),
    body_mouth: () => wrap('#fff0f6', `
      <path d="M22 48 Q50 36 78 48 Q72 78 50 78 Q28 78 22 48 Z" fill="#fa5252" stroke="#a61e4d" stroke-width="2.5"/>
      <rect x="34" y="47" width="32" height="9" rx="3" fill="#fff"/>
      <ellipse cx="50" cy="70" rx="14" ry="6" fill="#ff85c0"/>`),
    body_hands: () => wrap('#fff9db', `
      <path d="M32 82 L32 48 C32 42 38 42 38 48 L38 30 C38 24 44 24 44 30 L44 24 C44 18 51 18 51 24 L51 28 C51 22 58 22 58 28 L58 46 C58 40 65 40 65 46 L65 70 C65 78 58 82 50 82 Z" fill="#ffe0bd" stroke="#d97706" stroke-width="2.5"/>`),
    body_feet: () => wrap('#ebfbee', `
      <ellipse cx="36" cy="58" rx="13" ry="24" fill="#ffe0bd" stroke="#d97706" stroke-width="2.4"/>
      <ellipse cx="64" cy="58" rx="13" ry="24" fill="#ffe0bd" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="30" cy="32" r="4" fill="#ffe0bd" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="40" cy="30" r="4.5" fill="#ffe0bd" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="60" cy="30" r="4.5" fill="#ffe0bd" stroke="#d97706" stroke-width="1.8"/>
      <circle cx="70" cy="32" r="4" fill="#ffe0bd" stroke="#d97706" stroke-width="1.8"/>`),
    body_chin_cheek: () => wrap('#fff0f6', `
      <circle cx="50" cy="48" r="28" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.4"/>
      <circle cx="32" cy="54" r="7" fill="#ff8fab" opacity="0.8"/>
      <circle cx="68" cy="54" r="7" fill="#ff8fab" opacity="0.8"/>
      <path d="M44 72 Q50 78 56 72" fill="none" stroke="#e64980" stroke-width="3" stroke-linecap="round"/>
      ${kawaiiFace(50, 48, 0.72)}`),
    sense_rose: () => wrap('#fff0f6', `
      <line x1="50" y1="50" x2="50" y2="86" stroke="#2f9e44" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="38" cy="70" rx="10" ry="5" transform="rotate(-25 38 70)" fill="#40c057"/>
      <ellipse cx="62" cy="72" rx="10" ry="5" transform="rotate(25 62 72)" fill="#40c057"/>
      <circle cx="50" cy="36" r="18" fill="#fa5252" stroke="#c92a2a" stroke-width="2.5"/>
      <path d="M40 34 Q50 24 60 34 Q50 44 40 34" fill="none" stroke="#ffc9c9" stroke-width="2.5"/>`),
    sense_music: () => wrap('#f3f0ff', `<text x="50" y="64" text-anchor="middle" font-size="48">🎧</text>`),

    // UNIT 7: How tall are you? (Adjectives)
    adj_tall_short: () => wrap('#fff9db', `
      <rect x="24" y="18" width="18" height="66" rx="9" fill="#ff922b" stroke="#d9480f" stroke-width="2.4"/>
      <rect x="58" y="52" width="18" height="32" rx="9" fill="#4dabf7" stroke="#1864ab" stroke-width="2.4"/>
      <text x="33" y="42" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">T</text>
      <text x="67" y="72" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">S</text>`),
    adj_big_small: () => wrap('#ebfbee', `
      <circle cx="36" cy="54" r="24" fill="#51cf66" stroke="#2b8a3e" stroke-width="2.5"/>
      <circle cx="76" cy="66" r="10" fill="#ffd43b" stroke="#d97706" stroke-width="2.5"/>
      ${kawaiiFace(36, 54, 0.6)}`),
    adj_fast_slow: () => wrap('#e7f5ff', `
      <path d="M16 36 L44 36 M12 48 L36 48" stroke="#ff922b" stroke-width="3.5" stroke-linecap="round"/>
      <text x="64" y="48" text-anchor="middle" font-size="30">🐆</text>
      <text x="48" y="82" text-anchor="middle" font-size="28">🐢</text>`),
    adj_old_young: () => wrap('#fff4e6', `
      <circle cx="32" cy="52" r="18" fill="#ffe0bd" stroke="#3b2820" stroke-width="2"/>
      <path d="M18 46 Q32 28 46 46 Z" fill="#adb5bd"/>
      <circle cx="68" cy="56" r="14" fill="#ffe0bd" stroke="#3b2820" stroke-width="2"/>
      <path d="M56 50 Q68 38 80 50 Z" fill="#3b2820"/>`),
    adj_new_old: () => wrap('#f3f0ff', `
      <rect x="18" y="24" width="30" height="52" rx="6" fill="#ffd43b" stroke="#d97706" stroke-width="2.2"/>
      <text x="33" y="52" text-anchor="middle" font-size="16">✨</text>
      <rect x="54" y="32" width="28" height="44" rx="6" fill="#ced4da" stroke="#495057" stroke-width="2.2"/>`),
    adj_expensive_cheap: () => wrap('#fff0f6', `
      <polygon points="50,18 78,42 50,82 22,42" fill="#74c0fc" stroke="#1864ab" stroke-width="2.5"/>
      <line x1="22" y1="42" x2="78" y2="42" stroke="#1864ab" stroke-width="2"/>
      <text x="50" y="38" text-anchor="middle" font-size="12" font-weight="800" fill="#1864ab">$$$</text>`),
    obj_new_shoes: () => wrap('#ebfbee', `
      <path d="M16 64 C16 52 28 44 44 44 L58 54 L82 58 C86 60 86 72 80 74 L18 74 Z" fill="#40c057" stroke="#2b8a3e" stroke-width="2.5"/>
      <text x="72" y="34" font-size="20">✨</text>`),
    obj_old_shoes: () => wrap('#f1f3f5', `
      <path d="M16 64 C16 52 28 44 44 44 L58 54 L82 58 C86 60 86 72 80 74 L18 74 Z" fill="#adb5bd" stroke="#495057" stroke-width="2.5"/>
      <path d="M36 56 L46 66 M46 56 L36 66" stroke="#495057" stroke-width="2"/>`),
    obj_expensive_bag: () => wrap('#fff0f6', `
      <rect x="24" y="34" width="52" height="46" rx="10" fill="#e64980" stroke="#a61e4d" stroke-width="2.5"/>
      <path d="M36 34 C36 16 64 16 64 34" fill="none" stroke="#ffd43b" stroke-width="4"/>
      <circle cx="50" cy="54" r="6" fill="#ffd43b"/>`),
    obj_cheap_pencil: () => wrap('#fff9db', `
      <rect x="24" y="42" width="44" height="16" rx="3" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>
      <polygon points="68,42 84,50 68,58" fill="#ffe8cc" stroke="#d97706" stroke-width="2"/>
      <polygon points="78,47 84,50 78,53" fill="#3b2820"/>
      <rect x="16" y="42" width="10" height="16" rx="3" fill="#ff85c0" stroke="#c2255c" stroke-width="2"/>`),

    // UNIT 8 & 9: Animals, Comparatives & Superlatives
    ani_giraffe: () => wrap('#fff9db', `
      <rect x="44" y="28" width="12" height="54" rx="5" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>
      <circle cx="50" cy="24" r="12" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>
      <line x1="44" y1="14" x2="42" y2="8" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <line x1="56" y1="14" x2="58" y2="8" stroke="#d97706" stroke-width="3" stroke-linecap="round"/>
      <circle cx="50" cy="46" r="3.5" fill="#b45309"/><circle cx="48" cy="60" r="3.5" fill="#b45309"/><circle cx="52" cy="72" r="3.5" fill="#b45309"/>
      ${kawaiiFace(50, 24, 0.42)}`),
    ani_deer: () => wrap('#fff4e6', `
      <path d="M36 28 L28 14 M32 22 L22 20 M64 28 L72 14 M68 22 L78 20" stroke="#8f4f00" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="50" cy="54" rx="22" ry="20" fill="#d99b66" stroke="#8f4f00" stroke-width="2.5"/>
      <circle cx="50" cy="60" r="4" fill="#3b2820"/>
      ${kawaiiFace(50, 50, 0.62)}`),
    ani_rabbit: () => wrap('#fff0f6', `
      <ellipse cx="38" cy="24" rx="7" ry="18" fill="#fff" stroke="#adb5bd" stroke-width="2.2"/>
      <ellipse cx="62" cy="24" rx="7" ry="18" fill="#fff" stroke="#adb5bd" stroke-width="2.2"/>
      <ellipse cx="38" cy="24" rx="3" ry="11" fill="#ffc9c9"/>
      <ellipse cx="62" cy="24" rx="3" ry="11" fill="#ffc9c9"/>
      <circle cx="50" cy="58" r="24" fill="#fff" stroke="#adb5bd" stroke-width="2.4"/>
      ${kawaiiFace(50, 58, 0.7)}`),
    ani_goat: () => wrap('#ebfbee', `
      <path d="M34 30 Q26 16 36 16 M66 30 Q74 16 64 16" fill="none" stroke="#868e96" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="50" cy="54" rx="24" ry="22" fill="#f8f9fa" stroke="#495057" stroke-width="2.5"/>
      <polygon points="44,76 56,76 50,86" fill="#ced4da" stroke="#495057" stroke-width="2"/>
      ${kawaiiFace(50, 52, 0.65)}`),
    ani_cheetah: () => wrap('#fff9db', `
      <circle cx="30" cy="32" r="9" fill="#fab005" stroke="#b45309" stroke-width="2.2"/>
      <circle cx="70" cy="32" r="9" fill="#fab005" stroke="#b45309" stroke-width="2.2"/>
      <circle cx="50" cy="54" r="26" fill="#ffd43b" stroke="#b45309" stroke-width="2.5"/>
      <circle cx="36" cy="40" r="2.5" fill="#3b2820"/><circle cx="64" cy="40" r="2.5" fill="#3b2820"/>
      <circle cx="50" cy="36" r="2.5" fill="#3b2820"/>
      ${kawaiiFace(50, 56, 0.7)}`),
    ani_turtle: () => wrap('#ebfbee', `
      <path d="M20 64 C20 34 80 34 80 64 Z" fill="#2f9e44" stroke="#1b5e20" stroke-width="2.5"/>
      <circle cx="80" cy="58" r="10" fill="#8ce99a" stroke="#2b8a3e" stroke-width="2.2"/>
      <rect x="26" y="64" width="12" height="12" rx="4" fill="#8ce99a" stroke="#2b8a3e" stroke-width="2"/>
      <rect x="60" y="64" width="12" height="12" rx="4" fill="#8ce99a" stroke="#2b8a3e" stroke-width="2"/>
      <circle cx="83" cy="56" r="2" fill="#3b2820"/>`),
    ani_elephant: () => wrap('#e7f5ff', `
      <ellipse cx="22" cy="50" rx="14" ry="20" fill="#adb5bd" stroke="#495057" stroke-width="2.4"/>
      <ellipse cx="78" cy="50" rx="14" ry="20" fill="#adb5bd" stroke="#495057" stroke-width="2.4"/>
      <circle cx="50" cy="50" r="25" fill="#ced4da" stroke="#495057" stroke-width="2.5"/>
      <path d="M46 58 Q46 82 60 80" fill="none" stroke="#adb5bd" stroke-width="9" stroke-linecap="round"/>
      ${kawaiiFace(50, 48, 0.65)}`),
    ani_cat: () => wrap('#fff4e6', `
      <polygon points="24,42 28,16 46,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <polygon points="76,42 72,16 54,30" fill="#ff922b" stroke="#d9480f" stroke-width="2.5"/>
      <ellipse cx="50" cy="56" rx="28" ry="24" fill="#ffa94d" stroke="#d9480f" stroke-width="2.5"/>
      ${kawaiiFace(50, 54, 0.72)}`),
    ani_horse: () => wrap('#fff4e6', `
      <ellipse cx="50" cy="54" rx="24" ry="26" fill="#a67c52" stroke="#5c3d2e" stroke-width="2.5"/>
      <polygon points="30,30 36,14 44,28" fill="#a67c52" stroke="#5c3d2e" stroke-width="2.2"/>
      <polygon points="70,30 64,14 56,28" fill="#a67c52" stroke="#5c3d2e" stroke-width="2.2"/>
      <ellipse cx="50" cy="64" rx="16" ry="12" fill="#e6ccb2"/>
      ${kawaiiFace(50, 48, 0.65)}`),
    ani_mouse: () => wrap('#f1f3f5', `
      <circle cx="28" cy="34" r="13" fill="#adb5bd" stroke="#495057" stroke-width="2.2"/>
      <circle cx="72" cy="34" r="13" fill="#adb5bd" stroke="#495057" stroke-width="2.2"/>
      <circle cx="28" cy="34" r="7" fill="#ffc9c9"/><circle cx="72" cy="34" r="7" fill="#ffc9c9"/>
      <circle cx="50" cy="58" r="22" fill="#dee2e6" stroke="#495057" stroke-width="2.4"/>
      ${kawaiiFace(50, 58, 0.62)}`),
    comp_taller: () => wrap('#fff9db', `
      <rect x="22" y="20" width="20" height="62" rx="6" fill="#ff922b" stroke="#d9480f" stroke-width="2.2"/>
      <rect x="58" y="48" width="20" height="34" rx="6" fill="#74c0fc" stroke="#1864ab" stroke-width="2.2"/>
      <text x="50" y="34" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#e8590c">&gt;</text>`),
    comp_bigger: () => wrap('#ebfbee', `
      <circle cx="34" cy="52" r="22" fill="#40c057" stroke="#2b8a3e" stroke-width="2.4"/>
      <circle cx="74" cy="60" r="12" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>`),
    comp_faster: () => wrap('#e7f5ff', `
      <path d="M18 42 L68 42 L56 28 M68 42 L56 56" fill="none" stroke="#ff6b6b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M26 68 L52 68" stroke="#74c0fc" stroke-width="4" stroke-linecap="round"/>`),
    sup_crown: () => wrap('#fff9db', `
      <polygon points="18,70 24,32 42,50 50,24 58,50 76,32 82,70" fill="#ffd43b" stroke="#e67700" stroke-width="2.5"/>
      <circle cx="50" cy="56" r="5" fill="#fa5252"/><circle cx="32" cy="58" r="4" fill="#339af0"/><circle cx="68" cy="58" r="4" fill="#40c057"/>`),
    sup_podium: () => wrap('#f3f0ff', `
      <rect x="14" y="54" width="22" height="30" rx="4" fill="#74c0fc" stroke="#1864ab" stroke-width="2"/>
      <rect x="39" y="36" width="22" height="48" rx="4" fill="#ffd43b" stroke="#d97706" stroke-width="2.4"/>
      <rect x="64" y="62" width="22" height="22" rx="4" fill="#ffa8a8" stroke="#c92a2a" stroke-width="2"/>
      <text x="50" y="64" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#78350f">1</text>
      <text x="50" y="28" text-anchor="middle" font-size="18">🏆</text>`),

    // UNIT 10: I like playing "balap karung" (Dates, Months & Celebrations)
    cal_month: () => wrap('#fff5f5', `
      <rect x="18" y="24" width="64" height="58" rx="10" fill="#fff" stroke="#fa5252" stroke-width="2.5"/>
      <rect x="18" y="24" width="64" height="18" rx="8" fill="#fa5252"/>
      <circle cx="34" cy="22" r="4" fill="#495057"/><circle cx="66" cy="22" r="4" fill="#495057"/>
      <text x="50" y="68" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#c92a2a">OCT</text>`),
    cal_august17: () => wrap('#fff5f5', `
      <rect x="18" y="22" width="64" height="60" rx="10" fill="#fff" stroke="#e03131" stroke-width="2.5"/>
      <rect x="18" y="22" width="64" height="20" rx="8" fill="#e03131"/>
      <text x="50" y="36" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#fff">AUGUST</text>
      <text x="50" y="69" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="24" font-weight="700" fill="#e03131">17th</text>`),
    game_balap_karung: () => wrap('#fff4e6', `
      <circle cx="50" cy="26" r="13" fill="#ffe0bd" stroke="#3b2820" stroke-width="2.2"/>
      <path d="M30 46 L70 46 L74 84 L26 84 Z" fill="#d99b66" stroke="#78350f" stroke-width="2.5"/>
      <path d="M34 40 L66 40" stroke="#fa5252" stroke-width="4" stroke-linecap="round"/>
      <text x="50" y="70" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="11" font-weight="700" fill="#78350f">17 AUG</text>
      ${kawaiiFace(50, 27, 0.45)}`),
    cal_flag: () => wrap('#e7f5ff', `
      <line x1="26" y1="16" x2="26" y2="86" stroke="#495057" stroke-width="4" stroke-linecap="round"/>
      <rect x="28" y="20" width="52" height="18" fill="#e03131"/>
      <rect x="28" y="38" width="52" height="18" fill="#ffffff" stroke="#dee2e6" stroke-width="1"/>`),

    // Dynamic Badges
    priceBadge: (label, bg = '#40c057') => wrap(bg, `
      <rect x="12" y="26" width="76" height="48" rx="14" fill="#fff" opacity="0.22"/>
      <text x="50" y="47" text-anchor="middle" font-family="Nunito,sans-serif" font-size="13" font-weight="800" fill="#fff">Rp</text>
      <text x="50" y="67" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="20" font-weight="700" fill="#fff">${label}</text>`),
    dateBadge: (monthShort, dayText, bg = '#fa5252') => wrap('#ffffff', `
      <rect x="12" y="14" width="76" height="72" rx="14" fill="#fff" stroke="${bg}" stroke-width="3"/>
      <rect x="12" y="14" width="76" height="24" rx="10" fill="${bg}"/>
      <text x="50" y="31" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#fff">${monthShort}</text>
      <text x="50" y="68" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="25" font-weight="700" fill="#2b2d42">${dayText}</text>`),
    numberBadge: (num, bg = '#339af0') => wrap(bg, `
      <circle cx="50" cy="50" r="34" fill="#fff" opacity="0.25"/>
      <text x="50" y="64" text-anchor="middle" font-family="Fredoka, Comic Sans MS, sans-serif" font-size="32" font-weight="700" fill="#fff">${num}</text>`)
  };

  function get(name, ...args) {
    if (icons[name]) return icons[name](...args);
    return icons.kimi_cat();
  }

  function getCover() {
    return `
      <svg viewBox="0 0 800 450" class="cover-img" style="background:linear-gradient(135deg,#a5d8ff 0%,#fff3bf 52%,#ffc9c9 100%);">
        <circle cx="96" cy="80" r="44" fill="#ffd43b" opacity="0.95"/>
        <ellipse cx="225" cy="72" rx="52" ry="20" fill="#fff" opacity="0.85"/>
        <ellipse cx="645" cy="84" rx="64" ry="24" fill="#fff" opacity="0.85"/>
        <!-- Festive Indonesian Flags -->
        <path d="M0 40 Q400 95 800 40" fill="none" stroke="#e03131" stroke-width="3" stroke-dasharray="6 4"/>
        <polygon points="150,58 176,62 162,84" fill="#e03131"/>
        <polygon points="210,66 236,70 222,92" fill="#ffffff" stroke="#dee2e6" stroke-width="1.5"/>
        <polygon points="580,68 606,64 594,88" fill="#e03131"/>
        <polygon points="640,60 666,56 654,80" fill="#ffffff" stroke="#dee2e6" stroke-width="1.5"/>
        <!-- Green Ground -->
        <rect x="0" y="332" width="800" height="118" fill="#51cf66"/>
        <!-- Tall Giraffe on Right -->
        <rect x="650" y="180" width="26" height="158" rx="10" fill="#ffd43b" stroke="#d97706" stroke-width="4"/>
        <circle cx="663" cy="170" r="24" fill="#ffd43b" stroke="#d97706" stroke-width="4"/>
        <circle cx="656" cy="166" r="3.5" fill="#3b2820"/><circle cx="670" cy="166" r="3.5" fill="#3b2820"/>
        <path d="M656 176 Q663 182 670 176" fill="none" stroke="#3b2820" stroke-width="3" stroke-linecap="round"/>
        <circle cx="663" cy="224" r="6" fill="#d97706"/><circle cx="658" cy="260" r="6" fill="#d97706"/><circle cx="668" cy="296" r="6" fill="#d97706"/>
        <!-- Cute Elephant on Left -->
        <ellipse cx="105" cy="282" rx="28" ry="38" fill="#adb5bd" stroke="#495057" stroke-width="3.5"/>
        <ellipse cx="195" cy="282" rx="28" ry="38" fill="#adb5bd" stroke="#495057" stroke-width="3.5"/>
        <circle cx="150" cy="282" r="46" fill="#ced4da" stroke="#495057" stroke-width="4"/>
        <path d="M144 298 Q144 334 172 330" fill="none" stroke="#adb5bd" stroke-width="14" stroke-linecap="round"/>
        <circle cx="136" cy="276" r="4" fill="#3b2820"/><circle cx="164" cy="276" r="4" fill="#3b2820"/>
        <!-- Delicious Bakso Bowl & Ice Cream Cone -->
        <g transform="translate(275,248)">
          <path d="M12 46 L108 46 C104 82 86 92 60 92 C34 92 16 82 12 46 Z" fill="#fa5252" stroke="#c92a2a" stroke-width="3.5"/>
          <circle cx="42" cy="40" r="13" fill="#a67c52" stroke="#5c3d2e" stroke-width="2.5"/>
          <circle cx="64" cy="36" r="14" fill="#b08968" stroke="#5c3d2e" stroke-width="2.5"/>
          <circle cx="84" cy="42" r="12" fill="#a67c52" stroke="#5c3d2e" stroke-width="2.5"/>
        </g>
        <g transform="translate(435,230)">
          <polygon points="34,58 76,58 55,108" fill="#f59f00" stroke="#b45309" stroke-width="3.5"/>
          <circle cx="55" cy="40" r="24" fill="#ff85c0" stroke="#c2255c" stroke-width="3.5"/>
          <circle cx="55" cy="14" r="6" fill="#fa5252"/>
        </g>
        <!-- Title Ribbon -->
        <rect x="135" y="106" width="530" height="90" rx="24" fill="#ffffff" stroke="#ff6b6b" stroke-width="5"/>
        <text x="400" y="146" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="30" font-weight="700" fill="#e03131">My Next Words • Grade 5</text>
        <text x="400" y="178" text-anchor="middle" font-family="Nunito, sans-serif" font-size="17" font-weight="800" fill="#1864ab">Kurikulum Merdeka • Fase C (10 Unit Semester 1 &amp; 2)</text>
      </svg>
    `;
  }

  return { get, getCover };
})();
