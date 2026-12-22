// Wortkette – Spielablauf. Wortlisten kommen aus daten/<kategorie>.js (WORTLISTEN.<schluessel>).
'use strict';
(() => {
  const SPEICHER = 'wortkette.v1';
  // Kategorien je Sprache in Startschirm-Reihenfolge; fehlt die Datendatei, steht dort „folgt“.
  // Gleiche Stelle = gleiche Art (tiere ↔ animals): beim Sprachwechsel bleibt die Art erhalten.
  const KATEGORIEN = {
    de: [['tiere', 'Tiere'], ['pflanzen', 'Pflanzen'], ['geografie', 'Geografie'], ['laender', 'Länder'],
      ['staedte', 'Städte'], ['fluesse', 'Flüsse']],
    en: [['animals', 'Animals'], ['plants', 'Plants']],
  };
  // Alle Texte der Oberfläche; k ist die Kategorie (name, einzahl, mehrzahl, ein, kein, eins aus der Datendatei)
  const TEXTE = {
    de: {
      titel: 'Wortkette', menue: 'Menü', du: 'Du', pc: 'PC', tipp: 'Tipp', aufgeben: 'Aufgeben', zahl: 'de-DE',
      regel: 'Abwechselnd ein Wort nennen. Jedes neue Wort beginnt mit dem <b>letzten Buchstaben</b> des vorigen. ' +
        'Kein Wort zweimal. Wer nichts mehr weiß, verliert. Ä, Ö, Ü zählen wie A, O, U, ß wie S.',
      spielMit: 'Spiel mit', werBeginnt: 'Wer beginnt?', computer: 'Computer', ich: 'Ich', pcSpielt: 'Computer spielt',
      leicht: 'leicht', normal: 'normal', schwer: 'schwer', gemischt: 'gemischt', gemein: 'gemein',
      los: 'Los geht’s', zurueck: 'Zurück zum Spiel', eigene: 'Eigene Wörter (antippen zum Löschen)',
      spracheWechseln: 'Sprache wechseln · Language', folgt: 'folgt', deinWort: 'Dein Wort',
      nochmal: 'Nochmal', einst: 'Einstellungen', gilt: 'Gilt – merken', aendern: 'Ändern',
      duBistDran: 'Du bist dran.', ganzesWort: 'Bitte ein ganzes Wort eingeben.', oder: ' oder ',
      wahl: (a, b) => `Weiter mit <b>${a}</b> oder <b>${b}</b> – Du hast die Wahl.`,
      mussBeginnen: (a, b) => `Das Wort muss mit ${a} oder ${b} beginnen.`,
      bekannte: k => 'bekannte ' + (k.mehrzahl || k.name),
      stand: (n, r, a, b) => `Kette ${n} · Rekord ${r}<br>Du ${a} : ${b} PC`,
      nenne: k => `Nenne ${k.ein}.`,
      ersatz: (k, statt, b) => `Mit ${statt} beginnt ${k.kein} – weiter mit <b>${b}</b>.`,
      pcVerliert: (k, b) => `Mir fällt ${k.kein} mit <b>${b}</b> mehr ein – Du gewinnst!`,
      schonDran: w => `<b>${w}</b> war schon dran.`,
      unbekannt: (k, w) => `<b>${w}</b> kenne ich nicht als ${k.einzahl}.`,
      tippLeer: (k, b) => `Ich kenne auch ${k.keinen || k.kein} mit ${b} mehr. Weißt Du ${k.eins}?`,
      tippText: (bild, n) => `Tipp: <span class="tipp">${bild}</span> (${n} Buchstaben)`,
      remis: (k, b) => `Ich kenne auch ${k.keinen || k.kein} mit <b>${b}</b> mehr – unentschieden.`,
      moeglich: l => `Möglich gewesen wären z. B. ${l}.`,
      kette: (n, rek) => `Kette: ${n} ${n === 1 ? 'Wort' : 'Wörter'}${rek ? ' – neuer Rekord!' : ''}`,
      info: (zahl, k, e) => `${zahl} ${k.mehrzahl || k.name} bekannt` + (e ? `, davon ${e} eigene` : '') + '.',
    },
    en: {
      titel: 'Word Chain', menue: 'Menu', du: 'You', pc: 'PC', tipp: 'Hint', aufgeben: 'Give up', zahl: 'en-GB',
      regel: 'Take turns naming a word. Each new word starts with the <b>last letter</b> of the previous one. ' +
        'No word may be used twice. Whoever runs out of words loses.',
      spielMit: 'Play with', werBeginnt: 'Who starts?', computer: 'Computer', ich: 'Me', pcSpielt: 'Computer plays',
      leicht: 'easy', normal: 'normal', schwer: 'hard', gemischt: 'mixed', gemein: 'nasty',
      los: 'Let’s go', zurueck: 'Back to the game', eigene: 'Your own words (tap to delete)',
      spracheWechseln: 'Change language · Sprache', folgt: 'coming', deinWort: 'Your word',
      nochmal: 'Play again', einst: 'Settings', gilt: 'Accept – remember', aendern: 'Change',
      duBistDran: 'Your turn.', ganzesWort: 'Please enter a whole word.', oder: ' or ',
      wahl: (a, b) => `Go on with <b>${a}</b> or <b>${b}</b> – your choice.`,
      mussBeginnen: (a, b) => `The word must start with ${a} or ${b}.`,
      bekannte: k => 'common ' + k.mehrzahl,
      stand: (n, r, a, b) => `Chain ${n} · Best ${r}<br>You ${a} : ${b} PC`,
      nenne: k => `Name ${k.ein}.`,
      ersatz: (k, statt, b) => `No ${k.einzahl} starts with ${statt} – go on with <b>${b}</b>.`,
      pcVerliert: (k, b) => `I can’t think of another ${k.einzahl} starting with <b>${b}</b> – you win!`,
      schonDran: w => `<b>${w}</b> has already been used.`,
      unbekannt: (k, w) => `I don’t know <b>${w}</b> as ${k.ein}.`,
      tippLeer: (k, b) => `I don’t know any more ${k.mehrzahl} starting with ${b} either. Do you?`,
      tippText: (bild, n) => `Hint: <span class="tipp">${bild}</span> (${n} letters)`,
      remis: (k, b) => `I don’t know any more ${k.mehrzahl} starting with <b>${b}</b> either – it’s a draw.`,
      moeglich: l => `You could have said ${l}, for example.`,
      kette: (n, rek) => `Chain: ${n} ${n === 1 ? 'word' : 'words'}${rek ? ' – new record!' : ''}`,
      info: (zahl, k, e) => `${zahl} ${k.mehrzahl} known` + (e ? `, ${e} of them your own` : '') + '.',
    },
  };
  let T = TEXTE.de;
  const $ = id => document.getElementById(id);

  // ---------- Wörter ----------
  // Vergleich in Regelschreibweise: Umlaute und ß bleiben (MOEWE ist nicht MÖWE).
  const norm = s => s.toLowerCase().replace(/[^a-zäöüß]/g, '');
  const BASIS = { 'Ä': 'A', 'Ö': 'O', 'Ü': 'U' };
  // Kettenbuchstabe am Wortanfang: Ä/Ö/Ü zählen wie A/O/U (ÄSCHE passt auf A)
  const anfang = n => BASIS[n[0].toUpperCase()] || n[0].toUpperCase();
  const basisVon = c => (c === 'ß' || c === 'ẞ' ? 'S' : (BASIS[c.toUpperCase()] || c.toUpperCase()));
  // Kettenbuchstabe: der letzte Buchstabe; beginnt damit kein Wort der Liste (PHLOX, ILEX),
  // gilt der vorletzte usw. Liefert die Stelle in den angezeigten Zeichen, damit der richtige Stein grün wird.
  function kettenStelle(zeichen) {
    let letzte = -1;
    for (let i = zeichen.length - 1; i >= 0; i--) {
      if (!/[A-Za-zÄÖÜäöüßẞ]/.test(zeichen[i])) continue;
      if (letzte < 0) letzte = i;
      const b = basisVon(zeichen[i]);
      if (proBuchstabe[b]) return { i, b, ersatz: i !== letzte, statt: basisVon(zeichen[letzte]) };
    }
    return { i: letzte, b: basisVon(zeichen[letzte]), ersatz: false };
  }
  // Wahlregel (2026-12-18, nur Englisch: Liste hat wahl: 'Y'): Endet ein Wort auf Y, darf das nächste
  // mit Y ODER mit dem vorletzten Buchstaben beginnen (BUTTERFLY → L oder Y). erlaubt = mögliche Anfangsbuchstaben.
  function kettenRegel(wort) {
    const zeichen = [...gross(wort)];
    const k = kettenStelle(zeichen);
    if (kat.wahl && !k.ersatz && k.b === kat.wahl) {
      for (let j = k.i - 1; j >= 0; j--) {
        if (!/[A-Za-zÄÖÜäöüßẞ]/.test(zeichen[j])) continue;
        const b = basisVon(zeichen[j]);
        if (b !== k.b && proBuchstabe[b]) return { ...k, erlaubt: [b, k.b], j };
        break;
      }
    }
    return { ...k, erlaubt: [k.b] };
  }
  const gross = w => [...w].map(c => (c === 'ß' ? 'ẞ' : c.toUpperCase())).join('');
  // Gelernte Wörter: jedes Teilwort groß (TRÄNENDES HERZ → Tränendes Herz, ORANG-UTAN → Orang-Utan)
  const schoen = w => w.toLowerCase().replace(/(^|[ -])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
  const zufall = a => a[Math.floor(Math.random() * a.length)];

  // ---------- Speicher ----------
  const daten = Object.assign({ einst: {}, gelernt: {}, rekord: {}, siege: {} }, lesen());
  daten.einst = Object.assign({ sprache: 'de', kategorie: 'tiere', beginn: 'computer', staerke: 'normal' }, daten.einst);
  function lesen() { try { return JSON.parse(localStorage.getItem(SPEICHER)) || {}; } catch { return {}; } }
  function sichern() { try { localStorage.setItem(SPEICHER, JSON.stringify(daten)); } catch { /* privat-Modus */ } }

  // ---------- Zustand ----------
  let kat, liste, proBuchstabe, bekannt;            // Wortbestand der Kategorie
  let kette, genutzt, pflicht, amZug, tipp, frage;  // laufendes Spiel
  let erlaubt = [];                                 // erlaubte Anfangsbuchstaben; pflicht nur, wenn es genau einer ist
  let offeneWahl = null;                            // Zeile mit Doppelwahl, bis das nächste Wort sie entscheidet
  let spielKat = null;                              // Kategorie des laufenden Spiels

  function ladeKategorie(key) {
    kat = { key, ...WORTLISTEN[key] };
    liste = new Map(); proBuchstabe = {}; bekannt = new Set();
    // Mehrwortnamen stehen in den Listen mit _ (Tränendes_Herz), angezeigt mit Leerzeichen
    const woerter = t => (t || '').split(/\s+/).filter(Boolean).map(w => w.replace(/_/g, ' '));
    // Sammelkategorien (Geografie) übernehmen zusätzlich die Listen aus kat.aus (Länder, Städte, Flüsse)
    const teile = [kat, ...(kat.aus || []).map(k => WORTLISTEN[k]).filter(Boolean)];
    const alle = f => teile.flatMap(t => woerter(t[f]));
    for (const w of [...alle('woerter'), ...alle('bekannt'), ...(daten.gelernt[key] || [])]) {
      const n = norm(w);
      if (n.length < 2 || liste.has(n)) continue;
      liste.set(n, w);
      (proBuchstabe[anfang(n)] ||= []).push(n);
    }
    for (const w of alle('bekannt')) bekannt.add(norm(w));
  }

  const frei = n => !genutzt.has(n);
  const kandidaten = bs => (bs.length ? bs.flatMap(b => proBuchstabe[b] || []) : [...liste.keys()]).filter(frei);
  const passt = n => !erlaubt.length || erlaubt.includes(anfang(n));
  const zeigeB = () => erlaubt.join(T.oder);
  // Antworten, die ein Wort dem Gegner noch lässt (bei Wahl: beide Buchstaben zusammen)
  const antworten = (w, ohne) => kettenRegel(w).erlaubt.reduce((s, b) => s + rest(b, ohne), 0);
  const rest = (b, ohne) => (proBuchstabe[b] || []).reduce((s, n) => s + (n !== ohne && frei(n) ? 1 : 0), 0);

  // Wortwahl des Computers je nach Stärke
  function waehle(kand) {
    const st = daten.einst.staerke;
    let pool = kand;
    if (st === 'leicht' || (st === 'normal' && Math.random() < .6)) {
      const bek = kand.filter(n => bekannt.has(n));
      if (bek.length) pool = bek;
    }
    const bew = pool.map(n => ({ n, r: antworten(liste.get(n), n) }));
    let fair = bew.filter(b => b.r > 0);                    // nie ein Wort, auf das es gar keine Antwort gibt
    if (!fair.length) fair = bew;
    if (st === 'leicht') fair = fair.filter(b => b.r >= 15).length ? fair.filter(b => b.r >= 15) : fair;
    if (st === 'schwer') {                                  // Endbuchstaben mit den wenigsten Antworten
      fair.sort((a, b) => a.r - b.r);
      fair = fair.slice(0, Math.max(3, Math.ceil(fair.length / 4)));
    }
    return zufall(fair).n;
  }

  // ---------- Darstellung ----------
  const kette$ = $('kette'), eingabeZeile = $('eingabeZeile'), eingabe = $('eingabe'), meldung = $('meldung');

  function kacheln(box, zeichen, opt = {}) {
    // Steingröße nach dem längsten Teilwort (bei TRÄNENDES HERZ also 9, nicht 14)
    box.style.setProperty('--n', Math.max(1, ...zeichen.join('').split(' ').map(s => [...s].length)));
    box.innerHTML = '';
    // Jedes Teilwort (TRÄNENDES | HERZ) ist eine eigene Gruppe: Umbruch dann am Leerzeichen, nicht im Wort
    let gruppe = null;
    const neueGruppe = () => { gruppe = document.createElement('span'); gruppe.className = 'teilwort'; box.appendChild(gruppe); };
    neueGruppe();
    zeichen.forEach((c, i) => {
      if (c === ' ') { neueGruppe(); return; }
      const k = document.createElement('span');
      k.className = 'k';
      if (c === '-') k.classList.add('strich');
      if ((opt.bindAnfang && i === 0) || i === opt.bindStelle) k.classList.add('bind');
      if (i === opt.halbStelle) k.classList.add('halb');
      if (opt.extra && opt.extra[i]) k.classList.add(...opt.extra[i].split(' '));
      k.dataset.i = i;
      if (c.length > 1) {                     // Doppelstein L/Y
        k.classList.add('doppel');
        k.innerHTML = c.split('/').map(x => `<span>${x}</span>`).join('');
      } else k.textContent = c === '-' ? '–' : c;
      gruppe.appendChild(k);
    });
  }

  function zeileAnhaengen(wort, wer, stelle, halb, neu = true) {
    const z = document.createElement('div');
    z.className = 'zeile ' + wer + (neu ? ' neu' : '');
    z.innerHTML = `<span class="wer">${wer === 'pc' ? T.pc : T.du}</span><div class="kacheln"></div>`;
    kacheln(z.lastChild, [...gross(wort)], { bindAnfang: kette.length > 1, bindStelle: stelle, halbStelle: halb });
    kette$.insertBefore(z, eingabeZeile);
    return z;
  }

  function denkZeile() {
    const z = document.createElement('div');
    z.className = 'zeile pc denkt';
    z.innerHTML = `<span class="wer">${T.pc}</span><div class="kacheln"></div>`;
    kacheln(z.lastChild, ['•', '•', '•'], { extra: ['punkt', 'punkt', 'punkt'] });
    kette$.insertBefore(z, eingabeZeile);
    nachUnten();
    return z;
  }

  function zeigeEingabe() {
    const getippt = [...gross(eingabe.value)];
    let z = pflicht ? [pflicht, ...getippt] : getippt, bind = !!pflicht;
    if (erlaubt.length > 1) {                // Wahl: Doppelstein, bis der erste Buchstabe getippt ist
      z = getippt.length ? getippt : [erlaubt.join('/')];
      bind = !getippt.length || erlaubt.includes(basisVon(getippt[0]));
    }
    const extra = z.map(() => '');
    z.push(''); extra.push('leer cursor');
    kacheln($('eingabeKacheln'), z, { bindAnfang: bind, extra });
  }

  function nachUnten() { requestAnimationFrame(() => { kette$.scrollTop = kette$.scrollHeight; }); }

  function stand() {
    $('kopfKat').textContent = kat.name;
    const s = daten.siege[kat.key] || { ich: 0, pc: 0 };
    $('stand').innerHTML = T.stand(kette.length, daten.rekord[kat.key] || 0, s.ich, s.pc);
  }

  function melde(html, art = '') { meldung.innerHTML = art ? `<span class="${art}">${html}</span>` : html; }

  function knoepfe() {
    const ich = amZug === 'ich';
    $('btnOk').disabled = !ich; $('btnTipp').disabled = !ich; $('btnAufgeben').disabled = !ich;
    $('spielKnoepfe').hidden = amZug === 'ende';
    eingabeZeile.classList.toggle('wartet', amZug === 'pc');
    eingabeZeile.hidden = amZug === 'ende';
  }

  // ---------- Ablauf ----------
  function neuesSpiel() {
    ladeKategorie(daten.einst.kategorie);
    spielKat = kat.key;
    kette = []; genutzt = new Set(); pflicht = ''; erlaubt = []; offeneWahl = null; tipp = null; frage = null;
    kette$.querySelectorAll('.zeile:not(#eingabeZeile)').forEach(z => z.remove());
    eingabe.value = ''; melde('');
    $('start').hidden = true;
    stand();
    if (daten.einst.beginn === 'computer') computerZug();
    else { melde(T.nenne(kat)); spielerZug(); }
  }

  function annehmen(n, wort, wer) {
    kette.push({ wort, wer });
    genutzt.add(n);
    // Hatte das vorige Wort eine Wahl, ist sie jetzt entschieden: gewählter Stein kräftig grün, der andere normal
    if (offeneWahl) {
      const { zeile, j, i, a } = offeneWahl, gew = anfang(n) === a;
      zeile.querySelector(`[data-i="${j}"]`).classList.remove('halb');
      if (gew) {
        zeile.querySelector(`[data-i="${j}"]`).classList.add('bind');
        zeile.querySelector(`[data-i="${i}"]`).classList.remove('bind');
      }
      offeneWahl = null;
    }
    const k = kettenRegel(wort);
    erlaubt = k.erlaubt;
    pflicht = erlaubt.length === 1 ? erlaubt[0] : '';
    tipp = null; frage = null;
    const z = zeileAnhaengen(wort, wer, k.i, k.j);
    if (erlaubt.length > 1) { offeneWahl = { zeile: z, j: k.j, i: k.i, a: erlaubt[0] }; melde(T.wahl(...erlaubt)); }
    if (k.ersatz) melde(T.ersatz(kat, k.statt, k.b));
    stand();
    if (wer === 'ich') computerZug(); else spielerZug();
  }

  function spielerZug() {
    amZug = 'ich';
    eingabe.value = '';
    zeigeEingabe(); knoepfe(); nachUnten();
    eingabe.focus({ preventScroll: true });
  }

  function computerZug() {
    amZug = 'pc'; knoepfe(); zeigeEingabe();
    if (!kette.length) melde('');
    const denkt = denkZeile();
    setTimeout(() => {
      denkt.remove();
      const kand = kandidaten(erlaubt);
      if (!kand.length) {
        return ende('ich', T.pcVerliert(kat, zeigeB()));
      }
      const n = waehle(kand);
      if (kette.length) melde(''); else melde(T.duBistDran);
      annehmen(n, liste.get(n), 'pc');
    }, 600 + Math.random() * 600);
  }

  // Findet das getippte Wort in der Liste. Der Pflichtbuchstabe steht schon da; wer ihn nochmal tippt
  // („ELEFANT“ statt „LEFANT“) oder einen Umlaut meint (A → Äsche), wird trotzdem verstanden.
  // Ersatzschreibungen (oe für ö, ss für ß) gelten nicht.
  function finde(text) {
    const vers = pflicht ? [pflicht + text, (({ A: 'Ä', O: 'Ö', U: 'Ü' })[pflicht] || '') + text, text] : [text];
    let schonDa = null;
    for (const v of vers) {
      const n = norm(v);
      if (n.length < 2 || !passt(n) || !liste.has(n)) continue;
      if (frei(n)) return { n, wort: liste.get(n) };
      schonDa ||= { n, wort: liste.get(n), doppelt: true };
    }
    return schonDa;
  }

  function pruefen() {
    if (amZug !== 'ich') return;
    const text = eingabe.value.replace(/[^A-Za-zÄÖÜäöüß -]/g, '').replace(/ +/g, ' ').trim();
    const ganz = (pflicht + text).replace(/^[- ]+|[- ]+$/g, '');
    if (norm(ganz).length < 2) return wackeln(T.ganzesWort);
    if (erlaubt.length > 1 && !passt(norm(ganz))) return wackeln(T.mussBeginnen(...erlaubt));
    const f = finde(text);
    if (f && f.doppelt) return wackeln(T.schonDran(gross(f.wort)));
    if (f) return annehmen(f.n, f.wort, 'ich');
    // unbekannt: fragen, ob es gelten soll
    frage = schoen(ganz);
    melde(`${T.unbekannt(kat, gross(frage))}
      <div class="knopfzeile"><button id="btnGilt" class="haupt">${T.gilt}</button>
      <button id="btnAendern">${T.aendern}</button></div>`);
    $('btnGilt').onclick = lernen;
    $('btnAendern').onclick = () => { frage = null; melde(''); eingabe.focus(); };
  }

  function lernen() {
    if (!frage) return;
    const n = norm(frage);
    (daten.gelernt[kat.key] ||= []).push(frage);
    sichern();
    liste.set(n, frage);
    (proBuchstabe[anfang(n)] ||= []).push(n);
    melde('');
    annehmen(n, frage, 'ich');
  }

  function wackeln(text) {
    melde(text, 'fehler');
    eingabeZeile.classList.remove('wackeln'); void eingabeZeile.offsetWidth; eingabeZeile.classList.add('wackeln');
    eingabe.focus();
  }

  function zeigeTipp() {
    if (amZug !== 'ich') return;
    if (!tipp) {
      const kand = kandidaten(erlaubt);
      if (!kand.length) return melde(T.tippLeer(kat, zeigeB()));
      const bek = kand.filter(n => bekannt.has(n));
      const n = zufall(bek.length ? bek : kand);
      tipp = { zeichen: [...gross(liste.get(n))], offen: pflicht ? 2 : 1 };
    } else tipp.offen++;
    const z = tipp.zeichen;
    const bild = z.map((c, i) => (i < tipp.offen || c === '-' ? c : c === ' ' ? ' ' : '_')).join(' ');
    melde(T.tippText(bild, z.filter(c => c !== '-' && c !== ' ').length));
    eingabe.focus();
  }

  function aufgeben() {
    if (amZug !== 'ich') return;
    const kand = kandidaten(erlaubt);
    if (!kand.length) return ende(null, T.remis(kat, zeigeB()));
    const bek = kand.filter(n => bekannt.has(n));
    const bsp = [...(bek.length ? bek : kand)].sort(() => Math.random() - .5).slice(0, 3).map(n => liste.get(n));
    ende('pc', T.moeglich(bsp.join(', ')));
  }

  function ende(sieger, text) {
    amZug = 'ende';
    const s = (daten.siege[kat.key] ||= { ich: 0, pc: 0 });
    if (sieger) s[sieger]++;
    const neuRekord = kette.length > (daten.rekord[kat.key] || 0);
    if (neuRekord) daten.rekord[kat.key] = kette.length;
    sichern(); stand(); knoepfe();
    melde(`${text}<br>${T.kette(kette.length, neuRekord)}
      <div class="knopfzeile"><button id="btnNochmal" class="haupt">${T.nochmal}</button>
      <button id="btnEinst">${T.einst}</button></div>`);
    $('btnNochmal').onclick = neuesSpiel;
    $('btnEinst').onclick = zeigeStart;
    nachUnten();
  }

  // ---------- Startschirm ----------
  // Feste Texte der Seite in der gewählten Sprache (Elemente mit data-t)
  function texteSetzen() {
    T = TEXTE[daten.einst.sprache] || TEXTE.de;
    document.documentElement.lang = daten.einst.sprache;
    document.title = T.titel;
    document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = T[el.dataset.t]; });
    eingabe.setAttribute('aria-label', T.deinWort);
  }

  // Vorgeschaltete Sprachwahl (beim Öffnen und über „Sprache wechseln“)
  function zeigeSprache() {
    document.querySelectorAll('[data-sprache]').forEach(b => b.classList.toggle('haupt', b.dataset.sprache === daten.einst.sprache));
    $('start').hidden = true;
    $('sprachWahl').hidden = false;
  }

  function spracheWaehlen(sprache) {
    const alt = KATEGORIEN[daten.einst.sprache] || KATEGORIEN.de;
    const stelle = Math.max(0, alt.findIndex(([key]) => key === daten.einst.kategorie));
    daten.einst.sprache = sprache;
    const neu = KATEGORIEN[sprache];
    if (!neu.some(([key]) => key === daten.einst.kategorie)) daten.einst.kategorie = (neu[stelle] || neu[0])[0];
    sichern(); texteSetzen();
    $('sprachWahl').hidden = true;
    zeigeStart();
  }

  function zeigeStart() {
    const box = $('wahlKategorie');
    box.innerHTML = '';
    for (const [key, name] of KATEGORIEN[daten.einst.sprache]) {
      const b = document.createElement('button');
      b.dataset.wert = key;
      b.innerHTML = window.WORTLISTEN[key] ? name : `${name}<small>${T.folgt}</small>`;
      b.disabled = !window.WORTLISTEN[key];
      box.appendChild(b);
    }
    box.dataset.einst = 'kategorie';
    document.querySelectorAll('.wahl[data-einst]').forEach(w => {
      w.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.wert === daten.einst[w.dataset.einst]));
    });
    ladeKategorie(daten.einst.kategorie);
    $('leichtText').textContent = T.bekannte(kat);
    const eigene = daten.gelernt[kat.key] || [];
    $('startInfo').textContent = T.info(liste.size.toLocaleString(T.zahl), kat, eigene.length);
    $('eigeneBox').hidden = !eigene.length;
    $('eigene').innerHTML = '';
    eigene.forEach((w, i) => {
      const b = document.createElement('button');
      b.textContent = w + ' ×';
      b.onclick = () => { eigene.splice(i, 1); sichern(); zeigeStart(); };
      $('eigene').appendChild(b);
    });
    // Zurück nur ins Spiel derselben Kategorie (sonst passt die geladene Liste nicht mehr)
    $('btnZurueck').hidden = !(kette && kette.length && amZug !== 'ende' && kat.key === spielKat);
    $('start').hidden = false;
  }

  document.querySelector('.karte').addEventListener('click', e => {
    const b = e.target.closest('.wahl button');
    if (!b || b.disabled) return;
    daten.einst[b.parentElement.dataset.einst] = b.dataset.wert;
    sichern(); zeigeStart();
  });

  // ---------- Bedienung ----------
  eingabe.addEventListener('input', () => {
    if (amZug !== 'ich') { eingabe.value = ''; return; }
    const sauber = eingabe.value.replace(/[^A-Za-zÄÖÜäöüß -]/g, '').replace(/ {2,}/g, ' ').replace(/^ /, '');
    if (sauber !== eingabe.value) eingabe.value = sauber;
    if (frage) { frage = null; melde(''); }
    zeigeEingabe(); nachUnten();
  });
  eingabe.addEventListener('keydown', e => {
    if (e.key === 'Enter') { e.preventDefault(); pruefen(); }
  });
  eingabe.addEventListener('focus', () => eingabeZeile.classList.add('aktiv'));
  eingabe.addEventListener('blur', () => eingabeZeile.classList.remove('aktiv'));
  $('btnOk').onclick = pruefen;   // „Gilt – merken“ nur über den eigenen Knopf
  $('btnTipp').onclick = zeigeTipp;
  $('btnAufgeben').onclick = aufgeben;
  $('btnMenue').onclick = zeigeStart;
  $('btnSprache').onclick = zeigeSprache;
  document.querySelectorAll('[data-sprache]').forEach(b => { b.onclick = () => spracheWaehlen(b.dataset.sprache); });
  $('btnStart').onclick = neuesSpiel;
  $('btnZurueck').onclick = () => { $('start').hidden = true; if (amZug === 'ich') eingabe.focus(); };
  // Knöpfe sollen das Textfeld nicht verlassen (sonst klappt am Handy die Tastatur zu und wieder auf)
  $('spielKnoepfe').addEventListener('mousedown', e => e.preventDefault());

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  kette = []; amZug = 'ende';
  texteSetzen();
  zeigeSprache();
})();
