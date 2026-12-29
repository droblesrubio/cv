(() => {
  const N = [
      'El aprendiz',
      'El hombre orquesta',
      'El guardián de la fortaleza',
      'El capitán de la escuadra',
      'El estratega',
      'La forja de los agentes',
      '???',
    ],
    A = ['2003', '2009', '2017', '2020', '2023', '2026', '?'],
    X = [91, 274, 457, 640, 823, 1006, 1189],
    Y = [107, 121, 116, 110, 124, 106, 122];
  const $ = (i) => document.getElementById(i),
    mundo = $('mundo'),
    cam = $('camara'),
    david = $('david'),
    hechas = new Set();
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');
  let sel = 0,
    actual = -1,
    viajando = false,
    px = X[0],
    raf = 0,
    t;
  const nodos = N.map((n, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'nodo';
    b.style.left = X[i] + 'px';
    b.style.setProperty('--y', Y[i] + 'px');
    b.innerHTML = '<b>' + A[i] + '</b>';
    b.setAttribute(
      'aria-label',
      i == 6 ? 'Fase 7, sin explorar' : 'Fase ' + (i + 1) + ': ' + n + ', ' + A[i],
    );
    b.onclick = () => {
      sel = i;
      explorar();
    };
    mundo.appendChild(b);
    return b;
  });
  // el camino del mapa, con la misma curva con la que está dibujado
  function altura(x) {
    const w = (x / 1280 - 0.5) * 42,
      z = 0.55 * Math.sin(w * 0.62 + 0.6) - 0.15,
      c = Math.max(0, Math.min(5.999, (x - X[0]) / (X[1] - X[0]))),
      i = Math.floor(c),
      f = c - i;
    const zi = (k) => 0.55 * Math.sin((-18 + 6 * k) * 0.62 + 0.6) - 0.15;
    const base = Y[i] + (Y[i + 1] - Y[i]) * f,
      lin = zi(i) + (zi(i + 1) - zi(i)) * f;
    return base - (z - lin) * 17.6;
  }
  function dibuja(paso, dir) {
    david.style.left = px + 'px';
    david.style.top = altura(px) + 'px';
    david.style.backgroundPositionX = -44 * paso + 'px';
    david.style.transform = dir < 0 ? 'scaleX(-1)' : '';
    cam.scrollLeft = px - cam.clientWidth / 2;
  }
  function andar() {
    cancelAnimationFrame(raf);
    const fin = X[sel];
    if (quieto.matches || px == fin) {
      px = fin;
      return dibuja(0, 1);
    }
    const dir = Math.sign(fin - px),
      vel = Math.max(260, Math.abs(fin - px) * 1.1);
    let a = performance.now(),
      rec = 0;
    raf = requestAnimationFrame(function f(h) {
      const d = (Math.min(60, h - a) / 1000) * vel;
      a = h;
      rec += d;
      px += dir * d;
      if ((fin - px) * dir <= 0) {
        px = fin;
        return dibuja(0, 1);
      }
      dibuja(1 + (Math.floor(rec / 16) % 4), dir);
      raf = requestAnimationFrame(f);
    });
  }
  function pintar() {
    nodos.forEach((b, i) => {
      b.classList.toggle('sel', i == sel);
      b.classList.toggle('hecho', hechas.has(i) && i < 6);
    });
    $('estado').textContent = 'Fase ' + (sel + 1) + ': ' + N[sel];
    andar();
  }
  function fin() {
    clearTimeout(t);
    t = setTimeout(() => (viajando = false), 200);
  }
  function mover(i) {
    sel = Math.max(0, Math.min(6, i));
    pintar();
  }
  function explorar() {
    viajando = true;
    hechas.add(sel);
    actual = sel;
    pintar();
    $('s' + (sel + 1)).scrollIntoView();
    fin();
  }
  function portada() {
    viajando = true;
    actual = -1;
    sel = 0;
    pintar();
    scrollTo(0, 0);
    fin();
  }
  function siguiente(p) {
    const i = actual + p;
    if (i >= 0 && i < 7) {
      sel = i;
      explorar();
    } else portada();
  }
  addEventListener(
    'scroll',
    () => {
      if (viajando) return fin();
      let i = -1;
      for (let k = 0; k < 7; k++)
        if ($('s' + (k + 1)).getBoundingClientRect().top < innerHeight * 0.55) i = k;
      if (i != actual) {
        actual = i;
        if (i >= 0) hechas.add(i);
        sel = Math.max(0, i);
        pintar();
      }
    },
    { passive: true },
  );
  addEventListener('resize', () => dibuja(0, 1));
  $('izq').onclick = () => mover(sel - 1);
  $('der').onclick = () => mover(sel + 1);
  $('explorar').onclick = explorar;
  $('contactar').onclick = (e) => {
    const c = [
        72, 68, 73, 7, 68, 78, 71, 72, 76, 106, 70, 65, 69, 83, 87, 88, 79, 69, 74, 72, 84, 65,
      ]
        .reverse()
        .map((v, n) => String.fromCharCode(v ^ (37 + (n % 7))))
        .join(''),
      a = document.createElement('a');
    a.href = 'mai' + 'lto:' + c;
    a.textContent = c;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'btn';
    b.textContent = 'Copiar';
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(c);
        b.textContent = 'Copiado';
      } catch (x) {
        b.textContent = 'Selecciona y copia';
      }
    };
    $('correo').append(a, b);
    e.target.remove();
    a.focus({ preventScroll: true });
  };
  $('rebobinar').onclick = (e) => {
    e.preventDefault();
    portada();
  };
  document.querySelectorAll('.arranca').forEach(
    (a) =>
      (a.onclick = (e) => {
        e.preventDefault();
        sel = 0;
        explorar();
      }),
  );
  addEventListener('keyup', (e) => {
    if (e.code == 'Space') e.preventDefault();
  });
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const k = e.key.toLowerCase();
    if (e.code == 'Space') {
      e.preventDefault();
      if (!e.repeat) siguiente(e.shiftKey ? -1 : 1);
    } else if (k == 'arrowleft' || k == 'a') {
      e.preventDefault();
      mover(sel - 1);
    } else if (k == 'arrowright' || k == 'd') {
      e.preventDefault();
      mover(sel + 1);
    } else if (k == 'enter' && !e.target.closest('a,button')) {
      e.preventDefault();
      explorar();
    }
  });
  document.querySelectorAll('.fase').forEach((s) => {
    const vistos = new Set(),
      objs = [...s.querySelectorAll('.obj')];
    objs.forEach(
      (b) =>
        (b.onclick = () => {
          const abrir = b.getAttribute('aria-expanded') != 'true';
          objs.forEach((o) => {
            const si = o == b && abrir;
            o.setAttribute('aria-expanded', si);
            $(o.getAttribute('aria-controls')).hidden = !si;
            const im = o.querySelector('img');
            if (/cofre/.test(im.src))
              im.src = si ? 'assets/img/objetos/cofre2.png' : 'assets/img/objetos/cofre.png';
          });
          if (abrir) vistos.add(b);
          if (vistos.size == 3) s.querySelector('.clear').hidden = false;
        }),
    );
  });
  pintar();
})();
