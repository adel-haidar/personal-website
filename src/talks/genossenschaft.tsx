import {useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Count, Explorer, Note, Points, Quiz, Stat} from "@/talks/parts";

const sectors = ["Kreditgenossenschaften", "Raiffeisen-Genossenschaften", "Gewerbliche Waren- und Dienstleistungs\u00adgenossenschaften", "Energie\u00adgenossenschaften", "Konsum- und Dienstleistungs\u00adgenossenschaften"];
const metrics: {name: string; values: number[]; unit?: string; note?: string}[] = [
  {name: "Anzahl", values: [697, 1656, 1372, 951, 510]},
  {name: "Mitglieder", values: [17.8, 1.3, 0.4, 0.2, 0.3], unit: " Mio."},
  {name: "Mitarbeitende", values: [135400, 109800, 740900, 1200, 5000]},
  {name: "Umsatz", values: [1175, 82.6, 193, 1, 1], unit: " Mrd. €", note: "Bei Kreditgenossenschaften: Bilanzsumme."},
];

const Chart = () => {
  const [active, setActive] = useState(0);
  const {values, unit = "", note} = metrics[active];
  const max = Math.max(...values);
  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {metrics.map((metric, i) => <Choice key={metric.name} pressed={i === active} onClick={() => setActive(i)}>{metric.name}</Choice>)}
      </div>
      <ul className="flex flex-col gap-3">
        {sectors.map((sector, i) => (
          <li key={sector} className="grid gap-1 text-sm sm:grid-cols-[16rem_1fr] sm:items-center sm:gap-4">
            <span>{sector}</span>
            <span className="flex items-center gap-3">
              <span className="h-4 rounded-full bg-linear-to-r from-(--d-accent) to-(--d-accent2) transition-all duration-700" style={{width: `${Math.max((values[i] / max) * 70, 1)}%`}}/>
              <span className="font-semibold whitespace-nowrap tabular-nums">{values[i].toLocaleString("de-DE")}{unit}</span>
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs soft">{note}</p>}
    </div>
  );
};

const founders = [
  {name: "Franz Hermann Schulze-Delitzsch", src: "schulze-delitzsch.jpg", back: "Gilt als Vater der Volksbanken: Kredit für Handwerker und Kaufleute in den Städten."},
  {name: "Friedrich Wilhelm Raiffeisen", src: "raiffeisen.jpg", back: "Gründete Darlehnskassen-Vereine für die Landbevölkerung: die Wurzel der Raiffeisenbanken."},
];

const Founders = () => {
  const [open, setOpen] = useState<string[]>([]);
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-2 gap-4 sm:px-16">
        {founders.map(({name, src, back}) => (
          <button key={name} type="button" aria-pressed={open.includes(name)} className="flip text-center"
                  onClick={() => setOpen(open.includes(name) ? open.filter((n) => n !== name) : [...open, name])}>
            <span>
              <span className="panel flex flex-col items-center gap-2 p-3">
                <img src={`/assets/talks/${src}`} alt="" className="aspect-[4/5] w-full rounded-xl object-cover"/>
                <strong className="text-sm">{name}</strong><span className="soft text-xs">Umdrehen ↻</span>
              </span>
              <span className="panel flex items-center !bg-(--d-accent) p-4 text-base font-semibold text-(--d-ink)">{back}</span>
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {["Selbsthilfe", "Selbstverantwortung", "Selbstverwaltung"].map((word) => (
          <div key={word} className="panel big px-4 py-3 text-center text-lg font-bold text-(--d-accent2)">{word}</div>
        ))}
      </div>
    </div>
  );
};

// Drag to wipe between the village bank and the city bank.
const Compare = () => {
  const [split, setSplit] = useState(50);
  return (
    <div className="flex flex-col gap-4">
      <div className="wipe relative aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-video">
        <img src="/assets/talks/city.jpg" alt="Volksbank in der Stadt" className="absolute inset-0 size-full object-cover"/>
        <img src="/assets/talks/village.jpg" alt="Raiffeisenbank im Dorf" className="absolute inset-0 size-full object-cover" style={{clipPath: `inset(0 ${100 - split}% 0 0)`}}/>
        <div className="absolute inset-y-0 w-1 bg-(--d-accent2)" style={{left: `${split}%`}}/>
        <span className="absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1 text-sm font-bold text-white">Raiffeisen: Dorf</span>
        <span className="absolute right-3 bottom-3 rounded-full bg-black/70 px-3 py-1 text-sm font-bold text-white">Volksbank: Stadt</span>
        <input type="range" min={0} max={100} value={split} onChange={(event) => setSplit(Number(event.target.value))}
               aria-label="Vergleich: Dorf und Stadt" className="absolute inset-0 size-full cursor-ew-resize opacity-0"/>
      </div>
      <p className="soft text-center text-sm">↔ Ziehen. Raiffeisenbanken hauptsächlich in den Dörfern, Volksbanken in den Städten.</p>
      <Note>Das Prinzip: Kapitalansammlung und Kreditgewährung für kleine Leute.</Note>
    </div>
  );
};

const Merger = () => {
  const [merged, setMerged] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative grid min-h-56 w-full place-items-center">
        <img src="/assets/talks/gad-fiducia.png" alt="GAD und Fiducia" className={`col-start-1 row-start-1 max-h-56 transition-all duration-700 ${merged ? "scale-50 rotate-12 opacity-0" : ""}`}/>
        <img src="/assets/talks/atruvia.png" alt="Atruvia" className={`col-start-1 row-start-1 max-h-56 transition-all delay-200 duration-700 ${merged ? "" : "scale-50 opacity-0"}`}/>
      </div>
      <Choice pressed={merged} onClick={() => setMerged(!merged)} className="pulse">{merged ? "↺ Zurück" : "⚡ Fusionieren"}</Choice>
      <p key={String(merged)} className="deck-reveal big text-center text-xl font-bold">
        {merged ? "Atruvia · agree + bank21 → agree21 · 2019: alle Volks- und Raiffeisenbanken auf agree21" : "GAD (bank21) + Fiducia (agree)"}
      </p>
      <Points items={["Data Centre Services", "Outsourcing, Support und Training", "IT-Infrastruktur-Services und Hardware-Produkte"]}/>
      <Note>Wusstest du? bank21 wurde vor dem Umstieg auf Avaloq bei der apoBank eingesetzt.</Note>
    </div>
  );
};

const Members = () => (
  <div className="flex flex-col gap-5">
    <div className="panel flex items-end justify-center gap-4 py-4 text-6xl sm:text-8xl" role="img" aria-label="Einer von vier Bundesbürgern ist Mitglied">
      {[0, 1, 2, 3].map((i) => <span key={i} className={i === 0 ? "rounded-2xl bg-(--d-accent2) px-2" : "opacity-30 grayscale"}>🧍</span>)}
    </div>
    <p className="big text-center text-xl font-bold">Jeder vierte Bundesbürger ist Mitglied.</p>
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      <Stat value={<Count to={19.3} decimals={1} suffix=" Mio."/>} label="Mitglieder"/>
      <Stat value={<Count to={5114}/>} label="Genossenschaften"/>
      <Stat value={<Count to={1800}/>} label="Wohnungsgenossenschaften"/>
      <Stat value={<Count to={2.9} decimals={1} suffix=" Mio."/>} label="Mitglieder in Wohnungsgenossenschaften"/>
      <Stat value={<Count to={129}/>} label="neue Genossenschaften in 2023"/>
      <Stat value={<Count to={697}/>} label="Kreditgenossenschaften"/>
    </div>
  </div>
);

const talk: Talk = {
  title: "Genossenschaftsbanken",
  lang: "de",
  theme: "ocean",
  slides: [
    {title: "Genossenschaftsbanken", kicker: "Geschichte, Zahlen und IT", image: "skyline.jpg", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-2" items={[
        {label: "Gehören ihren Mitgliedern", image: "members.jpg", detail: "Wer Mitglied ist, ist Miteigentümer der Bank."},
        {label: "Genossenschaftliche Rechtsform", image: "darlehnskassen.png", detail: "Die Bank ist als Genossenschaft organisiert (eG)."},
      ]}/>
    )},
    {title: "Zwei Gründerväter", kicker: "Geschichte · Karten antippen", body: <Founders/>},
    {title: "Von damals bis zur Währungsreform", kicker: "Geschichte", image: "ladder.jpg", body: (
      <Explorer columns="grid-cols-3" items={[
        {label: "Heddesdorf", image: "heddesdorf.jpg", detail: "Der Heddesdorfer Darlehnskassen-Verein."},
        {label: "Um 1900", image: "darmstadt.jpg", detail: "Gebäude der Volksbank in der Hügelstraße, Darmstadt. Foto: Stadtarchiv Darmstadt."},
        {label: "21.06.1948", detail: <><span className="big block text-5xl font-bold text-(--d-accent2)">10,01 DM</span>Mit so viel in der Kasse wird die Volksbank nach der Währungsreform wieder eröffnet.</>},
      ]}/>
    )},
    {title: "Raiffeisen- & Volksbanken", body: <Compare/>},
    {title: "Deutscher Genossenschafts- und Raiffeisenverband", kicker: "Zahlen & Fakten (Stand der Präsentation)", body: <Members/>},
    {title: "Die fünf Sparten", kicker: "Zahlen & Fakten", body: <Chart/>},
    {title: "Vier Institute und Verbünde", kicker: "Zahlen & Fakten", body: (
      <Explorer items={[
        {label: "Berliner Volksbank", image: "bank-berlin.png", detail: "Größte regionale Genossenschaftsbank in Deutschland. Bilanzsumme 16,9 Mrd. €."},
        {label: "apoBank", image: "bank-apo.png", detail: "Deutsche Apotheker- und Ärztebank eG, die Bank der Gesundheit. Nach Bilanzsumme die bundesweit größte deutsche Genossenschaftsbank."},
        {label: "DZ Bank", image: "bank-dz.png", detail: "Zentralinstitut für alle rund 700 deutschen Kreditgenossenschaften und Geschäftsbank für Firmenkunden aus dem In- und Ausland."},
        {label: "Sparda- & PSD-Verbände", image: "bank-sparda.png", detail: <Points items={["Betreuung und Unterstützung der regionalen Banken", "Prüfung gemäß Kreditwesengesetz sicherstellen"]}/>},
      ]}/>
    )},
    {title: "Fiducia & GAD → Atruvia", kicker: "Die IT der Volks- und Raiffeisenbanken", body: <Merger/>},
    {title: "Alles behalten?", kicker: "Quiz", body: (
      <Quiz score="{n} von {total} richtig" questions={[
        {q: "Wem gehört eine Genossenschaftsbank?", options: ["Dem Staat", "Ihren Mitgliedern", "Aktionären"], right: 1},
        {q: "Wie viel lag 1948 in der Kasse der Volksbank?", options: ["10,01 DM", "1.000 DM", "0 DM"], right: 0},
        {q: "Wer ist das Zentralinstitut?", options: ["apoBank", "Atruvia", "DZ Bank"], right: 2},
      ]}/>
    )},
  ],
};

export default talk;
