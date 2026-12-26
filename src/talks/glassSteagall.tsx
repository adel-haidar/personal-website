import {useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Explorer, Note, Points, Portrait, Stat} from "@/talks/parts";

const years = [
  ["1907", "Die Panik", "Panik in New York. Eine Zentralbank gab es noch nicht."],
  ["1929", "Der Crash", "Kurse fallen, Sparer stürmen die Schalter."],
  ["1933", "Das Gesetz", "Glass-Steagall trennt Einlagen- und Investmentbanken."],
  ["2008", "Die Krise", "Der Run kehrt in moderner Form zurück."],
];

const jobs = {
  Einlagenbank: ["Nimmt Einlagen", "Vergibt Kredite"],
  Investmentbank: ["Platziert Aktien", "Handelt Wertpapiere"],
};

const Separation = () => {
  const [split, setSplit] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-4">
        <Choice pressed={!split} onClick={() => setSplit(false)}>Vorher: eine Bank, beide Jobs</Choice>
        <Choice pressed={split} onClick={() => setSplit(true)}>Ab 1933: zwei Banken</Choice>
      </div>
      <div className={`grid transition-all duration-500 ${split ? "gap-6 sm:grid-cols-2" : "neu-pressed gap-0 p-3 [--neu-depth:0.3] sm:grid-cols-2"}`}>
        {Object.entries(jobs).map(([bank, tasks]) => (
          <div key={bank} className={split ? "deck-reveal neu p-4 [--neu-depth:0.6]" : "p-4"}>
            <h3 className="font-bold">{split ? bank : "Eine Bank"}</h3>
            <ul className="mt-3 flex flex-col gap-3">
              {tasks.map((task) => <li key={task} className="neu-pressed px-4 py-2 text-sm [--neu-depth:0.3]">{task}</li>)}
            </ul>
          </div>
        ))}
      </div>
      {split && <p className="deck-reveal text-sm">Dazu kam die Einlagensicherung (FDIC). J.P. Morgan blieb Einlagenbank, Morgan Stanley (1935) wurde Investmentbank.</p>}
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
  slides: [
    {title: "Glass-Steagall", kicker: "Finanzwissen in 10 Minuten", body: (
      <Explorer items={years.map(([year, name, text]) => ({
        label: <><span className="block font-serif text-2xl font-bold">{year}</span>{name}</>,
        detail: text,
      }))}/>
    )},
    {title: "„Das Wichtigste ist der Charakter.“", kicker: "J. P. Morgan vor einem Kongressausschuss, 1912", body: (
      <div className="flex flex-col items-center gap-8 sm:flex-row">
        <Portrait src="pierpont-morgan.jpg" name="J. P. Morgan"/>
        <p>1907 sperrte er der Überlieferung nach New Yorks Bankiers in seine Bibliothek, bis sie einen Rettungsfonds beschlossen. Eine Zentralbank gab es noch nicht.</p>
      </div>
    )},
    {title: "1929: Spargeld und Spekulation", kicker: "Ein Kreislauf, der das Vertrauen zerstört", body: (
      <Explorer items={[
        {label: "1 · Spargeld", detail: "Sparer vertrauen den Banken ihr Geld an."},
        {label: "2 · Spekulation", detail: "Wertpapier-Töchter verkaufen riskante Aktien, oft an dieselben Sparer."},
        {label: "3 · Crash und Run", detail: "Kurse fallen, Kredite platzen, Sparer stürmen die Schalter."},
        {label: "4 · Banken kippen", detail: "Rund 9.000 Banken gehen pleite. Die Geldmenge schrumpft."},
      ]}/>
    )},
    {title: "1933: Zwei Jobs, zwei Banken", kicker: "Glass-Steagall Act", body: <Separation/>},
    {title: "Warum es fiel: 1987 bis 1999", body: (
      <Explorer items={[
        {label: "1987–1996", detail: "Aufseher lockern das Gesetz: Wertpapier-Töchter erlaubt, Grenze bis 25 % des Umsatzes."},
        {label: "Der Druck", detail: "Banken verweisen auf Europa: Universalbanken, auch deutsche, durften schon immer alles."},
        {label: "1998", detail: "Citicorp und Travelers fusionieren. Nach altem Recht verboten, also ändert der Kongress das Recht."},
        {label: "1999", detail: "Gramm-Leach-Bliley Act: große überparteiliche Mehrheiten, Präsident Clinton unterzeichnet."},
      ]}/>
    )},
    {title: "2008: Was kaputtging", kicker: "Fünf Schritte", body: (
      <Explorer columns="grid-cols-2 md:grid-cols-5" items={[
        {label: "01 Billiges Geld", detail: "Niedrige Zinsen nach 2001, Immobilienboom."},
        {label: "02 Schlechte Kredite", detail: "Subprime-Hypotheken, sofort weiterverkauft."},
        {label: "03 Verbriefung", detail: "Kredite gebündelt, mit Bestnote AAA bewertet."},
        {label: "04 Hebel", detail: "Investmentbanken leihen ein Vielfaches des Eigenkapitals."},
        {label: "05 Der Run", detail: "Bear Stearns, Lehman: Geldgeber ziehen ab. Der Staat rettet."},
      ]}/>
    )},
    {title: "War die Aufhebung schuld?", body: <Verdict/>},
    {title: "Drei Lehren", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "Regeln folgen Krisen", detail: "1929 schuf die Regeln. 70 Jahre später war die Erinnerung verblasst."},
        {label: "Gemischtes Risiko ist verstecktes Risiko", detail: "Was von außen schwer zu sehen ist, ist schwer zu bepreisen."},
        {label: "Vertrauen ist das Produkt", detail: "Ein Bankenrun ist Vertrauen, das das Gebäude verlässt."},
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
          <p className="text-sm text-(--neu-text-muted)">Carter Glass, Verfassungskonvent von Virginia 1901–02</p>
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
