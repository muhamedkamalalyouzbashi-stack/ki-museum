// Prüft exponate.js auf Fehler, bevor du die Änderungen hochlädst.
// Starten im Terminal, im Ordner ki-museum:   node pruefen.mjs
// Rot (✘) = muss repariert werden, sonst funktioniert das Museum nicht richtig.
// Gelb (⚠) = bitte anschauen, das Museum läuft aber.

const MOTIVE = ['alltag', 'arzt', 'bild', 'blitz', 'chat', 'check', 'controller', 'gesicht', 'herz', 'karte', 'lernen',
  'mensch', 'netz', 'prompt', 'quelle', 'schloss', 'schule', 'sprache', 'stimme', 'waage'];
const SPIELE = ['trainieren', 'echt-oder-ki', 'prompt-detektiv', 'prompt-werkstatt'];
const PFLICHT = ['id', 'titel', 'farbe', 'motiv', 'text', 'merke', 'frage', 'antworten', 'richtig', 'erklaerung'];

const fehler = [], hinweise = [];
const rot = t => fehler.push(t), gelb = t => hinweise.push(t);

let daten;
try {
  daten = await import(new URL('./exponate.js?' + Date.now(), import.meta.url));
} catch (e) {
  const { spawnSync } = await import('node:child_process'), { readFileSync } = await import('node:fs');
  const check = spawnSync(process.execPath, ['--check', '--input-type=module'], { input: readFileSync(new URL('./exponate.js', import.meta.url)), encoding: 'utf8' });
  const ort = /\[stdin\]:(\d+)/.exec(check.stderr || '') || /exponate\.js:(\d+)/.exec(e.stack || '');
  console.log('\n✘ exponate.js lässt sich nicht lesen. Das Museum bleibt so weiß.');
  console.log('  ' + (ort ? 'Schau in Zeile ' + ort[1] + ' oder in der Zeile davor. ' : '') + 'Meldung: ' + e.message);
  console.log('  Häufige Ursachen: fehlendes Komma, fehlendes Anführungszeichen \' oder eine Klammer zu viel/zu wenig.\n');
  process.exit(1);
}

const { MUSEUM, RAEUME, PRUEFUNG } = daten;
const heute = new Date(), bald = new Date(); bald.setMonth(bald.getMonth() + 6);
const bisDatum = s => { const m = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(String(s || '').trim()); return m ? new Date(+m[3], m[2] - 1, +m[1], 23, 59, 59) : null; };
const istUrl = u => { try { return new URL(u).protocol === 'https:'; } catch { return false; } };
const antwortenOk = (ort, antworten, richtig, anzahl) => {
  if (!Array.isArray(antworten) || !antworten.length) return rot(ort + ': „antworten“ fehlt oder ist leer.');
  if (anzahl && antworten.length !== anzahl) rot(ort + ': Es müssen genau ' + anzahl + ' Antworten sein, es sind ' + antworten.length + '.');
  if (!Number.isInteger(richtig) || richtig < 0 || richtig >= antworten.length)
    rot(ort + ': „richtig“ ist ' + JSON.stringify(richtig) + '. Erlaubt ist 0 bis ' + (antworten.length - 1) + ' (0 = erste Antwort).');
};

// Museum
if (!MUSEUM) rot('MUSEUM fehlt.');
else {
  if (!MUSEUM.pruefwort) rot('MUSEUM: „pruefwort“ fehlt. Ohne Prüfwort gibt es keine Codes.');
  if (!MUSEUM.autor) gelb('MUSEUM: „autor“ fehlt.');
}

