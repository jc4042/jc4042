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

  /* Strecke: Tabs und Karten (SVG aus img/ laden) */
  const tabs = document.querySelectorAll('.route-tabs [role=tab]');
  const loadMap = p => { const el = p.querySelector('[data-map]'); if (!el || el.dataset.done) return; el.dataset.done = '1';
    fetch(el.dataset.map).then(r => r.ok ? r.text() : '').then(t => { if (t.trim().startsWith('<svg')) el.innerHTML = t; }); };
  for (const t of tabs) t.addEventListener('click', () => {
    for (const x of tabs) { const on = x === t; x.setAttribute('aria-selected', on); $(x.getAttribute('aria-controls')).hidden = !on; }
    loadMap($(t.getAttribute('aria-controls')));
  });
  const first = document.querySelector('.route-panel:not([hidden])'); if (first) loadMap(first);

  /* Impressum / Datenschutz aufklappen */
  const openLegal = () => { const d = /^#(impressum|datenschutz)$/.test(location.hash) && $(location.hash.slice(1)); if (d) d.open = true; };
  addEventListener('hashchange', openLegal); openLegal();
  for (const a of document.querySelectorAll('a[href$="#impressum"],a[href$="#datenschutz"]'))
    a.addEventListener('click', () => { $(a.getAttribute('href').split('#')[1]).open = true; });
}
