import {useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Explorer, Note, Points, Portrait, Stat} from "@/talks/parts";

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
              <span className="h-3 rounded-full bg-(--neu-knob-ink) transition-all duration-500" style={{width: `${Math.max((values[i] / max) * 70, 1)}%`}}/>
              <span className="font-semibold whitespace-nowrap tabular-nums">{values[i].toLocaleString("de-DE")}{unit}</span>
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="text-xs text-(--neu-text-muted)">{note}</p>}
    </div>
  );
};

const Merger = () => {
  const [merged, setMerged] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-4">
        <Choice pressed={!merged} onClick={() => setMerged(false)}>Vorher</Choice>
        <Choice pressed={merged} onClick={() => setMerged(true)}>Fusionieren</Choice>
      </div>
      {merged ? (
        <div className="deck-reveal neu p-5 text-center [--neu-depth:0.6]">
          <h3 className="font-serif text-2xl font-bold">Atruvia</h3>
          <p>GAD + Fiducia · agree + bank21 → agree21</p>
          <p className="text-sm text-(--neu-text-muted)">2019: alle Volks- und Raiffeisenbanken auf agree21</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-6 text-center">
          <div className="neu p-5 [--neu-depth:0.6]"><h3 className="font-bold">GAD</h3><p className="text-sm">Kernbanksystem bank21</p></div>
          <div className="neu p-5 [--neu-depth:0.6]"><h3 className="font-bold">Fiducia</h3><p className="text-sm">Kernbanksystem agree</p></div>
        </div>
      )}
      <Points items={["Data Centre Services", "Outsourcing, Support und Training", "IT-Infrastruktur-Services und Hardware-Produkte"]}/>
      <Note>Wusstest du? bank21 wurde vor dem Umstieg auf Avaloq bei der apoBank eingesetzt.</Note>
    </div>
  );
};

const talk: Talk = {
  title: "Genossenschaftsbanken",
  lang: "de",
  slides: [
    {title: "Genossenschaftsbanken", kicker: "Geschichte, Zahlen und IT", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-2" items={[
        {label: "Gehören ihren Mitgliedern", detail: "Wer Mitglied ist, ist Miteigentümer der Bank."},
        {label: "Genossenschaftliche Rechtsform", detail: "Die Bank ist als Genossenschaft organisiert (eG)."},
      ]}/>
    )},
    {title: "Zwei Gründerväter", kicker: "Geschichte", body: (
      <>
        <div className="flex flex-wrap justify-center gap-8">
          <Portrait src="schulze-delitzsch.jpg" name="Franz Hermann Schulze-Delitzsch" className="w-36 sm:w-44"/>
          <Portrait src="raiffeisen.jpg" name="Friedrich Wilhelm Raiffeisen" className="w-36 sm:w-44"/>
          <figure className="w-32 sm:w-40">
            <img src="/assets/talks/darlehnskassen.png" alt="Buch: Die Darlehnskassen-Vereine" className="w-full"/>
            <figcaption className="mt-2 text-center text-xs text-(--neu-text-muted)">Die Darlehnskassen-Vereine</figcaption>
          </figure>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["Selbsthilfe", "Selbstverantwortung", "Selbstverwaltung"].map((word) => (
            <div key={word} className="neu-pressed px-4 py-3 text-center font-semibold [--neu-depth:0.3]">{word}</div>
          ))}
        </div>
      </>
    )},
    {title: "Von damals bis zur Währungsreform", kicker: "Geschichte", body: (
      <div className="flex flex-col items-center gap-6 md:flex-row">
        <Portrait src="heddesdorf.jpg" name="Heddesdorfer Darlehnskassen-Verein" className="w-full max-w-sm"/>
        <Explorer columns="grid-cols-2" items={[
          {label: "Um 1900", detail: "Die Volksbank hat ihr Gebäude in der Hügelstraße in Darmstadt."},
          {label: "21.06.1948", detail: "Nach der Währungsreform wird die Volksbank mit 10,01 DM in der Kasse wieder eröffnet."},
        ]}/>
      </div>
    )},
    {title: "Raiffeisen- & Volksbanken", body: (
      <>
        <Explorer columns="grid-cols-2" items={[
          {label: "Raiffeisenbanken", detail: "Hauptsächlich in den Dörfern."},
          {label: "Volksbanken", detail: "Hauptsächlich in den Städten."},
        ]}/>
        <Note>Das Prinzip: Kapitalansammlung und Kreditgewährung für kleine Leute.</Note>
      </>
    )},
    {title: "Deutscher Genossenschafts- und Raiffeisenverband", kicker: "Zahlen & Fakten (Stand der Präsentation)", body: (
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        <Stat value="1 von 4" label="Bundesbürgern ist Mitglied einer Genossenschaft"/>
        <Stat value="19,3 Mio." label="Mitglieder"/>
        <Stat value="5.114" label="Genossenschaften"/>
        <Stat value="1.800" label="Wohnungsgenossenschaften"/>
        <Stat value="2,9 Mio." label="Mitglieder in Wohnungsgenossenschaften"/>
        <Stat value="129" label="neue Genossenschaften in 2023"/>
      </div>
    )},
    {title: "Die fünf Sparten", kicker: "Zahlen & Fakten", body: <Chart/>},
    {title: "Vier Institute und Verbünde", kicker: "Zahlen & Fakten", body: (
      <Explorer items={[
        {label: "Berliner Volksbank", detail: "Größte regionale Genossenschaftsbank in Deutschland. Bilanzsumme 16,9 Mrd. €."},
        {label: "apoBank", detail: "Deutsche Apotheker- und Ärztebank eG, die Bank der Gesundheit. Nach Bilanzsumme die bundesweit größte deutsche Genossenschaftsbank."},
        {label: "DZ Bank", detail: "Zentralinstitut für alle rund 700 deutschen Kreditgenossenschaften und Geschäftsbank für Firmenkunden aus dem In- und Ausland."},
        {label: "Sparda- & PSD-Verbände", detail: <Points items={["Betreuung und Unterstützung der regionalen Banken", "Prüfung gemäß Kreditwesengesetz sicherstellen"]}/>},
      ]}/>
    )},
    {title: "Fiducia & GAD → Atruvia", kicker: "Die IT der Volks- und Raiffeisenbanken", body: <Merger/>},
  ],
};

export default talk;
