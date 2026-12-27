import {useEffect, useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Count, Explorer, Note, Points, Quiz, Stat} from "@/talks/parts";

const attributes = [["Over 18", "yes"], ["Date of birth", "14 May 1990"], ["Full name", "Erika Mustermann"],
  ["Address", "Musterstraße 1, Berlin"], ["Nationality", "German"]];

const Disclosure = () => {
  const [shared, setShared] = useState<string[]>(["Over 18"]);
  const [sent, setSent] = useState(false);
  const toggle = (name: string) => { setSent(false); setShared((now) => now.includes(name) ? now.filter((n) => n !== name) : [...now, name]); };
  const exposed = Math.round((shared.length / attributes.length) * 100);
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      <div className="mx-auto flex w-full max-w-xs flex-col gap-2 rounded-[2.5rem] border-4 border-(--d-fg)/30 bg-black/40 p-4 pb-6">
        <div className="mx-auto mb-1 h-1.5 w-20 rounded-full bg-(--d-fg)/30"/>
        <h3 className="text-center font-bold">My wallet</h3>
        {attributes.map(([name]) => (
          <Choice key={name} pressed={shared.includes(name)} onClick={() => toggle(name)} className="text-left">
            {shared.includes(name) ? "✓ " : "🔒 "}{name}
          </Choice>
        ))}
        <Choice onClick={() => setSent(true)} disabled={!shared.length} className="pulse mt-2 text-center">Present to the bank ➜</Choice>
      </div>
      <div className="flex flex-col gap-4">
        <div className="panel flex min-h-56 flex-col gap-3 p-5">
          <h3 className="font-bold">🏦 What the bank receives</h3>
          {sent ? (
            <dl className="flex flex-col gap-2">
              {attributes.filter(([name]) => shared.includes(name)).map(([name, value], i) => (
                <div key={name} className="deck-reveal flex justify-between gap-3" style={{animationDelay: `${i * 150}ms`, animationFillMode: "both"}}>
                  <dt>{name}</dt><dd className="font-semibold text-(--d-accent)">{value} ✓</dd>
                </div>
              ))}
            </dl>
          ) : <p className="soft">Nothing yet. Choose what to share, then present.</p>}
        </div>
        <div>
          <div className="mb-1 flex justify-between text-sm"><span>Data exposed</span><span>{exposed} %</span></div>
          <div className="h-3 overflow-hidden rounded-full bg-black/40">
            <div className="h-full transition-all duration-500" style={{width: `${exposed}%`, background: exposed > 40 ? "var(--d-accent2)" : "var(--d-accent)"}}/>
          </div>
        </div>
        <p className="soft text-xs">Sample person. Selective disclosure keeps data exposure to a minimum.</p>
      </div>
    </div>
  );
};

const lanes = [
  {name: "Traditional onboarding", steps: ["Fill in forms", "Video identification", "Upload documents", "Wait for review", "Account open"], tick: 1500},
  {name: "With EUDI Wallet", steps: ["Scan QR code", "Approve in wallet", "Account open"], tick: 600},
];

const Race = () => {
  const [time, setTime] = useState<number>();
  const finished = lanes.every((lane) => (time ?? 0) >= lane.steps.length * lane.tick);
  useEffect(() => {
    if (time === undefined || finished) return;
    const timer = setTimeout(() => setTime(time + 100), 100);
    return () => clearTimeout(timer);
  }, [time, finished]);
  return (
    <div className="flex flex-col gap-4">
      <Choice onClick={() => setTime(0)} className="pulse self-start">🏁 {time === undefined ? "Start the race" : "Race again"}</Choice>
      {lanes.map((lane, i) => {
        const progress = Math.min((time ?? 0) / (lane.steps.length * lane.tick), 1);
        const step = lane.steps[Math.min(Math.floor((time ?? 0) / lane.tick), lane.steps.length - 1)];
        return (
          <div key={lane.name} className="panel px-4 py-3">
            <div className="flex justify-between gap-3 text-sm"><strong>{lane.name}</strong><span className="soft">{time === undefined ? "ready" : progress === 1 ? "✓ done" : step}</span></div>
            <div className="relative mt-3 h-9 rounded-full bg-black/40">
              <div className="h-full rounded-full transition-all duration-100 ease-linear" style={{width: `${progress * 100}%`, background: i ? "var(--d-accent)" : "var(--d-accent2)"}}/>
              <span className="absolute top-0 text-2xl transition-all duration-100 ease-linear" style={{left: `calc(${progress} * (100% - 2rem))`}}>{i ? "🚀" : "🐢"}</span>
            </div>
          </div>
        );
      })}
      <p className="soft text-xs">Days versus minutes, sped up. The steps are an illustration.</p>
    </div>
  );
};

