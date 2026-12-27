import {useEffect, useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Explorer, Note, Points, Portrait, Quiz, Stat} from "@/talks/parts";

const years = [
  ["1907", "Die Panik", "Panik in New York. Eine Zentralbank gab es noch nicht."],
  ["1929", "Der Crash", "Kurse fallen, Sparer stürmen die Schalter."],
  ["1933", "Das Gesetz", "Glass-Steagall trennt Einlagen- und Investmentbanken."],
  ["2008", "Die Krise", "Der Run kehrt in moderner Form zurück."],
];

const cycle = [
  {name: "Spargeld", text: "Sparer vertrauen den Banken ihr Geld an.", trust: 100},
  {name: "Spekulation", text: "Wertpapier-Töchter verkaufen riskante Aktien, oft an dieselben Sparer.", trust: 70},
  {name: "Crash und Run", text: "Kurse fallen, Kredite platzen, Sparer stürmen die Schalter.", trust: 30},
  {name: "Banken kippen", text: "Rund 9.000 Banken gehen pleite. Die Geldmenge schrumpft.", trust: 5},
];
const spots = ["col-start-1 row-start-1", "col-start-3 row-start-1", "col-start-3 row-start-3", "col-start-1 row-start-3"];

const Cycle = () => {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep((now) => (now + 1) % cycle.length), 2600);
    return () => clearInterval(timer);
  }, [playing]);
  const {name, text, trust} = cycle[step];
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
        {cycle.map((item, i) => (
          <Choice key={item.name} pressed={i === step} className={spots[i]}
                  onClick={() => { setStep(i); setPlaying(false); }}>{i + 1} · {item.name}</Choice>
        ))}
        <button type="button" onClick={() => setPlaying(!playing)}
                className="col-start-2 row-span-3 row-start-1 grid size-28 place-items-center rounded-full sm:size-44"
                style={{background: `conic-gradient(var(--d-accent) ${trust}%, color-mix(in srgb, var(--d-fg) 15%, transparent) 0)`}}>
          <span className="grid size-22 place-items-center rounded-full bg-(--d-bg) text-center sm:size-36">
            <span><span className="big block text-2xl font-bold sm:text-4xl">{trust} %</span><span className="soft text-xs">Vertrauen <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span></span><span className="sr-only">, {playing ? "Anhalten" : "Abspielen"}</span></span>
          </span>
        </button>
      </div>
      <p key={name} className="deck-reveal panel px-5 py-4 text-lg">{text}</p>
      <p className="soft text-xs">Der Vertrauenswert ist ein Bild, keine Messung.</p>
    </div>
  );
};

const savers = 24;

// A toy model of a run: the vault holds less than the savers are owed.
const BankRun = () => {
  const [insured, setInsured] = useState(false);
  const [running, setRunning] = useState(false);
  const [gone, setGone] = useState(0);
  const limit = insured ? 3 : 10;
  useEffect(() => {
    if (!running || gone >= limit) return;
    const timer = setTimeout(() => setGone(gone + 1), 280);
    return () => clearTimeout(timer);
  }, [running, gone, limit]);
  const cash = Math.max(100 - gone * 10, 0);
  const failed = running && !insured && gone >= limit;
  const calm = running && insured && gone >= limit;
  const reset = (next: boolean) => { setInsured(next); setRunning(false); setGone(0); };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Choice onClick={() => setRunning(true)} disabled={running} className="pulse">📣 Gerücht streuen</Choice>
        <Choice pressed={insured} onClick={() => reset(!insured)}>🛡️ Einlagensicherung {insured ? "an" : "aus"}</Choice>
        <Choice onClick={() => reset(insured)} disabled={!running}>Neu starten</Choice>
      </div>
      <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
        <div className="panel grid grid-cols-8 gap-1 p-4 text-center text-2xl" aria-hidden="true">
          {Array.from({length: savers}, (_, i) => (
            <span key={i} className={`transition-all duration-500 ${i < gone ? "translate-x-3 opacity-20" : ""}`}>{running && !calm && i < gone + 6 ? "😨" : "🙂"}</span>
          ))}
        </div>
        <div className="panel flex flex-col items-center justify-center gap-2 p-4 text-center">
          <div className="text-4xl">{failed ? "💥" : "🏦"}</div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-black/40">
            <div className="h-full bg-(--d-accent) transition-all duration-300" style={{width: `${cash}%`}}/>
          </div>
          <div className="text-sm">Bargeld im Tresor: {cash} %</div>
        </div>
      </div>
      <p className="min-h-14 text-lg font-semibold" aria-live="polite">
        {failed ? <span className="text-(--d-accent2)">Die Bank ist pleite, obwohl erst 10 von 24 Sparern ihr Geld geholt haben.</span>
          : calm ? <span className="text-(--d-accent)">Ein paar gehen, die anderen bleiben: Ihr Geld ist versichert. Die Bank überlebt.</span>
          : "Was passiert, wenn alle gleichzeitig an ihr Geld wollen?"}
      </p>
      <p className="soft text-xs">Vereinfachtes Modell zur Veranschaulichung, keine historischen Zahlen.</p>
    </div>
  );
};

