// Componente común: grupo de avatares SVG que saltan al hacer clic
(() => {
  const color = (v, def) => /^#[0-9a-f]{3,8}$/i.test(v) ? v : def;
  const trazo = (d, c, w) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const forma = (d, c) => `<path d="${d}" fill="${c}"/>`;
  const rosa = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#8e1230"/>` +
    trazo(`M${x - 2} ${y}q2-3 4 0q-2 3-3 1`, '#d9486a', 1);

  // Perrito sentado, de pelo blanco y suéter
  function dibujarPerrito(p) {
    const pelaje = color(p.pelaje, '#f4f1ea'), sueter = p.sinSueter ? pelaje : color(p.sueter, '#cf8f9d');
    const oval = (x, y, rx, ry, c) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
    const borde = '#cbc5ba';
    let s = oval(83, 174, 22, 15, pelaje) + forma('M50 189q0-12 14-10h30v10Z', pelaje);
    s += forma('M34 132Q58 112 80 134Q106 152 100 172Q70 182 40 170Z', sueter);
    const rizos = (puntos) => puntos.map(([x, y]) => trazo(`M${x - 3} ${y}q3-5 6 0q-1 4-4 2`, '#b9a58a', 1.2)).join('');
    if (p.sinSueter) s += rizos([[48,142],[62,138],[76,146],[88,158],[56,156],[70,164],[82,172],[94,170],[52,166]]);
    else {
    s += trazo('M46 152Q70 146 99 164', '#1b1b20', 14) + trazo('M46 144Q72 137 100 156M45 161Q68 156 96 173', '#d6337a', 2.5);
    s += trazo('M62 152h14M69 145v14M64 147l10 10M74 147l-10 10', '#fff', 1.6);
    }
    s += trazo('M45 160v24M64 166v18', borde, 12) + trazo('M45 160v24M64 166v18', pelaje, 10);
    s += oval(43, 186, 8, 4.5, pelaje) + oval(65, 186, 8, 4.5, pelaje);
    s += trazo('M36 128Q52 138 68 128', sueter, 11);
    s += oval(50, 100, 27, 27, pelaje);
    s += oval(22, 112, 11, 24, '#ebe4d3') + oval(78, 112, 11, 24, '#ebe4d3');
    s += oval(50, 114, 15, 11, '#fff');
    s += `<circle cx="39" cy="99" r="5" fill="#1c1a1f"/><circle cx="61" cy="99" r="5" fill="#1c1a1f"/>`;
    s += `<circle cx="40.5" cy="97.5" r="1.5" fill="#fff"/><circle cx="62.5" cy="97.5" r="1.5" fill="#fff"/>`;
    if (p.sinSueter || p.rizado) s += rizos([[38,80],[50,76],[62,81],[22,108],[20,122],[78,108],[80,122],[46,86],[56,86]]) + trazo('M38 116q-6 8-2 12M62 116q6 8 2 12', '#d8c9ae', 4);
    s += oval(50, 110, 6, 4.5, '#3a3234') + trazo('M50 114v5M43 119q7 5 14 0', '#3a3234', 2);
    return `<svg viewBox="0 -22 120 214" aria-hidden="true">${s}</svg>`;
  }

  function dibujar(p) {
    if (p.tipo === 'perrito') return dibujarPerrito(p);
    const piel = color(p.piel, '#d9a074'), pelo = color(p.pelo, '#1d1412'),
          ropa = color(p.ropa, '#4f7cff'), pantalon = color(p.pantalon, '#2b2f45'),
          zapatos = color(p.zapatos, '#111111');
    const largo = p.peinado === 'largo';
    let s = '';

    if (p.capa) s += forma('M34 96Q60 88 86 96L104 180Q60 192 14 184Z', '#ee8632');
    if (largo) s += forma('M29 56Q22 12 60 14Q98 12 91 56L96 122Q80 128 74 108H46Q40 128 24 122Z', pelo);

    if (largo && p.puntas) s += forma('M30 66L24 122Q34 127 43 116L44 80ZM90 66L96 122Q86 127 77 116L76 80Z', color(p.puntas, '#c9a064'));
    if (p.peinado === 'recogido') s += `<circle cx="60" cy="28" r="17" fill="${pelo}"/>`;

    // piernas y zapatos
    if (p.corto) s += forma('M45 150h11v30H45zM64 150h11v30H64z', piel) + forma('M42 138h36l1 24H63l-3-12-3 12H41Z', pantalon);
    else s += forma('M43 138h34l-1 42H63l-3-28-3 28H44Z', pantalon);
    s += forma('M38 189q0-11 19-10v10ZM63 189v-10q19-1 19 10Z', zapatos);

    // brazos y torso
    const manga = p.abrigo || p.capa ? ropa : piel;
    s += trazo('M40 104Q28 122 31 143', manga, 9) + trazo('M80 104Q92 122 89 143', manga, 9);
    s += `<circle cx="31" cy="146" r="5" fill="${piel}"/><circle cx="89" cy="146" r="5" fill="${piel}"/>`;
    if (!p.abrigo && !p.capa && !p.tirantes) s += trazo('M41 103L34 119', ropa, 12) + trazo('M79 103L86 119', ropa, 12);
    s += forma('M52 80h16v20H52Z', piel);
    if (p.tirantes) s += forma('M42 98Q60 94 78 98L76 143H44Z', piel) + forma('M44 108Q60 116 76 108V143H44Z', ropa) + trazo('M48 110L50 96M72 110L70 96', ropa, 3);
    else s += forma('M39 101Q60 90 81 101L77 143H43Z', ropa);

    // prendas
    if (p.abrigo) {
      s += forma('M52 96h16L63 150H57Z', '#f7f4ee');
      s += forma('M43 100L57 104 55 143 36 172Z', ropa) + forma('M77 100L63 104 65 143 86 176Z', ropa);
      s += trazo('M55 143L36 172M65 143L86 176', '#e8c14a', 2);
    }
    if (p.capa) {
      s += forma('M42 99Q50 95 54 97L34 178 17 183Z', '#f7973f');
      s += forma('M43 136h34v9H43Z', '#f7973f') + trazo('M60 99v26M56 101l-2 20', '#000', 1.2) + rosa(78, 106);
    }
    if (p.chaqueta) {
      const c = color(p.chaqueta, '#3d4148');
      s += forma('M39 101L53 96 55 145H41Z', c) + forma('M81 101L67 96 65 145H79Z', c);
      s += trazo('M40 104Q28 122 31 140', c, 10) + trazo('M80 104Q92 122 89 140', c, 10);
    }
    if (p.polo) s += forma('M48 96L60 106 55 111ZM72 96L60 106 65 111Z', color(p.polo, '#1d2a44')) + trazo('M60 108v14', color(p.polo, '#1d2a44'), 1.5);
    if (p.estampado) s += [[47,108],[56,122],[70,111],[66,133],[50,135],[73,126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#e8e8e8"/>`).join('');
    if (p.mangas) {
      const m = color(p.mangas, '#f5f5f5');
      s += trazo('M40 104Q28 122 31 140', m, 10) + trazo('M80 104Q92 122 89 140', m, 10);
    }
    if (p.arnes) {
      s += trazo('M43 142H77', '#2a2a2e', 5) + trazo('M50 143L44 162H57M70 143L76 162H63', '#3a3a40', 3);
      s += '<rect x="56" y="139" width="8" height="6" rx="1" fill="#e8722c"/>' + trazo('M42 185h11M67 185h11', '#a8c83c', 3);
    }
    if (p.manchas) s += [[47,108],[56,120],[70,110],[65,130],[50,136],[73,124],[60,104]].map(([x, y]) => trazo(`M${x - 2} ${y}q2-3 4 0m-3 3h3`, '#111', 1.6)).join('');
    if (p.franja) s += forma('M42 122H78L77 143H43Z', color(p.franja, '#9a9a9a'));
    if (p.ombligo) s += forma('M43.5 127H76.5L77 137H43Z', piel);
    if (p.peluche) s += trazo('M41 101Q50 94 54 103M79 101Q70 94 66 103', color(p.peluche, '#6e5326'), 9);
    if (p.capota) s += trazo('M45 99Q60 112 75 99', '#2c2c34', 7) + trazo('M55 108v16M65 108v16', '#55555f', 1.5);
    if (p.corbata) s += forma('M57 99h6l2 26-5 6-5-6Z', color(p.corbata, '#6b2a6e'));
    if (p.estola) s += trazo('M49 98L48 140M71 98L72 140', '#b89a4a', 9) + trazo('M49 98L48 140M71 98L72 140', '#fbf3da', 6.5);
    if (p.bufanda) s += trazo('M49 94Q60 106 72 93', '#e0a526', 10) + trazo('M54 100L50 138', '#e0a526', 10) + trazo('M47 138v8M51 139v8', '#e0a526', 2);
    if (p.texto) s += `<text x="60" y="117" text-anchor="middle" font-size="7" font-weight="bold" font-family="sans-serif" fill="#1d2340">NEW YORK</text>`;
    if (p.canguro) s += trazo('M45 137L75 141', '#15151a', 9);
    if (p.collar === 'colores') s += trazo('M49 98Q60 113 71 98', '#c92a6a', 3) + trazo('M50 101Q60 119 70 101', '#5b3fa8', 3) + trazo('M51 104Q60 124 69 104', '#2bb5b0', 3);
    if (p.collar === 'oro') s += trazo('M51 96Q60 108 69 96', '#e8c14a', 1.8);
    if (p.bolso) s += trazo('M44 100L34 140', '#c9c9c9', 1.5) + forma('M26 136h16l-2 18H28Z', '#15151a');
    if (p.tatuaje) s += trazo('M84 108q6 3 1 7t2 8', '#2f4a4a', 2);
    if (p.reloj) s += trazo('M85 138h9', '#111', 5);

    // cabeza
    // gordito: ensancha el cuerpo (no la cabeza) y añade barriga
    if (p.gordito) s = `<g transform="translate(60 0) scale(1.4 1) translate(-60 0)">${s}<ellipse cx="60" cy="128" rx="20" ry="19" fill="${ropa}"/></g>`;

    // orejas (antes de la cabeza, para que asomen a los lados)
    [30, 90].forEach(x => {
      s += `<ellipse cx="${x}" cy="59" rx="6.5" ry="8.5" fill="${piel}"/>` +
        trazo(`M${x < 60 ? 29 : 91} 55q${x < 60 ? -5 : 5} 4 0 8`, 'rgba(90,40,20,.35)', 1.5);
    });
    s += `<circle cx="60" cy="56" r="30" fill="${piel}"/>`;
    if (p.peinado !== 'calvo') s += largo ? forma('M30 58Q26 22 60 24Q94 22 90 58Q78 34 62 28Q52 44 30 58Z', pelo)
      : forma('M30 52Q24 24 46 24L50 17 56 23 64 16 68 23Q96 22 90 52Q82 34 60 38Q38 36 30 52Z', pelo);
    s += `<circle cx="49" cy="57" r="3.2" fill="#222"/><circle cx="71" cy="57" r="3.2" fill="#222"/>`;
    s += forma('M49 68Q60 84 71 68Z', '#fff') + trazo('M49 68Q60 84 71 68Z', '#8a3b3b', 2);
    if (p.candado) s += trazo('M60 64Q49 62 46 72Q45 85 60 85Q75 85 74 72Q71 62 60 64Z', pelo, 3.6);
    if (p.perilla) s += trazo('M52 80Q60 86 68 80', pelo, 5);
    if (p.gafas) {
      const marco = p.gafas === 'claras' ? '#b98d6a' : '#222';
      s += `<g fill="rgba(150,180,220,.2)" stroke="${marco}" stroke-width="2.3"><rect x="39" y="49" width="19" height="15" rx="6"/><rect x="62" y="49" width="19" height="15" rx="6"/></g>` + trazo('M58 55h4M39 55L31 57M81 55L89 57', marco, 2);
    }
    if (p.tiara) s += forma('M39 29L43 15 50 24 60 8 70 24 77 15 81 29Q60 20 39 29Z', '#e9eef7') + '<circle cx="60" cy="18" r="2.5" fill="#8fd3ff"/>';
    if (p.zorro) {
      s += forma('M32 24L30-18 52 8ZM88 24L90-18 68 8Z', '#fff');
      s += forma('M36 14L34-9 46 8ZM84 14L86-9 74 8Z', '#e8a57c');
      s += forma('M26 32L38 6 60 0 82 6 94 32 76 42 60 46 44 42Z', '#e8a57c');
      s += forma('M26 32L48 24 60 30 72 24 94 32 76 42 60 46 44 42Z', '#fff');
      s += forma('M40 20l10 2-6 4ZM80 20l-10 2 6 4ZM55 41h10l-5 6Z', '#222');
    }
    if (p.gorra) {
      const g = color(p.gorra, '#6b2430');
      s += forma('M30 42Q32 12 60 14Q88 12 90 42Q60 32 30 42Z', g) + forma('M34 39Q60 30 86 39L82 45Q60 37 38 45Z', g);
    }
    if (p.aro) s += '<ellipse cx="60" cy="6" rx="26" ry="7" fill="none" stroke="#f2b705" stroke-width="5"/><ellipse cx="60" cy="6" rx="26" ry="7" fill="none" stroke="#fff3b0" stroke-width="1.5"/>';
    if (p.falda) s += forma('M45 137h30L88 166Q60 173 32 166Z', color(p.falda, '#f2b8d0'));
    if (p.mono) {
      s += forma('M60 27Q34 4 32 22Q32 42 60 31ZM60 27Q86 4 88 22Q88 42 60 31Z', '#ee6fa8') + '<circle cx="60" cy="28" r="6" fill="#d9528d"/>';
      s += [[40, 20], [46, 31], [80, 20], [74, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff"/>`).join('');
    }
    if (p.crespos) {
      s += [[33,46],[34,34],[42,26],[52,22],[63,21],[74,24],[82,31],[87,42],[43,36],[55,32],[68,32],[78,39]]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${pelo}"/>` + trazo(`M${x - 3} ${y}q3-5 6 0q-1 4-4 2`, 'rgba(255,255,255,.3)', 1.3)).join('');
    }
    if (p.andadera) {
      s += trazo('M32 143L24 188M88 143L96 188', '#8d949c', 4) + trazo('M32 143H88', '#c5cbd2', 5) + trazo('M29 162H91', '#d6362f', 5);
    }
    const alto = Number(p.alto) || 1;
    return `<svg viewBox="0 -22 120 214" aria-hidden="true"><g transform="translate(60 189) scale(${alto}) translate(-60 -189)">${s}</g></svg>`;
  }

  window.crearAvatares = (personas) => {
    const grupo = document.createElement('div');
    grupo.className = 'avatares';
    personas.forEach((p, i) => {
      const b = document.createElement('button');
      b.className = 'avatar';
      b.setAttribute('aria-label', 'Hacer saltar a ' + (p.nuevoNombre || p.nombre || 'la persona ' + (i + 1)));
      b.innerHTML = dibujar(p);
      if (p.nombre) {
        const nombre = document.createElement('span');
        nombre.textContent = p.nombre;
        if (p.nuevoNombre) { // nombre tachado y el nuevo debajo
          nombre.textContent = '';
          const tachado = document.createElement('s'), nuevo = document.createElement('span');
          tachado.textContent = p.nombre;
          nuevo.textContent = p.nuevoNombre;
          nombre.append(tachado, document.createElement('br'), nuevo);
        }
        b.append(nombre);
      }
      b.onclick = () => {
        b.classList.remove('salta');
        void b.offsetWidth; // reinicia la animación
        b.classList.add('salta');
      };
      b.addEventListener('animationend', () => b.classList.remove('salta'));
      grupo.append(b);
    });
    return grupo;
  };

  // Quienes envían: aparecen en la portada de todas las páginas
  window.REMITENTES = [
    { nombre: 'Edwin', piel: '#c98e68', ropa: '#a4a5a9', mangas: '#a4a5a9', pantalon: '#3a3b40', gafas: true, perilla: true },
    { nombre: 'Paula', piel: '#dfa985', ropa: '#3b2620', mangas: '#3b2620', pantalon: '#1f2b47', zapatos: '#1b1b20', peinado: 'largo', collar: 'oro', reloj: true, alto: 0.97 }
  ];

  // Globos dorados con el número 2027 (el 7 es el gigante)
  const globoNumero = (d, w) => ['#9a7410', '#e0b21c', '#fff0a6'].map((c, i) =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${[w + 3, w, w / 5][i]}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  window.GLOBOS_2027 = `<svg class="globos" viewBox="0 0 190 190" aria-label="2027" role="img">
    ${globoNumero('M12 128q2-14 15-12q14 3 6 16L13 160h24', 11)}
    ${globoNumero('M63 116c-19 0-19 44 0 44s19-44 0-44Z', 11)}
    ${globoNumero('M88 128q2-14 15-12q14 3 6 16L89 160h24', 11)}
    ${globoNumero('M106 40V30L172 26L136 170', 24)}
  </svg>`;

  // Fondos disponibles para el grupo de cada página
  window.FONDOS = {
    fiesta: `<svg class="fondo" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M30 62q-8 14 2 26t-2 26" fill="none" stroke="#9a8378" stroke-width="1"/><ellipse cx="30" cy="40" rx="18" ry="23" fill="#f3a6b8"/><path d="M290 62q-8 14 2 26t-2 26" fill="none" stroke="#9a8378" stroke-width="1"/><ellipse cx="290" cy="40" rx="18" ry="23" fill="#f3a6b8"/><circle cx="70" cy="38" r="4" fill="#f3a6b8"/><circle cx="88" cy="24" r="4" fill="#f3a6b8"/><circle cx="110" cy="14" r="4" fill="#f3a6b8"/><circle cx="135" cy="8" r="4" fill="#f3a6b8"/><circle cx="160" cy="6" r="4" fill="#f3a6b8"/><circle cx="185" cy="8" r="4" fill="#f3a6b8"/><circle cx="210" cy="14" r="4" fill="#f3a6b8"/><circle cx="232" cy="24" r="4" fill="#f3a6b8"/><circle cx="250" cy="38" r="4" fill="#f3a6b8"/>
      <text x="160" y="62" text-anchor="middle" font-family="cursive" font-size="44" font-weight="bold" fill="#b0643f">2027</text>
    </svg>`,
    escalada: `<svg class="fondo" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <rect width="320" height="170" rx="14" fill="#f2c318"/>
      <path d="M0 62h320v10H0Z" fill="#d6362f"/><path d="M62 0h18l90 170h-18ZM190 170l130-78v18l-100 60Z" fill="#3558a8"/>
      <ellipse cx="30" cy="30" rx="7" ry="5" fill="#8e2f6e" transform="rotate(-15 30 30)"/><ellipse cx="55" cy="95" rx="7" ry="5" fill="#e8722c" transform="rotate(-20 55 95)"/><ellipse cx="80" cy="45" rx="7" ry="5" fill="#2f9e55" transform="rotate(-25 80 45)"/><ellipse cx="105" cy="120" rx="7" ry="5" fill="#fff" transform="rotate(-30 105 120)"/><ellipse cx="125" cy="25" rx="7" ry="5" fill="#c02b4a" transform="rotate(20 125 25)"/><ellipse cx="150" cy="80" rx="7" ry="5" fill="#e8722c" transform="rotate(15 150 80)"/><ellipse cx="178" cy="40" rx="7" ry="5" fill="#8e2f6e" transform="rotate(31 178 40)"/><ellipse cx="205" cy="110" rx="7" ry="5" fill="#2f9e55" transform="rotate(40 205 110)"/><ellipse cx="232" cy="28" rx="7" ry="5" fill="#222" transform="rotate(-41 232 28)"/><ellipse cx="255" cy="88" rx="7" ry="5" fill="#c02b4a" transform="rotate(30 255 88)"/><ellipse cx="282" cy="50" rx="7" ry="5" fill="#fff" transform="rotate(39 282 50)"/><ellipse cx="296" cy="120" rx="7" ry="5" fill="#8e2f6e" transform="rotate(-43 296 120)"/><ellipse cx="40" cy="135" rx="7" ry="5" fill="#2f9e55" transform="rotate(-35 40 135)"/><ellipse cx="250" cy="140" rx="7" ry="5" fill="#222" transform="rotate(-5 250 140)"/>
    </svg>`,
    campo: `<svg class="fondo" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <path d="M0 24L160 2 320 24v12L160 14 0 36Z" fill="#c9a26a"/><path d="M22 30h10v140H22ZM288 30h10v140h-10Z" fill="#c9a26a"/>
      <ellipse cx="75" cy="92" rx="16" ry="10" fill="#8fb573"/><ellipse cx="95" cy="78" rx="16" ry="10" fill="#6f9c5a"/><ellipse cx="115" cy="95" rx="16" ry="10" fill="#8fb573"/><ellipse cx="205" cy="90" rx="16" ry="10" fill="#6f9c5a"/><ellipse cx="228" cy="76" rx="16" ry="10" fill="#8fb573"/><ellipse cx="248" cy="94" rx="16" ry="10" fill="#6f9c5a"/><path d="M65 68q-8 14 2 24t-2 22" fill="none" stroke="#9a8378"/><ellipse cx="65" cy="48" rx="17" ry="21" fill="#e0ae2c"/><path d="M255 68q-8 14 2 24t-2 22" fill="none" stroke="#9a8378"/><ellipse cx="255" cy="48" rx="17" ry="21" fill="#e0ae2c"/>
    </svg>`,
    globo: `<svg class="fondo completo" viewBox="0 0 320 196" aria-hidden="true">
      <path d="M160 6C65 6 65 100 138 150H182C255 100 255 6 160 6Z" fill="#c8264a"/><path d="M160 6C78 6 78 100 141 150H179C242 100 242 6 160 6Z" fill="#1f9a86"/><path d="M160 6C92 6 92 100 144 150H176C228 100 228 6 160 6Z" fill="#8cc63f"/><path d="M160 6C106 6 106 100 147 150H173C214 100 214 6 160 6Z" fill="#e8722c"/><path d="M160 6C120 6 120 100 151 150H169C200 100 200 6 160 6Z" fill="#d6337a"/><path d="M160 6C134 6 134 100 154 150H166C186 100 186 6 160 6Z" fill="#2b6cb8"/><path d="M160 6C149 6 149 100 157 150H163C171 100 171 6 160 6Z" fill="#f2c318"/>
      <path d="M138 150h44l-6 10h-32Z" fill="#2b6cb8"/>
      <path d="M145 160l4 18M175 160l-4 18M160 160v18" stroke="#5a4630" stroke-width="1.5" fill="none"/>
      <rect x="144" y="176" width="32" height="20" rx="4" fill="#a8743c"/><path d="M144 182h32M144 189h32M155 176v20M165 176v20" stroke="#7a5228" stroke-width="1"/>
    </svg>`,
    alcazar: `<svg class="fondo" viewBox="0 0 320 170" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <g fill="#cdb083"><path d="M30 170V45h90v125ZM120 170V100h170v70Z"/>
      <path d="M32 45V22h12v23ZM51 45V16h12v29ZM70 45V20h12v25ZM89 45V12h12v33ZM106 45V22h12v23ZM150 100V70h24v30ZM262 100V72h16v28Z"/></g>
      <g fill="#56627e"><path d="M146 70L162 30 178 70ZM180 100L198 48 216 100ZM120 100L140 80H266L290 100ZM258 72L270 38 282 72Z"/></g>
      <path d="M95 12V0" stroke="#ddd"/><path d="M95 0h18v11H95Z" fill="#c8202c"/><path d="M95 3h18v5H95Z" fill="#f4c430"/>
      <g fill="#5a4630"><path d="M55 70h7v12h-7ZM88 70h7v12h-7ZM55 105h7v12h-7ZM88 105h7v12h-7ZM150 120h8v14h-8ZM190 120h8v14h-8ZM230 120h8v14h-8Z"/></g>
    </svg>`
  };
})();
