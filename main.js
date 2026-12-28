{
  /* ===== EINSTELLUNGEN ===== */
  const TALLY_ID = "jeM5OY";                    // Formular auf tally.so/r/jeM5OY
  const RENNTAG = new Date(2027, 2, 20, 0, 0, 0); // 20. März 2027 (Monat 2 = März). Startzeit eintragen, sobald sie feststeht.

  /* Countdown */
  const $ = id => document.getElementById(id), pad = n => String(n).padStart(2, '0');
  const tick = () => {
    const ms = RENNTAG - new Date();
    if (ms <= 0) { $('cd-d').textContent = '42'; $('cd-label').textContent = 'Heute wird gelaufen'; document.querySelector('.clock').hidden = true; return; }
    $('cd-d').textContent = Math.floor(ms / 864e5);
    $('cd-label').textContent = Math.floor(ms / 864e5) === 1 ? 'Tag bis zum Start' : 'Tage bis zum Start';
    $('cd-h').textContent = pad(Math.floor(ms / 36e5) % 24);
    $('cd-m').textContent = pad(Math.floor(ms / 6e4) % 60);
    $('cd-s').textContent = pad(Math.floor(ms / 1e3) % 60);
  };
  tick(); setInterval(tick, 1000);

  /* Anmeldeformular aufklappen
     Distanz-Karten öffnen das Formular mit vorausgewählter Distanz.
     Dafür braucht das Tally-Formular ein Hidden Field "distanz", das beim
     Dropdown "Distanz" als Default answer eingestellt ist. */
  const btn = $('signup'), panel = $('form-panel');
  let frame = null;
  const formUrl = d => 'https://tally.so/embed/' + TALLY_ID + '?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1' + (d ? '&distanz=' + encodeURIComponent(d) : '');
  const openForm = (d) => {
    panel.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    btn.textContent = 'Formular schließen';
    if (!frame) {
      frame = document.createElement('iframe');
      frame.src = formUrl(d);
      frame.title = 'Anmeldung JC4042'; frame.width = '100%'; frame.height = '520';
      $('form-slot').append(frame);
      const sc = document.createElement('script'); sc.src = 'https://tally.so/widgets/embed.js'; document.body.append(sc);
    } else if (d) {
      const f = $('form-slot').querySelector('iframe') || frame;
      f.src = formUrl(d);
    }
    panel.scrollIntoView({behavior: 'smooth', block: 'start'});
  };
  btn.addEventListener('click', () => {
    if (panel.hidden) return openForm('');
    panel.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    btn.textContent = 'Jetzt anmelden';
  });
  for (const a of document.querySelectorAll('[data-distanz]'))
    a.addEventListener('click', e => { e.preventDefault(); openForm(a.dataset.distanz); });

  /* Karte zoomen und verschieben: Buttons, Doppelklick, Strg/Cmd + Mausrad, Ziehen, zwei Finger */
  const zoomable = box => {
    const svg = box.querySelector('svg'); if (!svg) return;
    const [, , W, H] = svg.getAttribute('viewBox').split(' ').map(Number);
    let z = 1, cx = W / 2, cy = H / 2;
    const MAX = 6;
    const apply = () => {
      const w = W / z, h = H / z;
      cx = Math.min(Math.max(cx, w / 2), W - w / 2); cy = Math.min(Math.max(cy, h / 2), H - h / 2);
      svg.setAttribute('viewBox', `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
      box.classList.toggle('zoomed', z > 1);
      minus.disabled = z <= 1; plus.disabled = z >= MAX;
    };
    const toMap = (px, py) => { const r = svg.getBoundingClientRect(); return [cx + (px - r.left - r.width / 2) / r.width * W / z, cy + (py - r.top - r.height / 2) / r.height * H / z]; };
    const zoomAt = (f, px, py) => {
      const nz = Math.min(Math.max(z * f, 1), MAX); if (nz === z) return;
      if (px != null) { const [mx, my] = toMap(px, py); cx = mx - (mx - cx) * z / nz; cy = my - (my - cy) * z / nz; }
      z = nz; apply();
    };
    const ui = document.createElement('div'); ui.className = 'map-zoom';
    ui.innerHTML = '<button type="button" aria-label="Hineinzoomen">+</button><button type="button" aria-label="Herauszoomen">−</button><button type="button" aria-label="Ganze Strecke zeigen">⤢</button>';
    const [plus, minus, reset] = ui.querySelectorAll('button');
    plus.addEventListener('click', () => zoomAt(1.6));
    minus.addEventListener('click', () => zoomAt(1 / 1.6));
    reset.addEventListener('click', () => { z = 1; apply(); });
    box.append(ui);
    svg.addEventListener('dblclick', e => { e.preventDefault(); zoomAt(1.8, e.clientX, e.clientY); });
    svg.addEventListener('wheel', e => { if (!(e.ctrlKey || e.metaKey)) return; e.preventDefault(); zoomAt(e.deltaY < 0 ? 1.25 : 0.8, e.clientX, e.clientY); }, {passive: false});
    const pts = new Map(); let last = null, lastDist = 0;
    svg.addEventListener('pointerdown', e => { pts.set(e.pointerId, e); svg.setPointerCapture(e.pointerId); last = e; });
    svg.addEventListener('pointermove', e => {
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, e);
      if (pts.size === 2) {
        const [a, b] = [...pts.values()]; const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        if (lastDist) zoomAt(d / lastDist, (a.clientX + b.clientX) / 2, (a.clientY + b.clientY) / 2);
        lastDist = d; return;
      }
      if (z > 1 && last) { const r = svg.getBoundingClientRect(); cx -= (e.clientX - last.clientX) / r.width * W / z; cy -= (e.clientY - last.clientY) / r.height * H / z; apply(); }
      last = e;
    });
    const up = e => { pts.delete(e.pointerId); if (pts.size < 2) lastDist = 0; last = pts.size ? [...pts.values()][0] : null; };
    svg.addEventListener('pointerup', up); svg.addEventListener('pointercancel', up);
    apply();
  };

  /* Strecke: Tabs und Karten (SVG aus img/ laden) */
  const tabs = document.querySelectorAll('.route-tabs [role=tab]');
  const loadMap = p => { const el = p.querySelector('[data-map]'); if (!el || el.dataset.done) return; el.dataset.done = '1';
    fetch(el.dataset.map).then(r => r.ok ? r.text() : '').then(t => { if (!t.trim().startsWith('<svg')) return; if (el.dataset.id) t = t.replace(/s10-|map10-t/g, x => x + el.dataset.id + '-'); el.insertAdjacentHTML('afterbegin', t); zoomable(el); }); };
  for (const t of tabs) t.addEventListener('click', () => {
    for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', on); $(x.getAttribute('aria-controls')).hidden = !on; }
    loadMap($(t.getAttribute('aria-controls')));
  });
  const first = document.querySelector('.route-panel:not([hidden])'); if (first) loadMap(first);

  /* Video stumm in Dauerschleife starten (falls Autoplay nicht greift) */
  for (const v of document.querySelectorAll('video[autoplay]')) { v.muted = true; v.play().catch(() => {}); }

  /* Warum?-Fotos groß anzeigen */
  const lb = $('lightbox');
  if (lb) {
    const big = lb.querySelector('img');
    for (const img of document.querySelectorAll('.photos img')) {
      img.tabIndex = 0;
      const open = () => { big.src = img.src; big.alt = img.alt; lb.showModal(); };
      img.addEventListener('click', open);
      img.addEventListener('keydown', e => { if (e.key === 'Enter') open(); });
    }
    lb.addEventListener('click', () => lb.close());
  }

  /* Impressum / Datenschutz aufklappen */
  const openLegal = () => { const d = /^#(impressum|datenschutz)$/.test(location.hash) && $(location.hash.slice(1)); if (d) d.open = true; };
  addEventListener('hashchange', openLegal); openLegal();
  for (const a of document.querySelectorAll('a[href$="#impressum"],a[href$="#datenschutz"]'))
    a.addEventListener('click', () => { $(a.getAttribute('href').split('#')[1]).open = true; });
}