const tasks = [["Nimmt Einlagen", "E"], ["Platziert Aktien", "I"], ["Vergibt Kredite", "E"], ["Handelt Wertpapiere", "I"]] as const;

const Separation = () => {
  const [placed, setPlaced] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const next = tasks[placed.length];
  const place = (bank: "E" | "I") => {
    if (!next) return;
    if (next[1] === bank) setPlaced([...placed, next[0]]);
    setWrong(next[1] !== bank);
  };
  return (
    <div className="flex flex-col items-center gap-5">
      <p className="soft text-center">Du bist der Gesetzgeber von 1933: Welche Bank darf das?</p>
      {next ? (
        <div key={`${next[0]}${wrong}`} className={`deck-reveal big rounded-2xl bg-(--d-accent) px-8 py-4 text-2xl font-bold text-(--d-ink) ${wrong ? "!bg-(--d-accent2)" : ""}`}>
          {next[0]}{wrong && <span className="block text-center text-sm font-normal">Verboten! Versuch die andere.</span>}
        </div>
      ) : <Note>Getrennt! Dazu kam die Einlagensicherung (FDIC). J.P. Morgan blieb Einlagenbank, Morgan Stanley (1935) wurde Investmentbank.</Note>}
      <div className="grid w-full grid-cols-2 gap-3">
        {([["E", "Einlagenbank"], ["I", "Investmentbank"]] as const).map(([key, bank]) => (
          <button key={key} type="button" onClick={() => place(key)} className="choice flex min-h-40 flex-col items-center gap-2 p-4">
            <span className="text-4xl">{key === "E" ? "🏦" : "📈"}</span><strong>{bank}</strong>
            {tasks.filter(([task, owner]) => owner === key && placed.includes(task)).map(([task]) => (
              <span key={task} className="deck-reveal panel w-full px-2 py-1 text-sm">{task}</span>
            ))}
          </button>
        ))}
      </div>
      {placed.length > 0 && <Choice onClick={() => { setPlaced([]); setWrong(false); }}>Neu mischen</Choice>}
    </div>
  );
};

const chain = [
  ["Billiges Geld", "Niedrige Zinsen nach 2001, Immobilienboom."],
  ["Schlechte Kredite", "Subprime-Hypotheken, sofort weiterverkauft."],
  ["Verbriefung", "Kredite gebündelt, mit Bestnote AAA bewertet."],
  ["Hebel", "Investmentbanken leihen ein Vielfaches des Eigenkapitals."],
  ["Der Run", "Bear Stearns, Lehman: Geldgeber ziehen ab. Der Staat rettet."],
];

const Dominoes = () => {
  const [fallen, setFallen] = useState(0);
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-end justify-between gap-2 sm:gap-6 sm:px-6">
        {chain.map(([name], i) => (
          <div key={name} data-fallen={i < fallen} className="domino panel big grid h-28 flex-1 place-items-center text-2xl font-bold sm:h-40">{i + 1}</div>
        ))}
      </div>
      <Choice onClick={() => setFallen(fallen === chain.length ? 0 : fallen + 1)} className="pulse self-center">
        {fallen === 0 ? "👉 Anstoßen" : fallen === chain.length ? "Aufstellen" : "Weiter fallen"}
      </Choice>
      <div className="panel min-h-24 px-5 py-4 text-lg" aria-live="polite">
        <div key={fallen} className="deck-reveal">
        {fallen ? <><strong className="text-(--d-accent)">{chain[fallen - 1][0]}. </strong>{chain[fallen - 1][1]}</> : "Fünf Steine. Stoß den ersten an."}
        </div>
      </div>
    </div>
  );
};

