import {useCallback, useEffect, useRef, useState} from "react";
import {ChevronLeft, ChevronRight} from "lucide-react";
import type {Article} from "@/articles";
import ArticleCard from "@/components/ArticleCard";
import {Button} from "@/components/ui/neu/button";

// A sideways row that always leaves half a card peeking; the arrows move it half a card at a time.
const ArticleRow = ({title, articles}: {title: string; articles: Article[]}) => {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({start: true, end: false});

  const update = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setEnds({start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1});
  }, []);

  useEffect(() => {
    update();
    addEventListener("resize", update);
    return () => removeEventListener("resize", update);
  }, [update]);

  const step = (direction: 1 | -1) => {
    const card = row.current?.firstElementChild;
    if (card) row.current?.scrollBy({left: direction * card.clientWidth / 2, behavior: "smooth"});
  };

  return (
    <section aria-label={title}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex gap-4">
          <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" aria-label="Scroll left"
                  disabled={ends.start} onClick={() => step(-1)}>
            <ChevronLeft/>
          </Button>
          <Button size="icon-lg" className="rounded-full [--neu-depth:0.5]" aria-label="Scroll right"
                  disabled={ends.end} onClick={() => step(1)}>
            <ChevronRight/>
          </Button>
        </div>
      </div>
      {/* The padding and matching negative margin keep the cards' shadows from being clipped. */}
      <ul ref={row} onScroll={update}
          className="-mx-4 flex gap-8 overflow-x-auto overscroll-x-contain px-4 py-6 [scrollbar-width:none] sm:-mx-6 sm:px-6">
        {articles.map((article) => (
          <li key={article.to} className="w-[calc((100%-2rem)/1.5)] shrink-0 sm:w-[calc((100%-4rem)/2.5)]">
            <ArticleCard article={article}/>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ArticleRow;
