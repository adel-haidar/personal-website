import {useState} from "react";
import type {Talk} from "@/talks/Deck";
import {Choice, Explorer, Note, Points, Stat} from "@/talks/parts";

const attributes = [["Over 18", "yes"], ["Date of birth", "14 May 1990"], ["Full name", "Erika Mustermann"],
  ["Address", "Musterstraße 1, Berlin"], ["Nationality", "German"]];

const Disclosure = () => {
  const [shared, setShared] = useState<string[]>(["Over 18"]);
  const toggle = (name: string) => setShared((now) => now.includes(name) ? now.filter((n) => n !== name) : [...now, name]);
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-3">
        <h3 className="font-bold">Your wallet: tap what to share</h3>
        {attributes.map(([name]) => (
          <Choice key={name} pressed={shared.includes(name)} onClick={() => toggle(name)} className="text-left">{name}</Choice>
        ))}
      </div>
      <div className="neu-pressed flex flex-col gap-3 p-5 [--neu-depth:0.3]">
        <h3 className="font-bold">What the bank receives</h3>
        {shared.length === 0 ? <p className="text-(--neu-text-muted)">Nothing.</p> : (
          <dl className="flex flex-col gap-2 text-sm">
            {attributes.filter(([name]) => shared.includes(name)).map(([name, value]) => (
              <div key={name} className="deck-reveal flex justify-between gap-3"><dt>{name}</dt><dd className="font-semibold">{value}</dd></div>
            ))}
          </dl>
        )}
        <p className="mt-auto text-xs text-(--neu-text-muted)">Sample person. Selective disclosure keeps data exposure to a minimum.</p>
      </div>
    </div>
  );
};

const talk: Talk = {
  title: "EUDI Wallet: Digital Identity & Impact on European Banking",
  lang: "en",
  slides: [
    {title: "EUDI Wallet", kicker: "Digital identity & impact on European banking", body: (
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
    {title: "Advantages", body: (
      <>
        <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
          {label: "Know Your Customer", detail: <Points items={["Government-issued, legally binding credentials. No more video identification, branch visits, document uploads or OTP processes.", "Account opening drops from days to minutes."]}/>},
          {label: "Prevent fraud", detail: <Points items={["Government-issued credentials eliminate document fraud.", "Biometric and cryptographic verification makes deepfake and social engineering attacks harder."]}/>},
          {label: "Prevent money laundering", detail: "A verified identity linked to a real person makes it harder to open fraudulent accounts or to layer transactions under false identities."},
        ]}/>
        <Note>Open question: not all regulations are final. Who is legally responsible when authentication does not work?</Note>
      </>
    )},
    {title: "Where does the data come from?", body: (
      <Explorer columns="grid-cols-2" items={[
        {label: "PID (person identification data)", detail: "In Germany: Bundesdruckerei."},
        {label: "Attestations", detail: <><p>Universities, hospitals, banks. For example:</p><Points items={["Driving licence", "Certificates and transcripts", "Proof of account opening"]}/></>},
      ]}/>
    )},
    {title: "How does the integration work?", body: (
      <>
        <div className="flex flex-col items-stretch gap-3 text-center sm:flex-row sm:items-center">
          <div className="neu flex-1 p-4 [--neu-depth:0.5]">Wallet (holder)</div>
          <div className="text-sm font-semibold text-(--neu-knob-ink)">⇄ OpenID4VP ⇄</div>
          <div className="neu flex-1 p-4 [--neu-depth:0.5]">Relying Party (RP)</div>
        </div>
        <p>A relying party requests credentials from the wallet with OpenID for Verifiable Presentations (OpenID4VP).</p>
        <Note>Try it: <a className="underline underline-offset-4" href="https://playground.france-identite.gouv.fr/playground/" target="_blank" rel="noreferrer">EUDI Playground (France Identité)</a></Note>
      </>
    )},
    {title: "Implementation status & deadlines", body: (
      <>
        <div className="grid grid-cols-2 gap-4">
          <Stat value="Dec 2026" label="Each member state offers at least one EUDI Wallet"/>
          <Stat value="Dec 2027" label="Banks and large online platforms must accept it for authentication and KYC"/>
        </div>
        <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
          {label: "Advanced", detail: "Scandinavia and the Baltics (NOBID consortium). Mature eID, high readiness."},
          {label: "In progress", detail: "Germany, France, Spain (DC4EU pilot). Strong investment."},
          {label: "Behind", detail: "Several Eastern European states. Infrastructure gaps."},
        ]}/>
        <p className="text-sm text-(--neu-text-muted)">Country status as presented in the talk. The first deadline (24 December 2026) has since passed.</p>
      </>
    )},
    {title: "Impact on banks & customers", body: (
      <Explorer columns="grid-cols-1 sm:grid-cols-3" items={[
        {label: "01 Streamlined onboarding", detail: "No more video identification, branch visits or manual document uploads."},
        {label: "02 Less fraud & AML risk", detail: "Pre-verified identity attributes mean less manual screening, fewer false positives and lower operational risk for compliance teams."},
        {label: "03 New business", detail: <Points items={["Banks can offer trusted identity services to e-government, healthcare and telco: new revenue beyond traditional banking.", "Cross-border onboarding becomes frictionless: a German bank can onboard a Spanish customer in minutes without extra documents."]}/>},
      ]}/>
    )},
    {title: "Global comparison: digital identity in banking", body: (
      <Explorer columns="grid-cols-3" items={[
        {label: "EU", detail: "One unified, interoperable standard with legal deadlines."},
        {label: "ASEAN", detail: <Points items={["Singapore leads: Singpass (digital identity app), Myinfo (customer and business information), Sign (national digital signature), SGFinDex (financial data exchange), UEN (unique business identification number).", "Digital Economy Framework Agreement: the first major region-wide digital economy agreement, covering data flows, digital identity, e-commerce, cybersecurity and payments across the member states.", "Not mandatory: member states implement at their own pace."]}/>},
        {label: "GCC", detail: <><p>No unified approach, but each country has strong infrastructure:</p><Points items={["UAE: UAE Pass", "Saudi Arabia: Nafath / Absher (Vision 2030)", "Qatar: QDI", "Bahrain: eKey", "Kuwait: Kuwait Mobile ID", "Oman: THEQA"]}/></>},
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
