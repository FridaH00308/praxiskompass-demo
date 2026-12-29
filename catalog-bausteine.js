// Allgemeiner Kriterienkatalog für Zahnarztpraxen, aufgeteilt in Bausteine.
// Entwurf vom 26.11.2026 – fachlich noch durch eine Praxis zu prüfen.
//
// Jede Praxis kreuzt bei der Einrichtung an, welche Bausteine sie braucht.
// Jedes Kriterium hat einen festen Schlüssel ("baustein.nr"). Darüber können
// später mitgelieferte Stellenprofile ihre Gewichtungen zuordnen.
// Format je Baustein: { id, name, group: "grund"|"optional", on: vorausgewählt?, items: [[Kriterium, Beschreibung], …] }

window.CATALOG_MODULES = [
  { id: "allg", name: "Allgemeine Kompetenzen", group: "grund", on: true, items: [
    ["Veränderungs- und Anpassungsfähigkeit", "Geht offen mit Veränderungen um und setzt Neuerungen konstruktiv um."],
    ["Verantwortungsbewusstsein", "Übernimmt zuverlässig Verantwortung für Aufgaben und Entscheidungen und handelt im Sinne der Praxis."],
    ["Eigeninitiative", "Bringt eigene Ideen ein und verbessert Abläufe aus eigenem Antrieb."],
    ["Teamfähigkeit", "Arbeitet respektvoll mit Kolleginnen und Kollegen zusammen und unterstützt das Team."],
    ["Kommunikationsfähigkeit", "Kommuniziert klar, freundlich und situationsgerecht, mündlich wie schriftlich."],
    ["Konfliktfähigkeit", "Erkennt Konflikte früh und trägt zu sachlichen, fairen Lösungen bei."],
    ["Patientenorientierung", "Begegnet Patientinnen und Patienten freundlich, respektvoll und professionell."],
    ["Zuverlässigkeit", "Ist pünktlich, hält Absprachen ein und erledigt Aufgaben gewissenhaft."],
    ["Selbstorganisation", "Plant und strukturiert die eigene Arbeit und hält Termine ein."],
    ["Belastbarkeit", "Bleibt auch bei Zeitdruck und hohem Arbeitsaufkommen ruhig und leistungsfähig."],
    ["Sorgfalt und Qualität", "Arbeitet genau und achtet darauf, Aufgaben vollständig und fehlerfrei abzuschließen."],
    ["Wirtschaftliches Denken", "Geht sorgfältig mit Material und Zeit um und handelt kostenbewusst."],
    ["Digitale Kompetenz", "Nutzt die digitalen Systeme der Praxis sicher und effizient."],
    ["Lernbereitschaft", "Nimmt Feedback an und zeigt Interesse an Fort- und Weiterbildung."],
  ]},
  { id: "empf", name: "Empfang & Patientenaufnahme", group: "grund", on: true, items: [
    ["Empfang öffnen und schließen", "Bereitet den Empfang vor und schließt ihn nach Praxisschluss vollständig ab."],
    ["Patientenaufnahme", "Liest die Gesundheitskarte ein, prüft Stammdaten und Anamnese auf Aktualität."],
    ["Neupatienten anlegen", "Legt neue Patientinnen und Patienten vollständig im Praxisverwaltungssystem an."],
    ["Telefon und Rückrufe", "Nimmt Anrufe freundlich an, gibt Auskünfte und erledigt Rückrufe zuverlässig."],
    ["Terminvergabe", "Vergibt Termine passend zu Behandlung, Behandler und Zeitbedarf."],
    ["Terminplanung für Behandlungsserien", "Plant zusammenhängende Termine, z. B. für PAR-Therapie oder Zahnersatz, in der richtigen Reihenfolge."],
    ["Online-Terminbuchung und Nachrichten", "Bearbeitet Online-Buchungen sowie digitale Anfragen und Dokumente von Patienten."],
    ["Post und E-Mail", "Bearbeitet eingehende Post und E-Mails und leitet sie an die richtige Stelle weiter."],
    ["Dokumente scannen und zuordnen", "Scannt Unterlagen und ordnet sie der richtigen Patientenakte zu."],
    ["Tagesplanung", "Bereitet die Tagesliste vor und behält Verzögerungen und Notfälle im Blick."],
  ]},
  { id: "komm", name: "Patientenkommunikation & Aufklärung", group: "grund", on: true, items: [
    ["Aufklärungsbögen", "Setzt Aufklärungs- und Anamnesebögen (digital oder Papier) richtig ein und prüft sie auf Vollständigkeit."],
    ["Heil- und Kostenpläne erläutern", "Erklärt Heil- und Kostenpläne sowie Eigenanteile verständlich."],
    ["Beratung zu Privatleistungen", "Informiert sachlich über Privatleistungen und Kostenvoranschläge."],
    ["Umgang mit Beschwerden", "Nimmt Beschwerden ruhig auf, sucht Lösungen und informiert die Verantwortlichen."],
    ["Betreuung ängstlicher Patienten", "Geht einfühlsam mit Angstpatienten um und schafft Vertrauen."],
  ]},
  { id: "verw", name: "Verwaltung & Abrechnung", group: "grund", on: true, items: [
    ["Leistungserfassung", "Erfasst erbrachte Leistungen vollständig und zeitnah."],
    ["Kenntnisse BEMA", "Kennt die Abrechnungsbestimmungen für gesetzlich Versicherte."],
    ["Kenntnisse GOZ", "Kennt die Abrechnungsbestimmungen für Privatversicherte und Selbstzahler."],
    ["Heil- und Kostenpläne erstellen", "Erstellt Heil- und Kostenpläne für Zahnersatz, PAR und Kieferbruch korrekt."],
    ["Quartalsabrechnung", "Führt Prüfläufe durch und bereitet die Quartalsabrechnung mit der KZV vor."],
    ["Privatliquidation", "Erstellt Privatrechnungen bzw. übermittelt sie an die Abrechnungsstelle."],
    ["Mahnwesen", "Überwacht offene Posten und leitet Mahnschritte ein."],
    ["Kasse und Kartenzahlung", "Nimmt Zahlungen an und führt den Kassenabschluss korrekt durch."],
    ["Formulare", "Erstellt Überweisungen, Rezepte, Arbeitsunfähigkeitsbescheinigungen und Heilmittelverordnungen."],
    ["Kommunikation mit Kostenträgern", "Klärt Rückfragen mit Krankenkassen, KZV und Abrechnungsstelle."],
    ["Material bestellen", "Bestellt Verbrauchsmaterial bedarfsgerecht und prüft Lieferungen und Rechnungen."],
  ]},
  { id: "digi", name: "Digitale Praxis & Datenschutz", group: "grund", on: true, items: [
    ["Praxisverwaltungssystem", "Bedient das Praxisverwaltungssystem sicher, auch seltener genutzte Funktionen."],
    ["Elektronische Verfahren der Telematikinfrastruktur", "Nutzt elektronische Antragsverfahren, eRezept, eAU, KIM und die elektronische Patientenakte."],
    ["Dokumentation mit Textbausteinen", "Dokumentiert Behandlungen vollständig und nutzt Textbausteine sinnvoll."],
    ["Datenschutz im Praxisalltag", "Schützt Patientendaten am Empfang, am Telefon und am Bildschirm."],
    ["IT-Störungen", "Erkennt Störungen, ergreift einfache Maßnahmen und meldet sie an die zuständige Stelle."],
  ]},
  { id: "assi", name: "Behandlungsassistenz", group: "grund", on: true, items: [
    ["Behandlungszimmer vor- und nachbereiten", "Bereitet Zimmer und Behandlung vollständig vor und hinterlässt sie ordentlich."],
    ["Instrumentenkunde", "Kennt Instrumente und Materialien und reicht sie passend an."],
    ["Assistenz am Stuhl", "Assistiert vorausschauend, z. B. beim Absaugen und Halten, und entlastet die Behandlerin oder den Behandler."],
    ["Dokumentation in der Patientenakte", "Dokumentiert den Behandlungsablauf korrekt und vollständig."],
    ["Betreuung während der Behandlung", "Achtet auf das Befinden der Patienten und beruhigt bei Bedarf."],
    ["Notfallmanagement", "Kennt den Notfallablauf, die Notfallausrüstung und handelt im Notfall sicher."],
    ["Gerätestörungen", "Erkennt Störungen an Behandlungseinheit und Geräten und veranlasst die Behebung."],
  ]},
  { id: "hyg", name: "Hygiene & Aufbereitung", group: "grund", on: true, items: [
    ["Hygieneplan", "Kennt den Hygieneplan der Praxis und setzt ihn im Alltag um."],
    ["Aufbereitung von Medizinprodukten", "Reinigt, desinfiziert und sterilisiert Instrumente nach Risikoeinstufung und Vorgaben."],
    ["Geräte zur Aufbereitung", "Bedient Thermodesinfektor, Sterilisator und Siegelgerät und dokumentiert die Chargen."],
    ["Routinekontrollen und Freigabe", "Führt vorgeschriebene Prüfungen durch und gibt Chargen korrekt frei."],
    ["Flächen- und Wasserhygiene", "Desinfiziert Flächen und führt Maßnahmen zur Wasserhygiene der Behandlungseinheiten durch."],
    ["Abfallentsorgung", "Trennt und entsorgt Praxisabfälle nach den geltenden Vorgaben."],
  ]},
  { id: "roe", name: "Röntgen & Strahlenschutz", group: "grund", on: true, items: [
    ["Kenntnisse im Strahlenschutz", "Verfügt über aktuelle Kenntnisse im Strahlenschutz und hält die Fristen zur Aktualisierung ein."],
    ["Konstanzprüfungen", "Führt die vorgeschriebenen Konstanzprüfungen an Geräten und Befundmonitoren durch."],
    ["Intraorale Aufnahmen", "Erstellt Einzelbild- und Bissflügelaufnahmen in guter Qualität."],
    ["Panoramaaufnahmen", "Positioniert Patienten richtig und erstellt Panoramaschichtaufnahmen."],
    ["Röntgendokumentation", "Dokumentiert Aufnahmen vollständig und rechnet sie korrekt ab."],
    ["Bilder weitergeben", "Gibt Röntgenbilder datenschutzgerecht an Patienten und Überweiser weiter."],
  ]},
  { id: "orga", name: "Organisation & Qualitätsmanagement", group: "grund", on: true, items: [
    ["Qualitätsmanagement", "Kennt die QM-Abläufe der Praxis, wendet sie an und bringt Verbesserungen ein."],
    ["Wartungen und Gerätebuch", "Behält Wartungs- und Prüftermine im Blick und dokumentiert sie."],
    ["Arbeitsschutz und Unterweisungen", "Kennt die Vorgaben zum Arbeitsschutz und nimmt an Unterweisungen teil."],
    ["Ordnung und Praxisbild", "Hält Wartezimmer, Sozialräume und Lager ordentlich."],
    ["Einarbeitung neuer Kolleginnen und Kollegen", "Arbeitet neue Teammitglieder strukturiert ein."],
  ]},
  { id: "kons", name: "Konservierende Behandlung & Endodontie", group: "optional", on: true, items: [
    ["Füllungstherapie", "Bereitet Füllungsbehandlungen aller Art vor und assistiert sicher."],
    ["Endodontie", "Bereitet Wurzelkanalbehandlungen vor und assistiert, inklusive Längenmessung und Röntgenkontrolle."],
    ["Abrechnung Kons und Endo", "Kennt die Abrechnungsbestimmungen für Füllungen und Wurzelbehandlungen."],
  ]},
  { id: "ze", name: "Zahnersatz", group: "optional", on: true, items: [
    ["Präparation vorbereiten", "Bereitet Präparationen vollständig vor, inklusive Röntgenbildern und Materialien."],
    ["Abformung", "Bereitet konventionelle Abformungen vor und führt sie, soweit delegierbar, durch."],
    ["Intraoralscan", "Bereitet digitale Abformungen vor und führt Scans durch."],
    ["Provisorien", "Stellt Provisorien her und erklärt Patienten den Umgang damit."],
    ["Laborauftrag", "Füllt Laboraufträge vollständig aus und organisiert Versand und Rücklauf."],
    ["Eingliederung", "Bereitet die Eingliederung vor und dokumentiert Material und Chargen."],
    ["Abrechnung Zahnersatz", "Übernimmt Leistungen aus Heil- und Kostenplan und Laborrechnung korrekt."],
  ]},
  { id: "chir", name: "Chirurgie & Implantologie", group: "optional", on: true, items: [
    ["Chirurgische Eingriffe vorbereiten", "Bereitet Extraktionen und Eingriffe vor und prüft Anamnese und Röntgenbilder."],
    ["Steriles Arbeiten", "Deckt steril ein und arbeitet aseptisch."],
    ["Assistenz bei Implantation", "Assistiert bei Implantationen und Augmentationen sicher."],
    ["Aufklärung und Nachsorge", "Prüft Aufklärungsbögen und gibt Verhaltenshinweise für die Zeit nach dem Eingriff."],
    ["Pathologie-Einsendungen", "Bereitet Gewebeproben zum Versand vor und ordnet Befunde zu."],
    ["Implantatpass und Chargen", "Stellt den Implantatpass aus und dokumentiert Chargen vollständig."],
  ]},
  { id: "par", name: "Parodontologie", group: "optional", on: true, items: [
    ["Ablauf der PAR-Therapie", "Kennt die Behandlungsstrecke von der Befundung bis zur unterstützenden Therapie."],
    ["Befunderhebung", "Misst Sondierungstiefen und dokumentiert den Parodontalstatus."],
    ["Antiinfektiöse Therapie", "Bereitet die antiinfektiöse Therapie vor und führt delegierbare Teile durch."],
    ["Unterstützende Parodontitistherapie", "Führt Nachsorgetermine durch und dokumentiert Befunde."],
    ["Abrechnung PAR", "Kennt die Antrags- und Abrechnungsregeln der PAR-Behandlung."],
  ]},
  { id: "pro", name: "Prophylaxe", group: "optional", on: true, items: [
    ["Mundhygienestatus", "Erhebt und dokumentiert den Mundhygienestatus."],
    ["Mundhygieneunterweisung", "Erklärt Putztechnik und Hilfsmittel passend zum Befund."],
    ["Professionelle Zahnreinigung", "Führt die professionelle Zahnreinigung gründlich und schonend durch."],
    ["Patienten mit besonderem Bedarf", "Betreut Schwangere, Pflegebedürftige und Menschen mit Behinderung in der Prophylaxe."],
    ["Abrechnung Prophylaxe", "Kennt Preise und Abrechnungsregeln der Prophylaxeleistungen."],
  ]},
  { id: "kind", name: "Kinder- und Jugendzahnheilkunde", group: "optional", on: false, items: [
    ["Umgang mit Kindern", "Geht kindgerecht vor und bezieht Eltern sinnvoll ein."],
    ["Individualprophylaxe", "Führt Individualprophylaxe (IP 1 bis 4) durch und dokumentiert sie."],
    ["Fissurenversiegelung", "Bereitet Fissurenversiegelungen vor und führt sie, soweit delegierbar, durch."],
    ["Früherkennungsuntersuchungen", "Kennt Ablauf und Abrechnung der Früherkennungsuntersuchungen."],
  ]},
  { id: "labor", name: "Praxislabor", group: "optional", on: false, items: [
    ["Modelle herstellen", "Gießt Modelle aus und bearbeitet sie."],
    ["Schienen und Löffel", "Stellt Schienen und individuelle Löffel her."],
    ["Chairside-Fertigung", "Konstruiert und fertigt Restaurationen am Gerät in der Praxis."],
    ["Pflege der Laborgeräte", "Reinigt und wartet Laborgeräte regelmäßig."],
  ]},
  { id: "kfo", name: "Kieferorthopädie", group: "optional", on: false, items: [
    ["KFO-Behandlungen vorbereiten", "Bereitet Behandlungstermine und Materialien vollständig vor."],
    ["Bänder, Brackets und Bögen", "Assistiert beim Kleben und Wechseln und führt delegierbare Schritte durch."],
    ["Herausnehmbare Geräte", "Erklärt Pflege und Tragezeit herausnehmbarer Geräte."],
    ["Abrechnung KFO", "Kennt Behandlungsplan, Abschlagszahlungen und Abrechnungsregeln."],
  ]},
  { id: "fuehr", name: "Mitarbeiterführung", group: "optional", on: false, items: [
    ["Anleitung und Motivation", "Leitet Kolleginnen und Kollegen an, motiviert und ist Vorbild."],
    ["Entscheidungsfähigkeit", "Trifft klare und sachliche Entscheidungen."],
    ["Wertschätzende Kommunikation", "Spricht Anerkennung und Kritik klar und respektvoll aus."],
    ["Dienst- und Urlaubsplanung", "Plant Dienste und Abwesenheiten fair und vorausschauend."],
  ]},
];

