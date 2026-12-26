import {useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode} from "react";
import {Link, useSearchParams} from "react-router-dom";
import {ArrowLeft, ChevronLeft, ChevronRight, LayoutGrid, Maximize, Minimize} from "lucide-react";
import {useI18n} from "@/i18n";
import {Button} from "@/components/ui/neu/button";

export type Slide = {title: string; kicker?: string; backup?: boolean; body: ReactNode};
export type Talk = {title: string; lang: "de" | "en"; slides: Slide[]};

const Deck = ({talk}: {talk: Talk}) => {
  const {t} = useI18n();
  const {slides} = talk;
  const [params, setParams] = useSearchParams();
  const index = Math.min(Math.max(Math.trunc(Number(params.get("slide"))) || 1, 1), slides.length) - 1;
  const [overview, setOverview] = useState(false);
  const [full, setFull] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const swipe = useRef<{x: number; y: number} | null>(null);
  const slide = slides[index];

  const go = useCallback((next: number) => {
    const clamped = Math.min(Math.max(next, 0), slides.length - 1);
    setOverview(false);
    setParams({slide: String(clamped + 1)}, {replace: true});
  }, [slides.length, setParams]);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      // Buttons and links keep Space and Enter for themselves.
      const onControl = (event.target as HTMLElement).closest("button, a, input");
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
    swipe.current = event.pointerType === "touch" ? {x: event.clientX, y: event.clientY} : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!swipe.current) return;
    const dx = event.clientX - swipe.current.x;
    if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(event.clientY - swipe.current.y)) go(index + (dx < 0 ? 1 : -1));
    swipe.current = null;
  };
  const stopEscape = (event: KeyboardEvent) => {
    if (event.key === "Escape") setOverview(false);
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
        <section className="neu deck-stage flex min-h-[32rem] flex-col p-5 sm:p-10" aria-roledescription="slide"
                 aria-label={position} lang={talk.lang} onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
          {overview ? (
            <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {slides.map((item, i) => (
                <li key={item.title}>
                  <button type="button" onClick={() => go(i)} aria-current={i === index}
                          className="neu neu-active-sink flex h-full w-full gap-3 px-4 py-3 text-left text-sm [--neu-depth:0.4] aria-[current=true]:font-bold">
                    <span className="text-(--neu-text-muted)">{i + 1}</span>
                    <span>{item.title}</span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div key={index} className="deck-slide flex flex-1 flex-col gap-6">
              <header>
                {(slide.kicker || slide.backup) && (
                  <p className="text-xs font-semibold tracking-widest text-(--neu-text-muted) uppercase">
                    {slide.backup ? "Backup" : slide.kicker}
                  </p>
                )}
                <h2 className="mt-1 font-serif text-2xl leading-tight font-bold sm:text-4xl">{slide.title}</h2>
              </header>
              <div className="flex flex-1 flex-col justify-center gap-6 leading-relaxed">{slide.body}</div>
            </div>
          )}
        </section>

        <div className="neu-pressed h-2 w-full overflow-hidden rounded-full [--neu-depth:0.2]" aria-hidden="true">
          <div className="h-full rounded-full bg-(--neu-text-muted) transition-[width] duration-300"
               style={{width: `${((index + 1) / slides.length) * 100}%`}}/>
        </div>

        <div className="flex items-center justify-between gap-3">
          <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" onClick={() => setOverview(!overview)}
                  aria-label={t.deck.overview} aria-pressed={overview}><LayoutGrid/></Button>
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