const actors = ["🏦 Bank (verifier)", "📱 Wallet (holder)"];
const flow = [
  {at: 0, icon: "📨", text: "The bank sends a presentation request over OpenID4VP, listing only the information it needs."},
  {at: 100, icon: "👀", text: "The wallet shows you who is asking for what. You give your consent."},
  {at: 100, icon: "🔏", text: "The wallet creates a Verifiable Presentation."},
  {at: 0, icon: "📤", text: "The presentation travels to the bank."},
  {at: 0, icon: "✅", text: "The bank checks the issuer's signature, validity, revocation status, trust chain and holder binding."},
];

const Flow = () => {
  const [step, setStep] = useState(0);
  const {at, icon, text} = flow[step];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex justify-between gap-3 text-center font-semibold">
        {actors.map((actor, i) => <div key={actor} className={`panel px-4 py-5 transition-transform ${at === i * 100 ? "scale-110 !border-(--d-accent)" : ""}`}>{actor}</div>)}
      </div>
      <div className="relative mx-6 h-12">
        <div className="absolute top-1/2 h-1 w-full rounded bg-(--d-fg)/20"/>
        <span className="packet absolute top-0 -translate-x-1/2 text-4xl" style={{left: `${at}%`}}>{icon}</span>
      </div>
      <p key={step} className="deck-reveal panel min-h-24 px-5 py-4 text-lg"><strong className="text-(--d-accent)">Step {step + 1} of {flow.length}. </strong>{text}</p>
      <Choice onClick={() => setStep((step + 1) % flow.length)} className="pulse self-center">{step === flow.length - 1 ? "↺ Start again" : "Next step ➜"}</Choice>
    </div>
  );
};

// A tile map: each square sits roughly where the country does. [code, column, row]
const europe: [string, number, number][] = [["IS", 1, 1], ["NO", 4, 1], ["SE", 5, 1], ["FI", 6, 1], ["EE", 7, 2], ["LV", 7, 3], ["LT", 6, 3], ["IE", 1, 3],
  ["DK", 4, 3], ["NL", 3, 4], ["DE", 4, 4], ["PL", 5, 4], ["BE", 3, 5], ["LU", 3, 6], ["CZ", 5, 5], ["SK", 6, 5], ["FR", 2, 6], ["AT", 4, 6], ["HU", 5, 6],
  ["RO", 6, 6], ["LI", 3, 7], ["SI", 4, 7], ["HR", 5, 7], ["BG", 6, 7], ["PT", 1, 8], ["ES", 2, 8], ["IT", 4, 8], ["GR", 6, 8], ["CY", 8, 9], ["MT", 4, 9]];
const groups = [
  {name: "Advanced", codes: ["IS", "NO", "SE", "FI", "DK", "EE", "LV", "LT"], color: "#35e6a0", text: "Scandinavia and the Baltics (NOBID consortium). Mature eID, high readiness."},
  {name: "In progress", codes: ["DE", "FR", "ES"], color: "#ffc83d", text: "Germany, France, Spain (DC4EU pilot). Strong investment."},
  {name: "Behind", codes: ["PL", "CZ", "SK", "HU", "RO", "BG", "SI", "HR"], color: "#ff5f6d", text: "Several Eastern European states. Infrastructure gaps."},
];