// Immer am Ende: Platz für praxisindividuelle Aufgaben.
window.CATALOG_EXTRA_SECTION = "Weitere Aufgaben";

// Team-Feedback: dieselben 8 Fragen beantworten Führungskraft, Mitarbeiter:in und
// Kolleg:innen, damit man sie vergleichen kann. Sie zählen nicht in die Prozentwerte.
// Schlüssel "team.01" bis "team.08" – die Datenbank erkennt die Fragen daran.
window.TEAM_SECTION = { id: "team", name: "Zusammenarbeit im Team", items: [
  ["Hilfsbereitschaft", "Unterstützt andere, wenn viel los ist."],
  ["Verlässlichkeit", "Hält Absprachen ein und erledigt übernommene Aufgaben."],
  ["Informationen weitergeben", "Gibt wichtige Informationen rechtzeitig und verständlich weiter."],
  ["Umgangston", "Bleibt freundlich und respektvoll, auch wenn es stressig ist."],
  ["Umgang mit Rückmeldungen", "Nimmt Hinweise an und geht konstruktiv damit um."],
  ["Probleme ansprechen", "Spricht Schwierigkeiten direkt, sachlich und fair an."],
  ["Rücksicht im Arbeitsalltag", "Hinterlässt Räume und Material so, dass andere gut weiterarbeiten können."],
  ["Mitdenken", "Sieht, was zu tun ist, und bringt Ideen ein."],
]};

