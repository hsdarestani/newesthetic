const clinic = 'https://a-esthetic.de';
const botox = `${clinic}/botox-behandlungen`;
const hyaluron = `${clinic}/hyaluronsaure-behandlungen`;
const lipolyse = `${clinic}/injektions-lipolyse`;

export const categories = [
  { id: 'gesicht', name: 'Gesicht', art: 'face', regions: [
    { id: 'stirn', name: 'Stirn', pin: [50, 29], concerns: [
      { id: 'stirnfalten', name: 'Stirnfalten', note: 'Waagerechte Linien beim Anheben der Brauen', treatments: ['botox-stirn'] },
      { id: 'zornesfalte', name: 'Zornesfalte', note: 'Senkrechte Linien zwischen den Brauen', treatments: ['botox-zorn'] },
    ] },
    { id: 'augenpartie', name: 'Augenpartie', pin: [62, 40], concerns: [
      { id: 'kraehenfuesse', name: 'Krähenfüße', note: 'Feine Linien seitlich der Augen', treatments: ['botox-augen'] },
      { id: 'muede-augen', name: 'Müde wirkende Augenpartie', note: 'Ich möchte meine Möglichkeiten besprechen', treatments: ['beratung'] },
    ] },
    { id: 'wangen', name: 'Wangen', pin: [36, 51], concerns: [
      { id: 'wangenvolumen', name: 'Weniger Volumen', note: 'Ich wünsche mir mehr Fülle an den Wangen', treatments: ['hyaluron-wangen'] },
      { id: 'nasolabialfalte', name: 'Linien neben der Nase', note: 'Linien zwischen Nase und Mundwinkeln', treatments: ['hyaluron-linien'] },
    ] },
    { id: 'lippen', name: 'Lippen', pin: [50, 58], concerns: [
      { id: 'lippenvolumen', name: 'Mehr Lippenvolumen', note: 'Ich wünsche mir etwas mehr Fülle', treatments: ['hyaluron-lippen'] },
      { id: 'lippenkontur', name: 'Betonte Lippenkontur', note: 'Ich wünsche mir eine klarere Lippenform', treatments: ['hyaluron-lippen'] },
    ] },
    { id: 'kinn', name: 'Kinn', pin: [49, 71], concerns: [
      { id: 'kinnkontur', name: 'Mehr Definition am Kinn', note: 'Ich möchte die Kontur meines Kinns besprechen', treatments: ['hyaluron-kinn'] },
      { id: 'doppelkinn', name: 'Fülle unter dem Kinn', note: 'Ich möchte ein kleines Fettpolster besprechen', treatments: ['lipolyse-kinn'] },
    ] },
    { id: 'kieferpartie', name: 'Kieferpartie', pin: [64, 67], concerns: [
      { id: 'kieferkontur', name: 'Klarere Kieferkontur', note: 'Ich möchte die untere Gesichtslinie betonen', treatments: ['hyaluron-kinn'] },
    ] },
    { id: 'hals', name: 'Hals', pin: [54, 81], concerns: [
      { id: 'halslinien', name: 'Sichtbare Halsbänder', note: 'Senkrechte Bänder, die bei Anspannung hervortreten', treatments: ['botox-hals'] },
      { id: 'hals-haut', name: 'Feine Linien am Hals', note: 'Ich möchte die Hautstruktur am Hals besprechen', treatments: ['potenza-hals'] },
    ] },
    { id: 'dekollete', name: 'Dekolleté', pin: [59, 93], concerns: [
      { id: 'dekollete-linien', name: 'Feine Linien am Dekolleté', note: 'Ich möchte die Hautstruktur am Dekolleté besprechen', treatments: ['potenza-dekollete'] },
    ] },
  ] },
  { id: 'koerper', name: 'Körper', art: 'body', regions: [
    { id: 'arme', name: 'Oberarme', pin: [25, 30], concerns: [
      { id: 'arme-kontur', name: 'Lokale Fettpolster', note: 'Ich möchte die Kontur der Oberarme besprechen', treatments: ['lipolyse-arme'] },
    ] },
    { id: 'bauch', name: 'Bauch', pin: [51, 52], concerns: [
      { id: 'bauch-kontur', name: 'Lokale Fettpolster', note: 'Ich möchte ein kleines Fettpolster am Bauch besprechen', treatments: ['lipolyse-bauch'] },
    ] },
    { id: 'hueften', name: 'Hüften', pin: [66, 65], concerns: [
      { id: 'hueften-kontur', name: 'Lokale Fettpolster', note: 'Ich möchte die Kontur an den Hüften besprechen', treatments: ['lipolyse-hueften'] },
    ] },
    { id: 'beine', name: 'Oberschenkel', pin: [43, 82], concerns: [
      { id: 'beine-kontur', name: 'Lokale Fettpolster', note: 'Ich möchte die Kontur der Oberschenkel besprechen', treatments: ['lipolyse-beine'] },
    ] },
  ] },
  { id: 'haut', name: 'Haut', art: 'face', regions: [
    { id: 'gesichtshaut', name: 'Gesichtshaut', pin: [39, 55], concerns: [
      { id: 'trockene-haut', name: 'Trockene Haut', note: 'Meine Haut wirkt trocken oder spannt', treatments: ['skinbooster'] },
      { id: 'fahle-haut', name: 'Fahl wirkende Haut', note: 'Ich wünsche mir ein frischeres Hautbild', treatments: ['skinbooster', 'prp-haut'] },
      { id: 'hautstruktur', name: 'Unebenmäßiges Hautbild', note: 'Sichtbare Poren oder unregelmäßige Hautstruktur', treatments: ['potenza'] },
      { id: 'aknenarben', name: 'Sichtbare Aknenarben', note: 'Ich möchte die Haut nach abgeheilter Akne besprechen', treatments: ['potenza'] },
    ] },
    { id: 'haut-hals', name: 'Hals', pin: [54, 81], concerns: [
      { id: 'haut-hals-linien', name: 'Feine Linien', note: 'Ich möchte die Hautstruktur am Hals besprechen', treatments: ['potenza-hals'] },
    ] },
    { id: 'haut-dekollete', name: 'Dekolleté', pin: [59, 93], concerns: [
      { id: 'haut-dekollete-linien', name: 'Feine Linien', note: 'Ich möchte die Hautstruktur am Dekolleté besprechen', treatments: ['potenza-dekollete'] },
    ] },
  ] },
  { id: 'haare', name: 'Haare', art: 'face', regions: [
    { id: 'kopfhaut', name: 'Kopfhaut', pin: [50, 17], concerns: [
      { id: 'duenner-werdendes-haar', name: 'Dünner werdendes Haar', note: 'Ich bemerke weniger Haardichte', treatments: ['prp-haar'] },
      { id: 'haarausfall', name: 'Vermehrter Haarausfall', note: 'Ich möchte Ursachen und Möglichkeiten ärztlich besprechen', treatments: ['beratung-haar'] },
    ] },
    { id: 'gesichtsbehaarung', name: 'Gesichtsbehaarung', pin: [63, 63], concerns: [
      { id: 'gesicht-haare', name: 'Weniger Haarwuchs', note: 'Ich wünsche mir eine längerfristige Haarreduktion', treatments: ['laser'] },
    ] },
    { id: 'koerperbehaarung', name: 'Körperbehaarung', art: 'body', pin: [41, 81], concerns: [
      { id: 'koerper-haare', name: 'Weniger Haarwuchs', note: 'Ich wünsche mir eine längerfristige Haarreduktion', treatments: ['laser'] },
    ] },
  ] },
  { id: 'wohlbefinden', name: 'Wohlbefinden', art: 'wellness', regions: [
    { id: 'vitalitaet', name: 'Vitalität', concerns: [
      { id: 'infusion-information', name: 'Interesse an Infusionen', note: 'Ich möchte mehr über Aufbau und Ablauf erfahren', treatments: ['infusion'] },
      { id: 'wenig-energie', name: 'Anhaltende Müdigkeit', note: 'Ich möchte mögliche Ursachen ärztlich besprechen', treatments: ['beratung'] },
    ] },
  ] },
];