const EuropeMap = () => {
  const [active, setActive] = useState(0);
  return (
    <div className="grid items-center gap-5 md:grid-cols-2">
      <div className="grid grid-cols-8 gap-1">
        {europe.map(([code, column, row]) => {
          const group = groups.findIndex((item) => item.codes.includes(code));
          return (
            <button key={code} type="button" disabled={group < 0} onClick={() => setActive(group)}
                    aria-label={group < 0 ? code : `${code}: ${groups[group].name}`} aria-pressed={group < 0 ? undefined : group === active}
                    className={`grid aspect-square place-items-center rounded-md text-xs font-bold transition-all duration-300 ${group === active ? "scale-110" : group < 0 ? "opacity-40" : "opacity-60"}`}
                    style={{gridColumn: column, gridRow: row, background: groups[group]?.color ?? "#555a7a", color: group < 0 ? "#fff" : "#10102a"}}>
              {code}
            </button>
          );
        })}
      </div>
      <div className="flex flex-col gap-3">
        {groups.map((group, i) => (
          <Choice key={group.name} pressed={i === active} onClick={() => setActive(i)} className="text-left">
            <span aria-hidden="true" className="me-2 inline-block size-3 rounded-full" style={{background: group.color}}/>{group.name}
          </Choice>
        ))}
        <p key={active} className="deck-reveal panel px-4 py-3">{groups[active].text}</p>
        <p className="soft text-xs">Country status as presented in the talk; grey countries were not named. The first deadline (24 December 2026) has since passed.</p>
      </div>
    </div>
  );
};

// Days left until the banks' deadline at the end of 2027.
const daysLeft = () => Math.max(Math.ceil((Date.UTC(2027, 11, 24) - Date.now()) / 86_400_000), 0);