// Fertige Stellenprofile: Gewichtung 0–3 je Baustein (0 oder nicht genannt = betrifft die
// Stelle nicht und erscheint nicht in der Runde),
// einzelne Kriterien können abweichen. Die Praxis passt jedes Profil danach selbst an.
window.ROLE_PROFILES = [
  { name: "ZFA Empfang", base: { allg: 2, empf: 3, komm: 3, verw: 2, digi: 3, orga: 2 },
    items: { "allg.05": 3, "allg.07": 3, "verw.08": 3, "verw.09": 3 } },
  { name: "ZFA Assistenz", base: { allg: 2, digi: 2, assi: 3, hyg: 3, roe: 3, orga: 2, kons: 3, ze: 3, chir: 3, par: 2, kind: 2, kfo: 2 },
    items: { "allg.11": 3, "komm.05": 2, "kons.03": 0, "ze.07": 0, "par.05": 0, "kfo.04": 0 } },
  { name: "ZMP / DH Prophylaxe", base: { allg: 2, komm: 3, digi: 2, assi: 2, hyg: 3, roe: 2, par: 3, pro: 3, kind: 3 },
    items: { "allg.07": 3, "komm.05": 3 } },
  { name: "Verwaltung & Abrechnung", base: { allg: 2, empf: 2, komm: 2, verw: 3, digi: 3, orga: 3, fuehr: 1 },
    items: { "roe.05": 2, "kons.03": 3, "ze.07": 3, "par.05": 3, "pro.05": 3, "kind.04": 3, "kfo.04": 3 } },
  { name: "Auszubildende:r", base: { allg: 3, empf: 2, digi: 2, assi: 3, hyg: 3, kons: 2 },
    items: { "allg.14": 3, "komm.05": 2, "kons.03": 0 } },
  { name: "Praxismanagement / Leitung", base: { allg: 3, empf: 1, komm: 2, verw: 2, digi: 2, hyg: 1, orga: 3, fuehr: 3 },
    items: {} },
];