const Verdict = () => {
  const [vote, setVote] = useState<string>();
  return (
    <div className="flex flex-col gap-6">
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "Dafür spricht", detail: "Banken wie Citigroup mischten Einlagen, Handel und Hypotheken. Zu groß zum Scheitern."},
        {label: "Dagegen spricht", detail: "Lehman und Bear Stearns waren reine Investmentbanken, AIG ein Versicherer. Das alte Gesetz hätte sie nicht gestoppt."},
        {label: "Heute", detail: "USA: Volcker Rule (2010). Deutschland: Trennbankengesetz (2013). Großbritannien: Ring-Fencing."},
      ]}/>
      <div className="flex flex-wrap items-center gap-4">
        <span className="font-semibold">Deine Meinung?</span>
        {["Ja", "Teilweise", "Nein"].map((answer) => (
          <Choice key={answer} pressed={vote === answer} onClick={() => setVote(answer)}>{answer}</Choice>
        ))}
      </div>
      {vote && <div className="deck-reveal"><Note>Mein Fazit: Nicht die Ursache, aber ein Verstärker. Den Auslöser lieferten Subprime-Kredite, Verbriefung und Hebel.</Note></div>}
    </div>
  );
};

const talk: Talk = {
  title: "Glass-Steagall: 1929 bis 2008",
  lang: "de",
  theme: "gold",
  slides: [
    {title: "Glass-Steagall", kicker: "Finanzwissen in 10 Minuten", image: "ai-run-1929.jpg", body: (
      <Explorer items={years.map(([year, name, text], i) => ({
        image: ["ai-library-1907.jpg", "ai-run-1929.jpg", "carter-glass.jpg", "ai-crash-2008.jpg"][i],
        label: <><span className="block font-serif text-2xl font-bold">{year}</span>{name}</>,
        detail: text,
      }))}/>
    )},
    {title: "„Das Wichtigste ist der Charakter.“", kicker: "J. P. Morgan vor einem Kongressausschuss, 1912", image: "ai-library-1907.jpg", body: (
      <div className="flex flex-col items-center gap-8 sm:flex-row">
        <Portrait src="pierpont-morgan.jpg" name="J. P. Morgan"/>
        <p>1907 sperrte er der Überlieferung nach New Yorks Bankiers in seine Bibliothek, bis sie einen Rettungsfonds beschlossen. Eine Zentralbank gab es noch nicht.</p>
      </div>
    )},
    {title: "1929: Spargeld und Spekulation", kicker: "Ein Kreislauf, der das Vertrauen zerstört", body: <Cycle/>},
    {title: "Bankenrun: probier es aus", kicker: "Simulation", body: <BankRun/>},
    {title: "1933: Zwei Jobs, zwei Banken", kicker: "Glass-Steagall Act", body: <Separation/>},
    {title: "Warum es fiel: 1987 bis 1999", image: "ai-wall.jpg", body: (
      <Explorer items={[
        {label: "1987–1996", detail: "Aufseher lockern das Gesetz: Wertpapier-Töchter erlaubt, Grenze bis 25 % des Umsatzes."},
        {label: "Der Druck", detail: "Banken verweisen auf Europa: Universalbanken, auch deutsche, durften schon immer alles."},
        {label: "1998", detail: "Citicorp und Travelers fusionieren. Nach altem Recht verboten, also ändert der Kongress das Recht."},
        {label: "1999", detail: "Gramm-Leach-Bliley Act: große überparteiliche Mehrheiten, Präsident Clinton unterzeichnet."},
      ]}/>
    )},
    {title: "2008: Was kaputtging", kicker: "Fünf Schritte", image: "ai-crash-2008.jpg", body: <Dominoes/>},
    {title: "War die Aufhebung schuld?", body: <Verdict/>},
    {title: "Drei Lehren", image: "ai-run-1929.jpg", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "Regeln folgen Krisen", detail: "1929 schuf die Regeln. 70 Jahre später war die Erinnerung verblasst."},
        {label: "Gemischtes Risiko ist verstecktes Risiko", detail: "Was von außen schwer zu sehen ist, ist schwer zu bepreisen."},
        {label: "Vertrauen ist das Produkt", detail: "Ein Bankenrun ist Vertrauen, das das Gebäude verlässt."},
      ]}/>
    )},
    {title: "Hast du aufgepasst?", kicker: "Quiz", body: (
      <Quiz score="{n} von {total} richtig" questions={[
        {q: "Was trennte Glass-Steagall?", options: ["Banken und Versicherer", "Einlagen- und Investmentbanking", "Zentralbank und Staat"], right: 1},
        {q: "Was schützt Sparer seit 1933?", options: ["Die FDIC", "Die Volcker Rule", "Der Dawes-Plan"], right: 0},
        {q: "Welches Gesetz hob die Trennung 1999 auf?", options: ["Dodd-Frank", "Trennbankengesetz", "Gramm-Leach-Bliley"], right: 2},
      ]}/>
    )},
    {title: "Pecora: Banken müssen sich entscheiden", backup: true, body: (
      <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start">
        <Portrait src="charles-mitchell.jpg" name="Charles E. Mitchell, National City Bank" className="w-40"/>
        <div className="flex w-full flex-col gap-5">
          <p>Senatsanhörungen deckten auf, wie Banken Spareinlagen mit Spekulation vermischten. Kronzeuge war Charles Mitchell, Chef der National City Bank, deren Wertpapier-Tochter riskante Aktien an Sparer verkaufte.</p>
          <Explorer columns="grid-cols-2 lg:grid-cols-4" items={[
            {label: "1932–34", detail: "Pecora-Anhörungen: Der Senat holt die Bankiers vor Gericht."},
            {label: "1933", detail: "Glass-Steagall Act: Geschäfts- und Investmentbanking werden getrennt."},
            {label: "1933–35", detail: "FDIC: Einlagensicherung. Ein Run vernichtet Kleinsparer nicht mehr."},
            {label: "1935", detail: "Morgan Stanley wird gegründet; J.P. Morgan bleibt Einlagenbank."},
          ]}/>
        </div>
      </div>
    )},
    {title: "Das Haus Morgan", backup: true, body: (
      <>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="flex gap-4">
            <Portrait src="pierpont-morgan.jpg" name="Pierpont" className="w-24"/>
            <p className="text-sm">Finanzier, der New York 1907 rettete. Wegen seiner berühmten Nase mied er Kameras, Fotos wurden retuschiert.</p>
          </div>
          <div className="flex gap-4">
            <Portrait src="jack-morgan.jpg" name="Jack (sein Sohn)" className="w-24"/>
            <p className="text-sm">Übernahm 1913. Sagte bei den Pecora-Anhörungen aus; 1935 spaltete sich Morgan Stanley ab.</p>
          </div>
        </div>
        <Explorer columns="grid-cols-2" items={[
          {label: "Hausregeln", detail: <Points items={["Privatfirma", "Kein Aktienhandel", "Keine Medien", "Treue Kunden"]}/>},
          {label: "Eigenheiten", detail: <Points items={["3 Monate frei", "Diskretion", "Pecora-Zeuge", "Wenige Kunden"]}/>},
        ]}/>
      </>
    )},
    {title: "Die Reformer waren keine Heiligen", backup: true, body: (
      <div className="flex flex-col items-center gap-8 sm:flex-row">
        <Portrait src="carter-glass.jpg" name="Carter Glass, Mitautor von Glass-Steagall"/>
        <div className="flex flex-col gap-4">
          <blockquote className="font-serif text-2xl leading-snug" lang="en">“Discrimination! Why that is exactly what we propose.”</blockquote>
          <p className="text-sm soft">Carter Glass, Verfassungskonvent von Virginia 1901–02</p>
          <p>Glass sprach hier darüber, schwarze Bürger vom Wahlrecht auszuschließen. Die Zahl der wahlberechtigten Schwarzen in Virginia sank von etwa 147.000 auf 21.000. Das erklärt nicht das Bankengesetz und ist nicht zu entschuldigen.</p>
        </div>
      </div>
    )},
    {title: "Politik: Reparationen nach dem Ersten Weltkrieg", backup: true, body: (
      <>
        <p>Deutschland schuldete riesige Kriegsschulden. Morgan-Partner halfen, die Zahlungspläne zu gestalten.</p>
        <div className="grid grid-cols-2 gap-4"><Stat value="1924" label="Dawes-Plan"/><Stat value="1929" label="Young-Plan"/></div>
        <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
          {label: "Thomas Lamont", detail: "Morgan-Partner. Beriet zu Reparationen und internationalen Krediten."},
          {label: "Hjalmar Schacht", detail: "Deutscher Reichsbankchef. Später Hitlers Wirtschaftsminister."},
          {label: "Mussolini", detail: "Morgan half, Italien zu finanzieren. Lamont lobte das Regime anfangs."},
        ]}/>
      </>
    )},
  ],
};

export default talk;
