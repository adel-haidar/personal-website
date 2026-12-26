import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode} from "react";
import {Link, useSearchParams} from "react-router-dom";
import {ArrowLeft, ChevronLeft, ChevronRight, LayoutGrid, Maximize, Minimize} from "lucide-react";
import {useI18n} from "@/i18n";
import {Button} from "@/components/ui/neu/button";
import "@/talks/talks.css";

export type Slide = {title: string; kicker?: string; backup?: boolean; image?: string; body: ReactNode};
// Each talk has its own colours and type (see talks.css), apart from the site's design.
export type Talk = {title: string; lang: "de" | "en"; theme: "gold" | "violet" | "ocean"; slides: Slide[]};

const Deck = ({talk}: {talk: Talk}) => {
  const {t} = useI18n();
  const {slides} = talk;
  const [params, setParams] = useSearchParams();
  const index = Math.min(Math.max(Math.trunc(Number(params.get("slide"))) || 1, 1), slides.length) - 1;
  const [overview, setOverview] = useState(false);
  const [full, setFull] = useState(false);
  const [forward, setForward] = useState(true);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x: number; y: number} | null>(null);
  const slideRegion = useRef<HTMLElement>(null);
  const overviewButton = useRef<HTMLButtonElement>(null);
  const slide = slides[index];

  const go = useCallback((next: number) => {
    const clamped = Math.min(Math.max(next, 0), slides.length - 1);
    setOverview(false);
    setForward(clamped >= index);
    setParams({slide: String(clamped + 1)}, {replace: true});
  }, [index, slides.length, setParams]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Buttons and links keep Space and Enter for themselves.
      if ((event.target as HTMLElement).closest("input")) return;
      const onControl = (event.target as HTMLElement).closest("button, a");
      if (event.key === "ArrowRight" || event.key === "PageDown" || (event.key === " " && !onControl)) go(index + 1);
      else if (event.key === "ArrowLeft" || event.key === "PageUp") go(index - 1);
      else if (event.key === "Home") go(0);
      else if (event.key === "End") go(slides.length - 1);
      else return;
      event.preventDefault();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [go, index, slides.length]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === stage.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else stage.current?.requestFullscreen().catch(() => {});
  };

  const onPointerDown = (event: PointerEvent) => {
    swipe.current = event.pointerType === "touch" && !(event.target as HTMLElement).closest("input") ? {x: event.clientX, y: event.clientY} : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!swipe.current) return;
    const dx = event.clientX - swipe.current.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(event.clientY - swipe.current.y)) go(index + (dx < 0 ? 1 : -1));
    swipe.current = null;
  };
  const stopEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !overview) return;
    overviewButton.current?.focus();
    setOverview(false);
  };

  const position = t.deck.position.replace("{n}", String(index + 1)).replace("{total}", String(slides.length));

  return (
    <div className="mx-auto w-full max-w-5xl">
      <Button asChild size="sm" className="mb-6 rounded-full [--neu-depth:0.5]">
        <Link to="/presentations"><ArrowLeft className="rtl:rotate-180"/> {t.deck.all}</Link>
      </Button>
      <h1 className="sr-only">{talk.title}</h1>
      {/* The talk keeps its own language and direction, whatever the site is set to. */}
      <div ref={stage} className="deck neu-ground flex flex-col gap-5" dir="ltr" onKeyDown={stopEscape}>
        <section ref={slideRegion} tabIndex={-1} className={`deck-stage talk-${talk.theme} flex min-h-[36rem] flex-col`} aria-roledescription="slide"
                 aria-label={position} lang={talk.lang} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          {overview ? (
            <ol className="grid gap-4 p-5 sm:grid-cols-2 sm:p-10 lg:grid-cols-3">
              {slides.map((item, i) => (
                <li key={item.title}>
                  <button type="button" onClick={() => { slideRegion.current?.focus(); go(i); }} aria-current={i === index}
                          className="choice flex h-full w-full flex-col overflow-hidden text-left text-sm aria-[current=true]:font-bold">
                    {item.image && <img src={`/assets/talks/${item.image}`} alt="" className="h-20 w-full object-cover"/>}
                    <span className="flex gap-3 px-4 py-3"><span className="opacity-60">{i + 1}</span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div key={index} className={`deck-slide flex flex-1 flex-col ${forward ? "" : "deck-back"}`}>
              <header className={slide.image ? "deck-hero" : "px-5 pt-6 sm:px-10 sm:pt-10"}>
                {slide.image && <img src={`/assets/talks/${slide.image}`} alt=""/>}
                {/* The generated pictures say so, so nobody takes them for historical ones. */}
                {slide.image?.startsWith("ai-") && (
                  <span className="absolute top-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-[0.65rem] text-white">
                    {talk.lang === "de" ? "KI-Illustration" : "AI illustration"}
                  </span>
                )}
                <div className={slide.image ? "deck-hero-text px-5 pb-4 sm:px-10" : ""}>
                  {(slide.kicker || slide.backup) && (
                    <p className="text-xs font-bold tracking-widest text-(--d-accent) uppercase">
                      {slide.backup ? "Backup" : slide.kicker}
                    </p>
                  )}
                  <h2 className="deck-title mt-1 text-3xl leading-tight font-bold sm:text-5xl">{slide.title}</h2>
                </div>
              </header>
              <div className="deck-body flex flex-1 flex-col justify-center gap-6 p-5 leading-relaxed sm:px-10 sm:pb-10">{slide.body}</div>
            </div>
          )}
        </section>

        <div className="neu-pressed h-2 w-full overflow-hidden rounded-full [--neu-depth:0.2]" aria-hidden="true">
          <div className="h-full rounded-full bg-(--neu-text-muted) transition-[width] duration-300"
               style={{width: `${((index + 1) / slides.length) * 100}%`}}/>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button asChild size="icon-lg" className="rounded-full [--neu-depth:0.5]">
            <button type="button" ref={overviewButton} onClick={() => setOverview(!overview)}
                  aria-label={t.deck.overview} aria-pressed={overview}><LayoutGrid/></button>
          </Button>
          <div className="flex items-center gap-4">
            <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" onClick={() => go(index - 1)}
                    disabled={index === 0} aria-label={t.deck.previous}><ChevronLeft/></Button>
            <span className="min-w-16 text-center text-sm tabular-nums text-(--neu-text-muted)" aria-live="polite">
              {index + 1} / {slides.length}
            </span>
            <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" onClick={() => go(index + 1)}
                    disabled={index === slides.length - 1} aria-label={t.deck.next}><ChevronRight/></Button>
          </div>
          {/* iPhones cannot put an element into full screen, so the button only shows where it works. */}
          <Button size="icon-lg" className={`rounded-full [--neu-depth:0.5] ${document.fullscreenEnabled ? "" : "invisible"}`}
                  onClick={toggleFull} aria-label={t.deck.fullscreen} aria-pressed={full}>
            {full ? <Minimize/> : <Maximize/>}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Deck;
