import {useRef, type MouseEvent, type PointerEvent} from "react";
import type {Article} from "@/articles";
import ArticleCard from "@/components/ArticleCard";

// A sideways row that leaves half a card peeking. Touch and touchpads scroll it natively;
// a mouse, which has no sideways gesture, can drag it.
const ArticleRow = ({title, articles}: {title: string; articles: Article[]}) => {
  const drag = useRef({x: 0, left: 0, moved: false});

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
      <h2 className="text-2xl font-bold">{title}</h2>
      {/* The padding and matching negative margin keep the cards' shadows from being clipped. */}
      <ul onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerEnd}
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
