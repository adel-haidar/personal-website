import './App.css'
import './glass.css'
import './pageTransition.css'
import {lazy, Suspense, useEffect, useState} from "react";
import {Link, Route, Routes, useLocation} from "react-router-dom"
import {languageArticles, talks, talkSlugs, techArticles} from "@/articles";
import {I18nProvider, useI18n} from "@/i18n";
import SiteHeader from "@/components/SiteHeader";
import PageTransition from "@/components/PageTransition";
import Home from "@/pages/Home";
import Articles from "@/pages/Articles";
import TheVerbPrendre from "@/TheVerbPrendre/TheVerbPrendre";
import AllezSie from "@/AllezSie/AllezSie";
import EudiBanking from "@/EudiBanking/EudiBanking";
import SideProjects from "@/pages/SideProjects";
import NotFound from "@/pages/NotFound";
import Privacy from "@/pages/Privacy";
import {privacy} from "@/privacy";
import LetItGo from "@/pages/LetItGo";
import PrivateInternet from "@/pages/PrivateInternet";

import SpaceSignals from "@/pages/SpaceSignals";

import LoadBoundary from "@/components/LoadBoundary";

// The talks, and the article with its code highlighter, are only downloaded when opened.
const Presentation = lazy(() => import("@/pages/Presentation"));
const LocalizationModuleFederation = lazy(() => import("@/LocalizationModuleFederation/LocalizationModuleFederation"));

const Shell = () => {
  const {t, locale} = useI18n();
  const {pathname} = useLocation();
  const [copied, setCopied] = useState(false);
  const copyEmail = () => navigator.clipboard?.writeText("info@adel-haidar.com").then(() => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }, () => {});
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Each page names itself in the tab title, so tabs, history and screen readers can tell them apart.
  useEffect(() => {
    const titles: Record<string, string> = {
      "/tech-articles": t.techArticles,
      "/language-learning": t.languageArticles,
      "/presentations": t.presentations,
      "/side-projects": t.side.title,
      "/side-projects/let-it-go": "Let-it-Go",
      "/side-projects/private-internet": "Private Internet",
      "/side-projects/space-signals": "Space Signals",
      "/datenschutz": privacy[locale].link,
    };
    // The router also accepts capitals and a trailing slash, so the lookup must too.
    const path = pathname.toLowerCase().replace(/\/+$/, "");
    const page = titles[path] ?? [...techArticles, ...languageArticles, ...talks].find(({to}) => to === path)?.title
      ?? (path && t.notFound.title);
    document.title = page ? `${page} · ${t.name}` : t.name;
  }, [pathname, t, locale]);

  return (
    <div className="neu-ground flex min-h-screen flex-col">
      <PageTransition/>
      <SiteHeader/>
      <main key={pathname} className="page flex-1 px-4 py-10 sm:px-6">
        <LoadBoundary text={t.loadFailed} reload={t.reload}><Suspense>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/tech-articles" element={<Articles title={t.techArticles} articles={techArticles}/>}/>
          <Route path="/language-learning"
                 element={<Articles title={t.languageArticles} articles={languageArticles}/>}/>
          <Route path="/presentations" element={<Articles title={t.presentations} articles={talks}/>}/>
          {talkSlugs.map((slug) => (
            <Route key={slug} path={`/presentations/${slug}`} element={<Presentation slug={slug}/>}/>
          ))}
          <Route path="/localization-module-federation" element={<LocalizationModuleFederation/>}/>
          <Route path="/le-verbe-prendre" element={<TheVerbPrendre/>}/>
          <Route path="/allez-sie" element={<AllezSie/>}/>
          <Route path="/side-projects" element={<SideProjects/>}/>
          <Route path="/side-projects/let-it-go" element={<LetItGo/>}/>
          <Route path="/side-projects/private-internet" element={<PrivateInternet/>}/>
          <Route path="/side-projects/space-signals" element={<SpaceSignals/>}/>
          <Route path="/datenschutz" element={<Privacy/>}/>
          <Route path="/eudi-banking" element={<EudiBanking/>}/>
          <Route path="*" element={<NotFound/>}/>
        </Routes>
        </Suspense></LoadBoundary>
      </main>
      <footer className="pb-8 text-center text-sm text-(--neu-text-muted)">
        <button type="button" onClick={copyEmail} className="neu neu-convex mb-4 rounded-full px-4 py-2 [--neu-depth:0.4]">
          <span aria-live="polite">{copied ? `✓ ${t.copied}` : t.copyEmail}</span>
        </button>
        <br/>
        © {new Date().getFullYear()} {t.name} · <Link to="/datenschutz" className="underline">{privacy[locale].link}</Link>
      </footer>
    </div>
  );
};

const App = () => <I18nProvider><Shell/></I18nProvider>;

export default App;
