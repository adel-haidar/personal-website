// `descriptionKey` marks a teaser that follows the site language; the French ones stay French.
export type Article = {to: string; image: string; title: string; description: string; tag: string;
  descriptionKey?: "eudiDescription" | "localizationDescription"};

export const techArticles: Article[] = [{
  to: "/eudi-banking",
  image: "/assets/eudi-wallet.jpg",
  title: "EUDI in Banking: From Wallets to Real-World Integration",
  descriptionKey: "eudiDescription",
  description: "What the EU Digital Identity Wallet means for banks: issuance, verification, credential formats and middleware.",
  tag: "Tech",
}, {
  to: "/localization-module-federation",
  image: "/assets/localization_Module_Federation.jpg",
  title: "Localization & Module Federation",
  descriptionKey: "localizationDescription",
  description: "Explore advanced strategies for international global web applications with modern module federation.",
  tag: "Tech",
}];

export const languageArticles: Article[] = [{
  to: "/le-verbe-prendre",
  image: "/assets/le-verbe-prendre.jpg",
  title: "Le Verb Prendre",
  description: "Une Calamité Conjugeé",
  tag: "Français",
}, {
  to: "/allez-sie",
  image: "/assets/allez-sie.jpg",
  title: "Allez Sie!",
  description: "Le gag linguistique.",
  tag: "Français",
}];
