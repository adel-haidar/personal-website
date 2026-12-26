import ArticleLayout from "@/components/ArticleLayout";

// First published on LinkedIn, 27 July 2026.
const EudiBanking = () => (
  <ArticleLayout image="/assets/eudi-wallet.jpg" alt="EU Digital Identity Wallet" lang="en" back="/tech-articles"
                 title="EUDI in Banking: From Wallets to Real-World Integration">
    <p>The European Digital Identity Wallet (EUDI Wallet) is designed to enable individuals to store, manage, and selectively share digital identity data and electronic attestations of attributes.</p>
    <p>For banks, the implications go beyond simply supporting a new wallet. The real challenge is integrating the issuance and verification of digital credentials into existing banking processes while maintaining security, privacy, regulatory compliance, and a smooth customer experience.</p>
    <h2>Two important communication flows</h2>
    <h3>OpenID for Verifiable Credential Issuance</h3>
    <p>With OpenID for Verifiable Credential Issuance (OID4VCI), the bank acts as the Credential Issuer. Depending on the use case, a bank could issue credentials such as proof of account ownership, account status, or other financial attributes.</p>
    <p>Two flows are particularly relevant.</p>
    <p>In the Authorization Code Flow, the user authenticates through the issuer’s authorization process before the wallet can request the credential. The user may already be known to the bank, but authentication is still required. After successful authentication, the wallet receives an authorization code and exchanges it for an access token. The credential is then requested from the Credential Endpoint.</p>
    <p>In the Pre-Authorized Code Flow, the issuer pre-authorizes the issuance of a credential and generates a single-use pre-authorized code. This code can be transferred to the wallet, for example through a QR code or deep link. If required, the user must also provide a transaction code (tx_code). The wallet then exchanges the code for an access token and requests the credential.</p>
    <h3>OpenID for Verifiable Presentations</h3>
    <p>With OpenID for Verifiable Presentations (OID4VP), the bank acts as the Relying Party, or Verifier.</p>
    <p>The bank sends a presentation request to the wallet and specifies the information required for the particular use case. This could include proof of age, proof of income, or confirmation of a specific account attribute.</p>
    <p>The wallet creates a Verifiable Presentation and sends it to the bank. The bank then verifies, among other things:</p>
    <ul>
      <li>The issuer’s signature</li>
      <li>The validity of the credential</li>
      <li>Its status and possible revocation</li>
      <li>The issuer’s trust chain</li>
      <li>The holder binding or proof of possession, where applicable</li>
    </ul>
    <p>The bank should request only the information necessary for the specific purpose. This is an important difference compared with traditional document-based processes, where customers often share more information than is actually needed.</p>
    <h2>Credential formats</h2>
    <p>Two formats are particularly relevant in the EUDI environment.</p>
    <h3>SD-JWT and SD-JWT VC</h3>
    <p>Selective Disclosure JWT (SD-JWT) uses the familiar JWT structure while allowing individual claims to be disclosed selectively. When used for verifiable credentials, it is commonly referred to as SD-JWT VC.</p>
    <p>Instead of placing all claims directly in the token, the issuer can store hash values that refer to individual disclosures. The wallet releases only the disclosures selected for a specific presentation.</p>
    <p>For example, a bank may need to verify that a customer is over a certain age but may not need to know the customer’s exact date of birth. With selective disclosure, the wallet can provide only the required information.</p>
    <p>The verifier checks the disclosures against the corresponding hash values and validates the issuer’s signature. Holder binding can also be supported through a confirmation claim, such as cnf, together with a proof-of-possession mechanism.</p>
    <h3>Mobile Document Format</h3>
    <p>The Mobile Document Format (mdoc) is based on a binary data format using CBOR and uses COSE for signing. It was originally standardized in the context of mobile driving licences.</p>
    <p>The data is organized into namespaces, and individual data elements can be disclosed selectively. This allows the wallet to share only the information required for a particular use case.</p>
    <p>The exact technical implementation depends on the relevant EUDI and national profiles, as well as the requirements of the participating organizations.</p>
    <h2>The role of middleware</h2>
    <p>A connector such as the <a className="underline" href="https://de.linkedin.com/company/lissi" target="_blank" rel="noopener noreferrer">Lissi GmbH</a> Connector can act as middleware between a bank’s existing automated processes and the EUDI Wallet ecosystem.</p>
    <p>An API-based integration layer can simplify the interaction with relevant issuance and presentation protocols, as well as with different credential formats. This can help reduce the effort required to connect existing systems such as onboarding, identity management, customer service, and compliance processes with EUDI use cases.</p>
    <p>However, whether a connector is suitable for a specific project depends on several factors, including:</p>
    <ul>
      <li>Existing system architecture</li>
      <li>Required protocols and credential formats</li>
      <li>Deployment and operating model</li>
      <li>Integration and maintenance effort</li>
      <li>Regulatory and security requirements</li>
      <li>Long-term interoperability and vendor dependency</li>
    </ul>
    <p>Statements about customers, reference projects, supported features, or market position should always be based on publicly verifiable information.</p>
    <h2>What banks should consider</h2>
    <p>The most important considerations are not limited to the wallet interface itself. Banks also need to address:</p>
    <ul>
      <li>Data minimization and purpose limitation</li>
      <li>Consent and customer experience</li>
      <li>Trust and issuer verification</li>
      <li>Credential status and revocation</li>
      <li>Holder binding and proof of possession</li>
      <li>Auditability and traceability</li>
      <li>Credential lifecycle management</li>
      <li>Coexistence with existing banking channels</li>
      <li>Applicable legal and regulatory requirements</li>
    </ul>
    <p>Depending on the use case, it may also be necessary to clarify whether an Electronic Attestation of Attributes (EAA) or a Qualified Electronic Attestation of Attributes (QEAA) is being issued. The role and status of the issuing organization should be assessed separately.</p>
    <h2>Conclusion</h2>
    <p>In my view, the main challenge for banks will not be the wallet interface itself. The difficult part will be integrating issuance, verification, consent, trust decisions, status checks, and auditability into existing banking processes.</p>
    <p>A well-designed middleware layer can provide valuable support, but the overall success of an EUDI implementation will depend on the complete architecture, the operating model, and the regulatory framework behind it.</p>
    <p>This article represents my personal technical perspective. It contains simplified examples and does not constitute an official statement on behalf of any employer, client, or provider mentioned.</p>
    <p>#EUDI #DigitalIdentity #Banking #VerifiableCredentials #OpenID #FinTech</p>
  </ArticleLayout>
);

export default EudiBanking;