const consultation = 'Im persönlichen Gespräch klärt das ärztliche Team, welche Möglichkeiten zu Ihnen passen. Sie besprechen dabei auch Risiken, Alternativen und Kosten.';
const make = (name, family, source, intro, limits, extra = {}) => ({
  name, family, source, intro, limits, consultation, active: true, bookingRef: null, ...extra,
});
const btx = (name, source, intro, limits, extra = {}) => make(name, 'Botulinumtoxin', source, intro, limits, { price: 'ab 119 €', duration: 'Anwendung meist wenige Minuten', ...extra });
const filler = (name, intro) => make(name, 'Hyaluronsäure', `${hyaluron}/`, intro, 'Das Ergebnis ist individuell und vorübergehend. Schwellungen oder Blutergüsse sind möglich.', { price: '220 € pro ml' });
const lipo = (name, source, extra = {}) => make(name, 'Injektionslipolyse', source, 'Bei der Beratung wird geprüft, ob ein kleines, örtlich begrenztes Fettpolster mit einer Injektion behandelt werden kann.', 'Die Behandlung ist keine Methode zur Gewichtsabnahme. Vorübergehende Schwellungen und Druckempfindlichkeit sind möglich.', { art: 'body', ...extra });
const rf = (name, price) => make(name, 'Potenza', `${clinic}/rf-microneedling/`, 'Feine Nadeln geben Radiofrequenzenergie in die Haut ab. Die Behandlung kann die Hautstruktur verfeinern.', 'Die Haut kann vorübergehend gerötet sein. Ob mehrere Sitzungen sinnvoll sind, hängt vom Hautbefund ab.', { price, duration: 'Je nach Areal etwa 30 bis 60 Minuten' });