const talk: Talk = {
  title: "EUDI Wallet: Digital Identity & Impact on European Banking",
  lang: "en",
  theme: "violet",
  slides: [
    {title: "EUDI Wallet", kicker: "Digital identity & impact on European banking", image: "ai-wallet.jpg", body: (
      <Explorer items={[
        {label: "01 Wallet & eIDAS 2.0", detail: "What the EUDI Wallet is, and the eIDAS 2.0 regulation."},
        {label: "02 Advantages & concerns", detail: "KYC, fraud and anti-money-laundering."},
        {label: "03 Deadlines", detail: "What states and banks have to do, and by when."},
        {label: "04 Global comparison", detail: "EU, GCC and Singapore."},
      ]}/>
    )},
    {title: "What is the EUDI Wallet?", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "01 Digital identity wallet", detail: "An EU-wide, mobile-first standard for authentication."},
        {label: "02 Key objectives", detail: <Points items={["Secure cross-border digital identification across all EU member states.", "Legally equivalent to showing a passport, but fully online-native.", "80% of EU citizens to use a digital identity solution by 2030."]}/>},
        {label: "03 eIDAS 2.0 regulation", detail: <Points items={["Regulation (EU) 2024/1183 requires banks and financial institutions to accept the EUDI Wallet as a valid means of identification by the end of 2027.", "Selective disclosure: instead of sharing a full date of birth, users can simply confirm they are over 18."]}/>},
      ]}/>
    )},
    {title: "Try selective disclosure", kicker: "Share only what is needed", body: <Disclosure/>},
    {title: "Advantages", image: "ai-shield.jpg", body: (
      <>
        <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
          {label: "Know Your Customer", detail: <Points items={["Government-issued, legally binding credentials. No more video identification, branch visits, document uploads or OTP processes.", "Account opening drops from days to minutes."]}/>},
          {label: "Prevent fraud", detail: <Points items={["Government-issued credentials eliminate document fraud.", "Biometric and cryptographic verification makes deepfake and social engineering attacks harder."]}/>},
          {label: "Prevent money laundering", detail: "A verified identity linked to a real person makes it harder to open fraudulent accounts or to layer transactions under false identities."},
        ]}/>
        <Note>Open question: not all regulations are final. Who is legally responsible when authentication does not work?</Note>
      </>
    )},
    {title: "Where does the data come from?", image: "ai-data.jpg", body: (
      <Explorer columns="grid-cols-2" items={[
        {label: "PID (person identification data)", detail: "In Germany: Bundesdruckerei."},
        {label: "Attestations", detail: <><p>Universities, hospitals, banks. For example:</p><Points items={["Driving licence", "Certificates and transcripts", "Proof of account opening"]}/></>},
      ]}/>
    )},
    {title: "How does the integration work?", kicker: "Relying Party · OpenID4VP", body: (
      <>
        <Flow/>
        <Note>Try it: <a className="underline underline-offset-4" href="https://playground.france-identite.gouv.fr/playground/" target="_blank" rel="noreferrer">EUDI Playground (France Identité)</a></Note>
      </>
    )},
    {title: "Onboarding race", kicker: "Days vs. minutes", body: <Race/>},
    {title: "Implementation status", kicker: "Tap the map", body: <EuropeMap/>},
    {title: "Deadlines", body: (
      <div className="grid gap-4 sm:grid-cols-3">
        <Stat value="Dec 2026" label="Each member state offers at least one EUDI Wallet (passed)"/>
        <Stat value="Dec 2027" label="Banks and large online platforms must accept it for authentication and KYC"/>
        <Stat value={<Count to={daysLeft()}/>} label="days left for banks"/>
      </div>
    )},
    {title: "Impact on banks & customers", image: "ai-counter.jpg", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "01 Streamlined onboarding", detail: "No more video identification, branch visits or manual document uploads."},
        {label: "02 Less fraud & AML risk", detail: "Pre-verified identity attributes mean less manual screening, fewer false positives and lower operational risk for compliance teams."},
        {label: "03 New business", detail: <Points items={["Banks can offer trusted identity services to e-government, healthcare and telco: new revenue beyond traditional banking.", "Cross-border onboarding becomes frictionless: a German bank can onboard a Spanish customer in minutes without extra documents."]}/>},
      ]}/>
    )},
    {title: "Global comparison: digital identity in banking", image: "ai-globe.jpg", body: (
      <Explorer columns="grid-cols-3" items={[
        {label: "EU", detail: "One unified, interoperable standard with legal deadlines."},
        {label: "ASEAN", detail: <Points items={["Singapore leads: Singpass (digital identity app), Myinfo (customer and business information), Sign (national digital signature), SGFinDex (financial data exchange), UEN (unique business identification number).", "Digital Economy Framework Agreement: the first major region-wide digital economy agreement, covering data flows, digital identity, e-commerce, cybersecurity and payments across the member states.", "Not mandatory: member states implement at their own pace."]}/>},
        {label: "GCC", detail: <><p>No unified approach, but each country has strong infrastructure:</p><Points items={["UAE: UAE Pass", "Saudi Arabia: Nafath / Absher (Vision 2030)", "Qatar: QDI", "Bahrain: eKey", "Kuwait: Kuwait Mobile ID", "Oman: THEQA"]}/></>},
      ]}/>
    )},
    {title: "Quick check", kicker: "Quiz", body: (
      <Quiz score="{n} of {total} correct" questions={[
        {q: "A shop needs to know you are an adult. What do you share?", options: ["Date of birth", "“Over 18”", "Passport scan"], right: 1},
        {q: "Which protocol requests credentials from the wallet?", options: ["OpenID4VP", "SMTP", "OTP"], right: 0},
        {q: "By when must banks accept the wallet?", options: ["2025", "End of 2027", "2035"], right: 1},
      ]}/>
    )},
    {title: "Key takeaways", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "Advantages", detail: <Points items={["Easy cross-border integration", "Less fraud and money laundering", "Less bureaucracy"]}/>},
        {label: "Deadlines", detail: <Points items={["December 2026 for EU member states", "December 2027 for banks"]}/>},
        {label: "Global perspective", detail: <Points items={["ASEAN and DEFA: no deadline, Singapore in the lead", "GCC: advanced systems per country", "EU: unified, interoperable standard"]}/>},
      ]}/>
    )},
  ],
};

export default talk;
