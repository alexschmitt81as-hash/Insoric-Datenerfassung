/* Baut aus einem Fahrzeug das Messprotokoll als PDF (A4). */
'use strict';
function messprotokollPDF(c, kopf, reifen) {
  const doc = new window.jspdf.jsPDF({unit: 'mm', format: 'a4', compress: true});
  const L = 18, R = 192, B = R - L, blau = [11, 58, 158], text = [19, 21, 26], grau = [92, 98, 110], linie = [208, 212, 219], hell = [242, 243, 245];
  const zahl = s => { const v = parseFloat(String(s ?? '').trim().replace(/[−–]/, '-').replace(/\s/g, '').replace(',', '.')); return isFinite(v) ? v : null; };
  const de = (v, d = 0) => v.toLocaleString('de-DE', {minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: false});
  const n = v => de(v, v % 1 ? 1 : 0);
  /* Die eingebauten PDF-Schriften kennen nur westeuropäische Zeichen. */
  const ok = s => [...String(s ?? '').normalize('NFC')].map(z => /[\x20-\x7e\xa0-\xff€–—‘’“”„•…Š šŽžŒœŸ]/.test(z) ? z : z.normalize('NFD').replace(/[^\x20-\x7e]/g, '')).join('');
  const t = (s, x, y, {g = 10, fett = false, farbe = text, align = 'left', max} = {}) => {
    s = ok(s); doc.setFont('helvetica', fett ? 'bold' : 'normal').setFontSize(g).setTextColor(...farbe);
    if (max) while (doc.getTextWidth(s) > max && g > 6) doc.setFontSize(g -= .5);
    if (max && doc.getTextWidth(s) > max) { while (s.length > 1 && doc.getTextWidth(s + '…') > max) s = s.slice(0, -1); s += '…'; }
    doc.text(s, x, y, {align});
  };
  const strich = (y, f = linie, w = .25) => { doc.setDrawColor(...f).setLineWidth(w).line(L, y, R, y); };
  const feld = (x, y, w, h, f) => { doc.setFillColor(...f).rect(x, y, w, h, 'F'); };
  const tag = ms => new Date(ms).toLocaleDateString('de-DE', {day: '2-digit', month: '2-digit', year: 'numeric'});
  const zeit = ms => tag(ms) + ', ' + new Date(ms).toLocaleTimeString('de-DE', {hour: '2-digit', minute: '2-digit'}) + ' Uhr';

  /* Briefkopf */
  kopf = kopf || {};
  const w = k => String(kopf[k] || '').trim(), firma = w('firma');
  const rechts = [w('inh'), w('str'), w('ort'), w('tel') && 'Tel. ' + w('tel').replace(/^(telefon|tel\.?)[:\s]*/i, ''), w('mail'), w('web')].filter(Boolean);
  let y = 12;
  if (firma || rechts.length || kopf.logo) {
    let ry = 14, unten = 0;
    if (kopf.logo) {
      try {
        const m = doc.getImageProperties(kopf.logo), q = Math.min(75 / m.width, 24 / m.height);
        doc.addImage(kopf.logo, 'JPEG', L, 9, m.width * q, m.height * q); unten = 9 + m.height * q;
        if (firma) { t(firma, R, ry, {g: 12, fett: true, align: 'right', max: 92}); ry += 5; }
      } catch { t(firma, L, 20, {g: 15, fett: true, max: 95}); unten = 20; }
    } else if (firma) { t(firma, L, 20, {g: 15, fett: true, max: 95}); unten = 20; }
    rechts.forEach(z => { t(z, R, ry, {g: 9, farbe: grau, align: 'right', max: 75}); ry += 4.3; });
    y = Math.max(26, unten + 5, ry + .8);
  }

  /* Titelband mit Kennzeichen */
  feld(0, y, 210, 30, blau);
  t('Leistungsmessung', L, y + 13, {g: 22, fett: true, farbe: [255, 255, 255]});
  t('Datum: ' + tag(c.a_at || c.e_at || c.made), L, y + 21.5, {g: 10.5, farbe: [219, 229, 255]});
  const kz = ok((c.kz || '').trim().toUpperCase());
  if (kz) {
    doc.setFont('helvetica', 'bold').setFontSize(20);
    const w = Math.min(80, doc.getTextWidth(kz) + 17), x = R - w;
    doc.setFillColor(255, 255, 255).setDrawColor(...text).setLineWidth(.6).roundedRect(x, y + 8, w, 14, 1.6, 1.6, 'FD');
    feld(x + .6, y + 8.6, 6, 12.8, blau);
    t('D', x + 3.6, y + 19.6, {g: 8, fett: true, farbe: [255, 255, 255], align: 'center'});
    t(kz, x + 6.6 + (w - 7) / 2, y + 17.4, {g: 20, fett: true, align: 'center', max: w - 11});
  }
  y += 42;
  const titel = s => { t(s, L, y, {g: 13, fett: true}); y += 3; strich(y, blau, .5); y += 7; };

  /* Fahrzeugdaten, zweispaltig */
  titel('Fahrzeug');
  const rad = zahl(c.dm);
  const daten = [['Gesamtgewicht', c.kg && c.kg + ' kg'], ['Getriebe', c.gear], ['Kraftstoff', c.fuel], ['Haldex', c.haldex], ['Reifengröße', c.tyre],
    ['Raddurchmesser', reifen && n(Math.round(reifen.d)) + ' mm (berechnet)'], ['Nachgemessen', rad != null && n(rad) + ' mm']].filter(z => z[1]);
  if (c.name) { t('Fahrzeug', L, y, {farbe: grau}); t(c.name, L + 32, y, {g: 12, fett: true, max: B - 32}); y += 8; }
  if (daten.length) {
    const halb = Math.ceil(daten.length / 2);
    daten.forEach(([a, b], i) => { const sp = i < halb ? 0 : 1, x = L + sp * 90, yy = y + (i - sp * halb) * 7.5; t(a, x, yy, {farbe: grau}); t(b, x + 32, yy, {g: 10.5, fett: true, max: 50}); });
    y += halb * 7.5;
  } else if (!c.name) { t('Keine Angaben', L, y, {farbe: grau}); y += 7.5; }
  y += 6;

  /* Messergebnisse */
  titel('Messergebnisse');
  const s1 = 104, s2 = 148, s3 = R - 3;
  y -= 3; feld(L, y - 3, B, 9, hell);
  t('Eingang', s1, y + 3, {fett: true, align: 'right'}); t('Ausgang', s2, y + 3, {fett: true, align: 'right'}); t('Zuwachs', s3, y + 3, {fett: true, align: 'right'}); y += 14;
  const kw = v => v == null ? null : v * .73549875;
  const zeile = (name, e, a, einheit, gross, d) => {
    if (e == null && a == null) return;
    const f = v => v == null ? '–' : (d == null ? n(v) : de(v, d)) + ' ' + einheit, g = gross ? 15 : 10;
    t(name, L + 3, y, {fett: gross, g: gross ? 11 : 10, farbe: gross ? text : grau});
    t(f(e), s1, y, {g, fett: gross, align: 'right', max: 38}); t(f(a), s2, y, {g, fett: gross, align: 'right', farbe: gross ? blau : text, max: 40});
    if (e != null && a != null) { const z = a - e, p = z > 0 ? '+' : ''; t(p + (d == null ? n(+z.toFixed(1)) : de(z, d)) + ' ' + einheit + (gross && e ? '  (' + p + de(z / e * 100, 1) + ' %)' : ''), s3, y, {g: gross ? 10.5 : 10, fett: gross, align: 'right', max: 40}); }
    y += 4; strich(y); y += gross ? 8.5 : 7;
  };
  const ep = zahl(c.e_ps), ap = zahl(c.a_ps), en = zahl(c.e_nm), an = zahl(c.a_nm);
  if ([ep, ap, en, an].every(v => v == null)) { t('Noch keine Messwerte eingetragen', L + 3, y, {farbe: grau}); y += 10; }
  else {
    zeile('Leistung', ep, ap, 'PS', true); zeile('Leistung in kW', kw(ep), kw(ap), 'kW', false, 0); zeile('Drehmoment', en, an, 'Nm', true);
    /* Balkenvergleich */
    y += 3;
    for (const [name, e, a, u] of [['Leistung', ep, ap, 'PS'], ['Drehmoment', en, an, 'Nm']]) {
      if (!(e > 0 && a > 0)) continue;
      const m = Math.max(e, a), voll = 112;
      t(name, L + 3, y + 7.6, {fett: true});
      [[e, 'Eingang', [168, 174, 186]], [a, 'Ausgang', blau]].forEach(([v, wort, f], i) => {
        const yy = y + i * 7.5, w = v / m * voll; feld(48, yy, w, 6.3, f);
        t(wort, 50.5, yy + 4.4, {g: 9, farbe: i ? [255, 255, 255] : text, max: Math.max(8, w - 4)}); t(n(v) + ' ' + u, 48 + w + 2.5, yy + 4.5, {g: 10, fett: true});
      });
      y += 21;
    }
  }

  /* Bedingungen */
  const bed = [['Lufttemperatur', zahl(c.e_t), zahl(c.a_t), '°C'], ['Luftdruck am Messort', zahl(c.e_p), zahl(c.a_p), 'hPa']].filter(z => z[1] != null || z[2] != null);
  if (bed.length || c.e_at || c.a_at) {
    y += 3; titel('Messbedingungen');
    t('Eingangsmessung', 128, y, {fett: true, align: 'right'}); t('Ausgangsmessung', R - 3, y, {fett: true, align: 'right'}); y += 7;
    for (const [a, e, z, u] of bed) { t(a, L + 3, y, {farbe: grau}); t(e == null ? '–' : n(e) + ' ' + u, 128, y, {align: 'right'}); t(z == null ? '–' : n(z) + ' ' + u, R - 3, y, {align: 'right'}); y += 6.5; }
    t('Ergebnis eingetragen', L + 3, y, {farbe: grau}); t(c.e_at ? zeit(c.e_at) : '–', 128, y, {align: 'right'}); t(c.a_at ? zeit(c.a_at) : '–', R - 3, y, {align: 'right'});
  }

  /* Fuß */
  strich(279);
  t('Messwerte mit einem mobilen Leistungsmessgerät ermittelt.' + (reifen ? ' Der berechnete Raddurchmesser gilt für einen neuen Reifen.' : ''), L, 284.5, {g: 8.5, farbe: grau});
  t('Erstellt am ' + zeit(Date.now()), L, 289, {g: 8.5, farbe: grau});
  doc.setProperties({title: 'Leistungsmessung ' + (kz || ok(c.name)), creator: 'Insoric-Datenerfassung'});
  return doc.output('blob');
}
