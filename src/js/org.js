// Organisationsstruktur: Ebenen von oben nach unten.
// Eine weitere Ebene braucht nur einen Eintrag hier: Die Spalte der Flächenliste wird dann eingelesen, und Auswertung,
// Filter, Raumlisten, Raumfenster und Datenprüfung berücksichtigen sie. Ebenen ohne Angaben in den Daten werden nicht gezeigt.
// ohneUeber: Die Ebene darf ohne Angabe der Ebene direkt darüber stehen (eine Professur ohne Labor ist kein Fehler).
export const ORG = [
  {id: 'laborbereich', name: 'Laborbereich', mehrzahl: 'Laborbereiche', spalte: /^laborbereich$/},
  {id: 'labor', name: 'Labor', mehrzahl: 'Labore', spalte: /^labor$/},
  {id: 'professur', name: 'Professur', mehrzahl: 'Professuren', spalte: /^professur$/, ohneUeber: true}
];
/** Auswahlwert für „ohne Zuordnung“ (leer bedeutet: alle) */
export const OHNE = '-ohne-';
/** Zuordnung eines Raums aus einer Quelle mit einem Feld je Ebene; nicht belegte Ebenen sind leer. */
export const orgAus = f => Object.fromEntries(ORG.map(e => [e.id, f(e.id) || '']));
export const passtOrg = (r, wahl) => ORG.every(e => !wahl[e.id] || r.org[e.id] === (wahl[e.id] === OHNE ? '' : wahl[e.id]));
/** Ebenen, die in den Räumen vorkommen – nur diese werden als Spalten gezeigt */
export const orgEbenen = raeume => ORG.filter(e => raeume.some(r => r.org[e.id]));
export const orgText = r => ORG.map(e => r.org[e.id]).join(' ');
/** Namen der Ebenen als Aufzählung: „Laborbereich, Labor und Professur“ */
export const orgNamen = () => ORG.length < 2 ? ORG.map(e => e.name).join('') : ORG.slice(0, -1).map(e => e.name).join(', ') + ' und ' + ORG[ORG.length - 1].name;
