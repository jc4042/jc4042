{
  /* ===== ERGEBNISSE nach dem Lauf hier eintragen =====
     Eine Zeile pro Person. Distanz: "Kids", "10 km", "21 km" oder "42 km". Beispiel:
     { platz: 1, name: "Vorname Nachname", alter: 39, distanz: "42 km", zeit: "3:59:12" },
  */
  const ERGEBNISSE = [
  ];

  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let distanz = '';
  const draw = () => {
    const q = $('q').value.toLowerCase();
    const list = ERGEBNISSE.filter(r => (!distanz || r.distanz === distanz) && r.name.toLowerCase().includes(q));
    $('rows').innerHTML = list.map(r => `<tr><td class="pos" data-l="Platz">${esc(r.platz)}</td><td data-l="Name">${esc(r.name)}</td><td data-l="Distanz">${esc(r.distanz)}</td><td data-l="Alter">${esc(r.alter)}</td><td data-l="Zeit">${esc(r.zeit)}</td></tr>`).join('');
  };
  if (ERGEBNISSE.length) {
    $('empty').hidden = true; $('q').hidden = false;
    $('q').addEventListener('input', draw);
    document.querySelectorAll('#filters button').forEach(b => b.addEventListener('click', () => {
      distanz = b.dataset.d;
      document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
      draw();
    }));
    draw();
  } else {
    $('filters').hidden = true;
    $('rows').innerHTML = Array.from({length: 3}, () => '<tr class="ghost-rows">' + '<td><span></span></td>'.repeat(5) + '</tr>').join('');
    document.querySelector('table').classList.remove('stack');
  }
}
