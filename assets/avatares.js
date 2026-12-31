// Componente común: grupo de avatares SVG que saltan al hacer clic
window.crearAvatares = (personas) => {
  const color = (v, def) => /^#[0-9a-f]{3,8}$/i.test(v) ? v : def;

  function dibujar(p) {
    const piel = color(p.piel, '#e0ac85'), pelo = color(p.pelo, '#3b2618'),
          ropa = color(p.ropa, '#4f7cff');
    const largo = p.peinado === 'largo', calvo = p.peinado === 'calvo';
    return `<svg viewBox="0 0 120 190" aria-hidden="true">
      ${largo ? `<path d="M27 58Q22 10 60 12Q98 10 93 58L97 108H23Z" fill="${pelo}"/>` : ''}
      <path d="M43 140h13v40H43zM64 140h13v40H64z" fill="#2b2f45"/>
      <path d="M38 180h19v8H38zM63 180h19v8H63z" fill="#111"/>
      <path d="M28 146Q28 95 60 95T92 146Z" fill="${ropa}"/>
      <path d="M52 82h16v18Q60 107 52 100Z" fill="${piel}"/>
      <circle cx="60" cy="56" r="32" fill="${piel}"/>
      ${calvo ? '' : `<path d="M28 56Q24 18 60 20Q96 18 92 56Q80 34 60 38Q38 36 28 56Z" fill="${pelo}"/>`}
      ${p.barba ? `<path d="M31 62Q36 94 60 92T89 62Q78 78 60 74Q42 78 31 62Z" fill="${pelo}"/>` : ''}
      <circle cx="49" cy="57" r="3.5" fill="#222"/><circle cx="71" cy="57" r="3.5" fill="#222"/>
      ${p.gafas ? '<g fill="none" stroke="#222" stroke-width="2.5"><circle cx="49" cy="57" r="9"/><circle cx="71" cy="57" r="9"/><path d="M58 57h4"/></g>' : ''}
      <path d="M49 70Q60 81 71 70" fill="none" stroke="#7a2e2e" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  }

  const grupo = document.createElement('div');
  grupo.className = 'avatares';
  personas.forEach(p => {
    const b = document.createElement('button');
    b.className = 'avatar';
    b.setAttribute('aria-label', 'Hacer saltar a ' + p.nombre);
    b.innerHTML = dibujar(p);
    const nombre = document.createElement('span');
    nombre.textContent = p.nombre;
    b.append(nombre);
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