export const treatments = {
  'botox-stirn': btx('Faltenbehandlung der Stirn', `${botox}/botox-stirnfalten-zornesfalte-frankfurt/`, 'Botulinumtoxin kann die Aktivität ausgewählter Stirnmuskeln vorübergehend reduzieren. Dadurch können mimische Stirnlinien weniger ausgeprägt wirken.', 'Tiefere Linien können sichtbar bleiben. Die Brauenposition und die natürliche Mimik werden bei der Planung berücksichtigt.'),
  'botox-zorn': btx('Faltenbehandlung der Zornesfalte', `${botox}/botox-stirnfalten-zornesfalte-frankfurt/`, 'Botulinumtoxin kann die Muskelaktivität zwischen den Brauen vorübergehend reduzieren. Dadurch können die Linien beim Zusammenziehen der Brauen weniger sichtbar wirken.', 'Tief eingeprägte Linien können bestehen bleiben. Wirkung, Risiken und Möglichkeiten werden im Gespräch individuell erläutert.'),
  'botox-augen': btx('Faltenbehandlung der Augenpartie', `${botox}/botox-lachfalten-kraehenfuesse-frankfurt/`, 'Botulinumtoxin kann die Aktivität ausgewählter Muskeln seitlich der Augen vorübergehend reduzieren. So können mimische Linien beim Lächeln weicher wirken.', 'Linien, die auch in Ruhe sichtbar sind, können bestehen bleiben. Die Augenpartie wird vorab individuell beurteilt.'),
  'botox-hals': btx('Behandlung sichtbarer Halsbänder', `${botox}/`, 'Botulinumtoxin kann bei ausgewählten muskulär bedingten Halsbändern in Betracht kommen.', 'Die Wirkung ist vorübergehend. Ob sichtbare Bänder muskulär bedingt sind, klärt das ärztliche Team.', { price: 'ab 299 €', duration: null }),
  'hyaluron-wangen': filler('Wangenaufbau mit Hyaluronsäure', 'Hyaluronsäure kann gezielt Volumen an den Wangen ergänzen und die Konturen unterstützen.'),
  'hyaluron-lippen': filler('Lippenbehandlung mit Hyaluronsäure', 'Hyaluronsäure kann die Lippenkontur betonen oder Volumen ergänzen. Das gewünschte Maß wird im Gespräch festgelegt.'),
  'hyaluron-kinn': filler('Kinn und Kieferkontur mit Hyaluronsäure', 'Hyaluronsäure kann die Konturen am Kinn und entlang der Kieferlinie betonen.'),
  'hyaluron-linien': filler('Behandlung der Nasolabialfalte', 'Hyaluronsäure kann je nach Befund den Übergang zwischen Nase und Mundwinkel weniger ausgeprägt wirken lassen.'),
  'lipolyse-kinn': lipo('Injektionslipolyse am Kinn', `${lipolyse}/`, { art: 'face' }),
  'lipolyse-arme': lipo('Injektionslipolyse an den Oberarmen', `${lipolyse}/`),
  'lipolyse-bauch': lipo('Injektionslipolyse am Bauch', `${lipolyse}/fett-weg-spritze-bauch-frankfurt/`, { price: 'Erstbehandlung ab 250 €' }),
  'lipolyse-hueften': lipo('Injektionslipolyse an den Hüften', `${lipolyse}/`),
  'lipolyse-beine': lipo('Injektionslipolyse an den Oberschenkeln', `${lipolyse}/`),
  skinbooster: make('Skinbooster', 'Hautqualität', `${clinic}/skinbooster/`, 'Ein Präparat mit Hyaluronsäure kann den Feuchtigkeitsgehalt der Haut unterstützen.', 'Der Fokus liegt auf der Hautqualität. Für einen gezielten Volumenaufbau gibt es andere Anwendungen.', { price: 'ab 250 €', duration: 'Anwendung meist wenige Minuten' }),
  'prp-haut': make('PRP für die Gesichtshaut', 'Hautqualität', `${clinic}/prp-behandlung/`, 'Aufbereitetes körpereigenes Plasma wird in ausgewählte Hautbereiche eingebracht, um die Hautregeneration zu unterstützen.', 'Die sichtbare Veränderung ist individuell. Vorübergehende Rötungen und Blutergüsse sind möglich.'),
  potenza: rf('Microneedling mit Radiofrequenz', 'Gesicht komplett ab 700 €'),
  'potenza-hals': rf('Microneedling mit Radiofrequenz am Hals', 'ab 700 €'),
  'potenza-dekollete': rf('Microneedling mit Radiofrequenz am Dekolleté', 'ab 700 €'),
  'prp-haar': make('PRP für die Kopfhaut', 'Eigenblutbehandlung', `${clinic}/prp-behandlung/haarausfall-frankfurt/`, 'Körpereigenes plättchenreiches Plasma kann bei bestimmten Formen der Haarverdünnung zur Unterstützung der Haarwurzeln eingesetzt werden.', 'Ob PRP sinnvoll ist, hängt von der Ursache der Haarverdünnung ab. Mehrere Sitzungen können erforderlich sein.', { price: 'Einzelsitzung ab 350 €' }),
  laser: make('Laserhaarentfernung', 'Langfristige Haarreduktion', `${clinic}/laser-behandlungen/`, 'Laserlicht wird eingesetzt, um unerwünschten Haarwuchs im Gesicht oder am Körper langfristig zu reduzieren.', 'Meist sind mehrere Sitzungen nötig. Hauttyp, Haarfarbe und Areal beeinflussen die Behandlung.', { price: 'Preis je nach Areal' }),
  infusion: make('Beratung zur Infusionstherapie', 'Ärztliches Gespräch', `${clinic}/infusionstherapien/`, 'Im Gespräch erfahren Sie, welche Infusionen die Praxis anbietet und wann eine Anwendung ärztlich erwogen wird.', 'Ob eine Infusion medizinisch sinnvoll ist, hängt von Ihrer individuellen Situation ab.', { art: 'wellness' }),
  beratung: make('Ästhetische Beratung', 'Persönliches Gespräch', `${clinic}/behandlungen/`, 'Besprechen Sie Ihre Wünsche und Fragen in Ruhe mit dem ärztlichen Team. Gemeinsam können Sie mögliche nächste Schritte abwägen.', 'Die Orientierung erfolgt im Gespräch. Bei anhaltenden Beschwerden steht die ärztliche Abklärung im Vordergrund.'),
  'beratung-haar': make('Ärztliche Beratung zur Kopfhaut', 'Persönliches Gespräch', `${clinic}/prp-behandlung/haarausfall-frankfurt/`, 'Im Gespräch wird geklärt, welche Ursachen für vermehrten Haarausfall infrage kommen und welche nächsten Schritte sinnvoll sind.', 'Die Möglichkeiten hängen von der Ursache ab. Eine Behandlung wird erst nach ärztlicher Abklärung erwogen.'),
};

