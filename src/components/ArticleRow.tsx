import {useEffect, useRef, useState, type MouseEvent, type PointerEvent} from "react";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {useI18n} from "@/i18n";
import {Button} from "@/components/ui/neu/button";
import type {Article} from "@/articles";
import ArticleCard from "@/components/ArticleCard";

// A sideways row that leaves half a card peeking. Touch and touchpads scroll it natively;
// a mouse, which has no sideways gesture, can drag it.
const ArticleRow = ({title, articles}: {title: string; articles: Article[]}) => {
  const drag = useRef({x: 0, left: 0, moved: false});
  const {t, rtl} = useI18n();
  const list = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({start: true, end: false});

  // scrollLeft counts down from 0 in right-to-left, so only the distance matters.
  const measure = () => {
    const row = list.current;
    if (!row) return;
    const at = Math.abs(row.scrollLeft);
    setEdge({start: at < 2, end: at > row.scrollWidth - row.clientWidth - 2});
  };

  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [rtl, articles]);

  const step = (direction: 1 | -1) => {
    const row = list.current;
    const card = row?.firstElementChild;
    if (!row || !card) return;
    row.scrollBy({left: direction * (rtl ? -1 : 1) * (card.getBoundingClientRect().width + 32), behavior: "smooth"});
  };

  const onPointerDown = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag.current = {x: event.clientX, left: event.currentTarget.scrollLeft, moved: false};
  };

  const onPointerMove = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType !== "mouse" || event.buttons !== 1) return;
    const row = event.currentTarget;
    const distance = event.clientX - drag.current.x;
    if (!drag.current.moved && Math.abs(distance) < 5) return;
    drag.current.moved = true;
    row.setPointerCapture(event.pointerId);
    row.dataset.dragging = "";
    row.scrollLeft = drag.current.left - distance;
  };

  const onPointerEnd = (event: PointerEvent<HTMLUListElement>) => {
    delete event.currentTarget.dataset.dragging;
  };

  // Letting go after a drag must not open the card under the pointer.
  const onClickCapture = (event: MouseEvent) => {
    if (!drag.current.moved) return;
    drag.current.moved = false;
    event.preventDefault();
    event.stopPropagation();
  };

  return (
    <section aria-label={title}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        {!(edge.start && edge.end) && (
          <div className="flex gap-3">
            {([[-1, t.row.back, edge.start], [1, t.row.next, edge.end]] as const).map(([direction, label, disabled]) => (
              <Button key={direction} size="icon-lg" className="rounded-full [--neu-depth:0.5]" disabled={disabled}
                      aria-label={`${label}: ${title}`} onClick={() => step(direction)}>
                {(direction === 1) === rtl ? <ChevronLeft/> : <ChevronRight/>}
              </Button>
            ))}
          </div>
        )}
      </div>
      {/* The padding and matching negative margin keep the cards' shadows from being clipped. */}
      <ul ref={list} onScroll={measure} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd} onClickCapture={onClickCapture}
          onDragStart={(event) => event.preventDefault()}
          className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-8 overflow-x-auto overscroll-x-contain px-4 py-6 select-none [scrollbar-width:none] data-dragging:snap-none data-dragging:cursor-grabbing sm:-mx-6 sm:scroll-px-6 sm:px-6">
        {articles.map((article) => (
          <li key={article.to} className="w-[calc((100%-2rem)/1.5)] shrink-0 snap-start sm:w-[calc((100%-4rem)/2.5)]">
            <ArticleCard article={article}/>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ArticleRow;
