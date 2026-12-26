import './App.css'
import {lazy, Suspense, useEffect} from "react";
import {Link, Route, Routes, useLocation} from "react-router-dom"
import {languageArticles, talks, talkSlugs, techArticles} from "@/articles";
import {I18nProvider, useI18n} from "@/i18n";
import SiteHeader from "@/components/SiteHeader";
import Home from "@/pages/Home";
import Articles from "@/pages/Articles";
import LocalizationModuleFederation
  from "@/LocalizationModuleFederation/LocalizationModuleFederation";
import TheVerbPrendre from "@/TheVerbPrendre/TheVerbPrendre";
import AllezSie from "@/AllezSie/AllezSie";
import EudiBanking from "@/EudiBanking/EudiBanking";
import SideProjects from "@/pages/SideProjects";
import Privacy from "@/pages/Privacy";
import {privacy} from "@/privacy";
import LetItGo from "@/pages/LetItGo";
import PrivateInternet from "@/pages/PrivateInternet";

// The talks are only downloaded when one is opened.
const Presentation = lazy(() => import("@/pages/Presentation"));

const Shell = () => {
  const {t, locale} = useI18n();
  const {pathname} = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={`neu-ground flex min-h-screen flex-col ${pathname === "/" ? "home" : ""}`}>
      <div className="masthead neu-ground"><SiteHeader/></div>
      <main key={pathname} className={`page flex-1 ${pathname === "/" ? "min-w-0 pb-10" : "px-4 py-10 sm:px-6"}`}>
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/tech-articles" element={<Articles title={t.techArticles} articles={techArticles}/>}/>
          <Route path="/language-learning"
                 element={<Articles title={t.languageArticles} articles={languageArticles}/>}/>
          <Route path="/presentations" element={<Articles title={t.presentations} articles={talks}/>}/>
          {talkSlugs.map((slug) => (
            <Route key={slug} path={`/presentations/${slug}`} element={<Suspense><Presentation slug={slug}/></Suspense>}/>
          ))}
          <Route path="/localization-module-federation" element={<LocalizationModuleFederation/>}/>
          <Route path="/le-verbe-prendre" element={<TheVerbPrendre/>}/>
          <Route path="/allez-sie" element={<AllezSie/>}/>
          <Route path="/side-projects" element={<SideProjects/>}/>
          <Route path="/side-projects/let-it-go" element={<LetItGo/>}/>
          <Route path="/side-projects/private-internet" element={<PrivateInternet/>}/>
          <Route path="/datenschutz" element={<Privacy/>}/>
          <Route path="/eudi-banking" element={<EudiBanking/>}/>
        </Routes>
      </main>
      <footer className="pb-8 text-center text-sm text-(--neu-text-muted)">
        © {new Date().getFullYear()} {t.name} · <Link to="/datenschutz" className="underline">{privacy[locale].link}</Link>
      </footer>
    </div>
  );
};

const App = () => <I18nProvider><Shell/></I18nProvider>;

export default App;
