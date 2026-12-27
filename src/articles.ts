// `descriptionKey` marks a teaser that follows the site language; the French ones stay French.
export type Article = {to: string; image: string; lang: "en" | "de" | "fr"; title: string; description: string; tag: string;
  descriptionKey?: "eudiDescription" | "localizationDescription" | "glassTalk" | "eudiTalk" | "coopTalk"};

export const techArticles: Article[] = [{
  to: "/eudi-banking",
  lang: "en",
  image: "/assets/eudi-wallet.jpg",
  title: "EUDI in Banking: From Wallets to Real-World Integration",
  descriptionKey: "eudiDescription",
  description: "What the EU Digital Identity Wallet means for banks: issuance, verification, credential formats and middleware.",
  tag: "Tech",
}, {
  to: "/localization-module-federation",
  lang: "en",
  image: "/assets/localization_Module_Federation.jpg",
  title: "Localization & Module Federation",
  descriptionKey: "localizationDescription",
  description: "Explore advanced strategies for international global web applications with modern module federation.",
  tag: "Tech",
}];

export const languageArticles: Article[] = [{
  to: "/le-verbe-prendre",
  lang: "fr",
  image: "/assets/le-verbe-prendre.png",
  title: "Le verbe prendre",
  description: "Une calamité conjuguée",
  tag: "Français",
}, {
  to: "/allez-sie",
  lang: "fr",
  image: "/assets/allez-sie.jpg",
  title: "Allez Sie!",
  description: "Le gag linguistique.",
  tag: "Français",
}];

export const talkSlugs = ["glass-steagall", "eudi-wallet", "genossenschaftsbanken"] as const;

export const talks: Article[] = [{
  to: "/presentations/glass-steagall",
  lang: "de",
  image: "/assets/talks/cover-glass-steagall.svg",
  title: "Glass-Steagall: 1929 bis 2008",
  descriptionKey: "glassTalk",
  description: "",
  tag: "Deutsch",
}, {
  to: "/presentations/eudi-wallet",
  lang: "en",
  image: "/assets/talks/cover-eudi.svg",
  title: "EUDI Wallet & European Banking",
  descriptionKey: "eudiTalk",
  description: "",
  tag: "English",
}, {
  to: "/presentations/genossenschaftsbanken",
  lang: "de",
  image: "/assets/talks/cover-genossenschaft.svg",
  title: "Genossenschaftsbanken",
  descriptionKey: "coopTalk",
  description: "",
  tag: "Deutsch",
}];