// Räume und Exponate
const ids = new Map();
if (!Array.isArray(RAEUME) || !RAEUME.length) rot('RAEUME fehlt oder ist leer.');
else RAEUME.forEach((r, k) => {
  const raum = 'Raum ' + (k + 1) + (r.titel ? ' („' + r.titel + '“)' : '');
  if (!r.titel) rot(raum + ': „titel“ fehlt.');
  if (!Array.isArray(r.ziele) || !r.ziele.length) gelb(raum + ': keine Lernziele („ziele“).');
  else r.ziele.forEach((z, i) => { if (!/^Ich\s/.test(z)) gelb(raum + ', Ziel ' + (i + 1) + ': sollte mit „Ich …“ beginnen.'); });
  const ex = r.exponate || [];
  if (ex.length < 3) rot(raum + ': hat ' + ex.length + ' Exponate, nötig sind mindestens 3.');
  ex.forEach((e, i) => {
    const ort = raum + ', Plakat ' + (i + 1) + (e.titel ? ' („' + e.titel + '“)' : '');
    for (const f of PFLICHT) if (e[f] === undefined || e[f] === '') rot(ort + ': „' + f + '“ fehlt.');
    if (e.id !== undefined) {
      if (!/^[a-z0-9-]+$/.test(e.id)) rot(ort + ': id „' + e.id + '“ darf nur a–z, 0–9 und - enthalten (keine Umlaute, keine Leerzeichen).');
      if (ids.has(e.id)) rot(ort + ': id „' + e.id + '“ gibt es schon bei ' + ids.get(e.id) + '. Jede id darf nur einmal vorkommen.');
      ids.set(e.id, ort);
    }
    if (e.farbe && !/^#[0-9a-fA-F]{6}$/.test(e.farbe)) rot(ort + ': farbe „' + e.farbe + '“ muss so aussehen: #2b6cb0');
    if (e.motiv && !MOTIVE.includes(e.motiv)) rot(ort + ': motiv „' + e.motiv + '“ gibt es nicht. Erlaubt: ' + MOTIVE.join(', '));
    if (e.spiel && !SPIELE.includes(e.spiel)) rot(ort + ': spiel „' + e.spiel + '“ gibt es nicht. Erlaubt: ' + SPIELE.join(', '));
    if (e.antworten !== undefined) antwortenOk(ort, e.antworten, e.richtig, 3);
    if (e.text && e.text.split(/\s+/).length > 80) gelb(ort + ': Text hat ' + e.text.split(/\s+/).length + ' Wörter. Für Kinder besser höchstens 70.');
    (e.filme || []).forEach((f, j) => {
      const fo = ort + ', Film ' + (j + 1);
      if (!f.titel) rot(fo + ': „titel“ fehlt.');
      if (!istUrl(f.url)) rot(fo + ': Link fehlt oder beginnt nicht mit https://');
      if (!f.bis) gelb(fo + ': kein „bis“-Datum. Dann merkt niemand, wenn der Film offline geht.');
      else {
        const d = bisDatum(f.bis);
        if (!d) rot(fo + ': „bis“ muss so aussehen: 1.5.2028');
        else if (d < heute) rot(fo + ': „' + f.titel + '“ ist seit ' + f.bis + ' abgelaufen und wird nicht mehr angezeigt. Bitte ersetzen oder löschen.');
        else if (d < bald) gelb(fo + ': „' + f.titel + '“ läuft am ' + f.bis + ' ab. Bald Ersatz suchen.');
      }
      if (f.quiz) (f.quiz.fragen || []).forEach((q, n) => antwortenOk(fo + ', Quizfrage ' + (n + 1), q.antworten, q.richtig));
    });
    (e.links || []).forEach((l, j) => { if (!istUrl(l.url)) rot(ort + ', Link ' + (j + 1) + ': beginnt nicht mit https://'); });
  });
});

// Wörterbuch
const W = daten.WOERTERBUCH;
if (W !== undefined) {
  if (!Array.isArray(W)) rot('WOERTERBUCH muss eine Liste [ … ] sein.');
  else { const gesehen = new Set();
    W.forEach((w, i) => { const o = 'Wörterbuch, Eintrag ' + (i + 1) + (w && w.wort ? ' („' + w.wort + '“)' : '');
      if (!w || !w.wort) rot(o + ': „wort“ fehlt.'); if (!w || !w.erklaerung) rot(o + ': „erklaerung“ fehlt.');
      if (w && w.wort) { if (gesehen.has(w.wort.toLowerCase())) gelb(o + ': das Wort steht doppelt im Wörterbuch.'); gesehen.add(w.wort.toLowerCase()); } }); }
}

// Prüfung
if (!PRUEFUNG) rot('PRUEFUNG fehlt.');
else {
  const f = PRUEFUNG.fragen || [];
  f.forEach((q, n) => antwortenOk('Prüfung, Frage ' + (n + 1), q.antworten, q.richtig));
  if (!(PRUEFUNG.mindestens > 0 && PRUEFUNG.mindestens <= f.length)) rot('Prüfung: „mindestens“ ist ' + PRUEFUNG.mindestens + ', es gibt aber ' + f.length + ' Fragen.');
  const p = PRUEFUNG.praxis;
  if (p) {
    (p.aufgaben || []).forEach((a, n) => {
      antwortenOk('Praxis-Aufgabe ' + (n + 1), a.antworten, a.richtig);
      (a.antworten || []).forEach((x, i) => { if (!x || !x.text) rot('Praxis-Aufgabe ' + (n + 1) + ', Antwort ' + (i + 1) + ': „text“ fehlt.'); else if (!x.rueckmeldung) gelb('Praxis-Aufgabe ' + (n + 1) + ', Antwort ' + (i + 1) + ': keine „rueckmeldung“.'); });
    });
    if (!(p.mindestens >= 0 && p.mindestens <= (p.aufgaben || []).length)) rot('Praxis: „mindestens“ ist ' + p.mindestens + ', es gibt aber ' + (p.aufgaben || []).length + ' Aufgaben.');
  }
}

// Ergebnis
const zahl = (RAEUME || []).reduce((s, r) => s + (r.exponate || []).length, 0);
console.log('\nGeprüft: ' + (RAEUME || []).length + ' Räume, ' + zahl + ' Plakate, ' + ((PRUEFUNG && PRUEFUNG.fragen) || []).length + ' Prüfungsfragen.\n');
fehler.forEach(t => console.log('✘ ' + t));
hinweise.forEach(t => console.log('⚠ ' + t));
if (!fehler.length && !hinweise.length) console.log('✔ Alles in Ordnung.');
else if (!fehler.length) console.log('\n✔ Keine Fehler. ' + hinweise.length + ' Hinweis(e) zum Anschauen.');
else console.log('\n' + fehler.length + ' Fehler, bitte zuerst reparieren.');
console.log('Tipp: Wenn du Texte geändert hast, danach die Stimme neu erzeugen (ki-museum-stimme/vertonen.py).\n');
process.exit(fehler.length ? 1 : 0);