const aliases = { augen: 'augenpartie', jawline: 'kieferpartie' };
const byOrder = (left, right) => (left.order ?? 0) - (right.order ?? 0);
export function activeTreatments(ids) {
  return ids.filter(id => treatments[id]?.active).sort((a, b) => byOrder(treatments[a], treatments[b]));
}
export function activeCategories() {
  return categories.filter(category => category.active !== false).map(category => ({
    ...category,
    regions: category.regions.filter(region => region.active !== false).map(region => ({
      ...region, concerns: region.concerns.filter(concern => concern.active !== false && activeTreatments(concern.treatments).length).sort(byOrder),
    })).filter(region => region.concerns.length).sort(byOrder),
  })).filter(category => category.regions.length).sort(byOrder);
}
export function campaignEntry(params, available = activeCategories()) {
  const concernId = params.get('anliegen') || params.get('concern');
  const rawRegion = params.get('bereich') || params.get('region');
  const regionId = aliases[rawRegion] || rawRegion;
  const categoryId = params.get('kategorie') || params.get('category');
  const ordered = [...available].sort((a, b) => Number(b.id === categoryId) - Number(a.id === categoryId));
  for (const category of ordered) {
    for (const region of category.regions) {
      const concern = region.concerns.find(item => item.id === concernId);
      if (concern) return { category: category.id, region: region.id, concern: concern.id };
    }
  }
  for (const category of ordered) {
    const region = category.regions.find(item => item.id === regionId);
    if (region) return { category: category.id, region: region.id, concern: null };
  }
  return { category: ordered[0].id, region: null, concern: null };
}
