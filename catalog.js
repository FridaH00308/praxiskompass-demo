// Bewertungsskalen der App. Der Kriterienkatalog liegt in catalog-bausteine.js.
// Skalen exakt laut neuer Excel.
// Gewichtung G: 1–3 laut Excel; 0 = "Betrifft MA nicht" ist eine sinnvolle Ergänzung
// (bei 312 Kriterien betrifft nicht jedes jeden MA) und fließt mit 0 in die Wertung ein.
window.G_SCALE = [
  { v: 0, label: "Betrifft MA nicht", short: "–" },
  { v: 1, label: "gering wichtig",    short: "1" },
  { v: 2, label: "wichtig",           short: "2" },
  { v: 3, label: "sehr wichtig",      short: "3" },
];
window.B_SCALE = [
  { v: 1, label: "unzureichend",            short: "1" },
  { v: 2, label: "verbesserungsbedürftig",  short: "2" },
  { v: 3, label: "solide",                  short: "3" },
  { v: 4, label: "gut",                     short: "4" },
  { v: 5, label: "sehr gut",                short: "5" },
];
