// La portada elige la composición según la ventana y ancla los textos a la imagen
(() => {
  const P = document.querySelector('.portada'),
    im = document.getElementById('arte'),
    t = P.querySelector('.titulo'),
    o = P.querySelector('.opciones');
  const F = {
    ancha: { w: 1344, h: 638, x: 0.75, y: 0.4, cx: 918, ty: 322, b: 75, ox: 918, oy: 598 },
    media: { w: 1344, h: 1344, x: 0.75, y: 0.35, cx: 918, ty: 552, b: 134, ox: 918, oy: 900 },
    alta: { w: 852, h: 1310, x: 0.5, y: 0, cx: 426, ty: 322, b: 134, ox: 610, oy: 735 },
  };
  function coloca() {
    const w = P.clientWidth,
      h = im.parentNode.clientHeight,
      top = P.clientHeight - h,
      r = w / h,
      n = r < 0.93 ? 'alta' : r < 1.72 ? 'media' : 'ancha',
      f = F[n];
    const src = 'assets/img/portada/portada3-' + n + '.jpg';
    if (im.getAttribute('src') != src) im.src = src;
    im.style.objectPosition = f.x * 100 + '% ' + f.y * 100 + '%';
    const s = Math.max(w / f.w, h / f.h),
      X = (w - f.w * s) * f.x,
      Y = (h - f.h * s) * f.y,
      p = Math.min((f.b * s) / (n == 'ancha' ? 2.05 : 1.85), 60),
      q = Math.max(20, Math.min(p * 0.74, 40));
    t.style.cssText =
      'left:' + (X + f.cx * s) + 'px;top:' + (top + Y + f.ty * s) + 'px;font-size:' + p + 'px';
    o.style.cssText =
      'font-size:' +
      q +
      'px;left:' +
      (X + f.ox * s) +
      'px;top:' +
      (top + Math.min(Y + f.oy * s, h - q * (n == 'alta' ? 2.7 : 1.5))) +
      'px';
    o.classList.toggle('pila', n == 'alta');
  }
  coloca();
  addEventListener('resize', coloca);
})();
