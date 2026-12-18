{
  /* ===== ERGEBNISSE nach dem Lauf hier eintragen =====
     Eine Zeile pro Person, z. B.:
     { platz: 1, name: "Vorname Nachname", alter: 39, zeit: "3:59:12" },
  */
  const ERGEBNISSE = [
  ];

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const draw = q => {
    const list = ERGEBNISSE.filter(r => r.name.toLowerCase().includes(q.toLowerCase()));
    $('rows').innerHTML = list.map(r => `<tr><td class="pos" data-l="Platz">${esc(r.platz)}</td><td data-l="Name">${esc(r.name)}</td><td data-l="Alter">${esc(r.alter)}</td><td data-l="Zeit">${esc(r.zeit)}</td></tr>`).join('');
  };
  if (ERGEBNISSE.length) {
    $('empty').hidden = true; $('tools').hidden = false;
    $('count').textContent = ERGEBNISSE.length + ' im Ziel';
    $('q').addEventListener('input', e => draw(e.target.value));
    draw('');
  } else {
    $('rows').innerHTML = Array.from({length: 3}, () => '<tr class="ghost-rows"><td><span></span></td><td><span></span></td><td><span></span></td><td><span></span></td></tr>').join('');
    document.querySelector('table').classList.remove('stack');
  }
}
