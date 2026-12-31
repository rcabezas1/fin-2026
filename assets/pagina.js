(() => {
  const P = window.PAGINA;
  document.documentElement.style.setProperty('--acento', P.color || '#a63d57');

  const el = (tag, clase, texto) => {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  };

  const cielo = el('canvas', 'cielo');
  const main = el('main');
  document.body.append(cielo, main);

  // Portada
  const portada = el('section', 'portada');
  const abrir = el('button', 'boton', 'Abrir mensaje ✨');
  const retrato = el('div', 'retrato');
  retrato.innerHTML = GLOBOS_2027;
  retrato.prepend(crearAvatares(REMITENTES));
  portada.append(retrato, el('p', 'sobre', 'Para'), el('h1', '', P.para), abrir);

  // Carta
  const carta = el('section', 'carta');
  carta.hidden = true;
  const cuenta = el('p', 'cuenta');
  carta.append(cuenta, el('h2', '', P.para));
  if (P.avatares?.length) {
    const escena = el('div', 'escena');
    if (FONDOS[P.fondo]) escena.innerHTML = FONDOS[P.fondo];
    if (P.nube?.length) { // quienes nos acompañan desde el cielo
      const nube = el('div', 'nube');
      nube.append(crearAvatares(P.nube));
      carta.append(nube);
    }
    const grupo = crearAvatares(P.avatares);
    if (P.avatares.length > 6) grupo.classList.add('muchos');
    escena.append(grupo);
    if (P.adelante?.length) {
      const fila = crearAvatares(P.adelante);
      fila.classList.add('adelante');
      escena.append(fila);
    }
    carta.append(escena);
  }
  P.mensaje.forEach(t => carta.append(el('p', '', t)));

  if (P.fotos?.length) {
    const galeria = el('div', 'galeria');
    P.fotos.forEach(src => {
      const img = el('img');
      img.src = src;
      img.alt = 'Recuerdo de ' + P.para;
      galeria.append(img);
    });
    carta.append(galeria);
  }

  if (P.deseos?.length) {
    const lista = el('div', 'deseos');
    P.deseos.forEach(d => {
      const b = el('button', 'deseo', d);
      b.onclick = () => {
        b.classList.add('elegido');
        estallar();
        // Salta un avatar al azar
        const avatares = carta.querySelectorAll('.avatar');
        if (avatares.length) avatares[Math.floor(Math.random() * avatares.length)].click();
      };
      lista.append(b);
    });
    carta.append(el('p', 'ayuda', 'Toca tus deseos para 2027'), lista);
  }

  carta.append(el('p', 'firma', 'Con cariño, ' + P.de));
  if (P.mismoTamano) {
    carta.classList.add('iguales');
    carta.style.setProperty('--por-fila', Math.max(7, P.avatares.length, P.adelante?.length || 0));
  }
  main.append(portada, carta);

  abrir.onclick = () => {
    portada.hidden = true;
    carta.hidden = false;
    for (let i = 0; i < 4; i++) setTimeout(estallar, i * 350);
  };

  // Cuenta regresiva en la hora local de quien abre la página
  const meta = new Date(2027, 0, 1);
  const tic = () => {
    let s = Math.floor((meta - Date.now()) / 1000);
    if (s <= 0) {
      cuenta.textContent = '🎉 ¡Feliz 2027! 🎉';
      estallar();
      return;
    }
    const d = Math.floor(s / 86400), h = Math.floor(s / 3600) % 24,
          m = Math.floor(s / 60) % 60;
    cuenta.textContent = 'Faltan ' + (d ? d + 'd ' : '') + h + 'h ' + m + 'm ' + (s % 60) + 's para 2027';
    setTimeout(tic, 1000);
  };
  tic();

  // Fuegos artificiales
  const ctx = cielo.getContext('2d');
  let chispas = [], animando = false;
  const ajustar = () => { cielo.width = innerWidth; cielo.height = innerHeight; };
  addEventListener('resize', ajustar);
  ajustar();

  function estallar() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = cielo.width * (0.15 + Math.random() * 0.7);
    const y = cielo.height * (0.1 + Math.random() * 0.4);
    const tono = Math.random() * 360;
    for (let i = 0; i < 60; i++) {
      const a = Math.random() * Math.PI * 2, v = 1 + Math.random() * 4;
      chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, tono });
    }
    if (!animando) { animando = true; requestAnimationFrame(dibujar); }
  }

  function dibujar() {
    ctx.clearRect(0, 0, cielo.width, cielo.height);
    chispas = chispas.filter(c => c.vida > 0);
    chispas.forEach(c => {
      c.x += c.vx; c.y += c.vy; c.vy += 0.04; c.vida -= 0.012;
      ctx.fillStyle = `hsla(${c.tono},85%,48%,${Math.max(c.vida, 0)})`;
      ctx.fillRect(c.x, c.y, 3, 3);
    });
    if (chispas.length) requestAnimationFrame(dibujar);
    else animando = false;
  }
})();
