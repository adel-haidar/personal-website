import {useEffect, useRef, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import type {Article} from "@/articles";
import {growCover} from "@/motion";
import {useI18n} from "@/i18n";
import {Badge} from "@/components/ui/neu/badge";

// Covers side by side (stacked on phones); the one you point at, focus or tap opens up.
// Stacked on a touch screen, scrolling opens them one after the other.
// `grow` is for targets that show the same picture at the top.
const CoverStrip = ({title, articles, grow = false}: {title: string; articles: Article[]; grow?: boolean}) => {
  const [open, setOpen] = useState(0);
  const wasOpen = useRef(true);
  const navigate = useNavigate();
  const {t} = useI18n();
  const strip = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const touchStack = matchMedia("(hover: none) and (max-width: 39.99rem)");
    let last = -1;
    const follow = () => {
      if (!touchStack.matches) return;
      const {top, height} = strip.current!.getBoundingClientRect();
      // From the first cover, when the strip is well into view, to the last, when its end is in view.
      // The strip's height is fixed, so opening a cover cannot move this measure.
      const start = innerHeight * 0.7;
      const end = Math.min(innerHeight - height - 32, start - 200);
      const next = Math.max(0, Math.min(articles.length - 1, Math.floor((start - top) / (start - end) * articles.length)));
      // Only on a change, so a tapped cover stays open until the page really moves on.
      if (next !== last) setOpen(last = next);
    };
    addEventListener("scroll", follow, {passive: true});
    return () => removeEventListener("scroll", follow);
  }, [articles.length]);

  return (
    <section aria-label={title}>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <ul ref={strip} className="cover-strip">
        {articles.map((article, index) => (
          <li key={article.to} data-open={open === index || undefined}>
            <Link to={article.to} className="neu neu-convex [--neu-depth:0.6]"
                  onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(index)}
                  onPointerDown={() => { wasOpen.current = open === index; }}
                  onFocus={() => setOpen(index)}
                  onClick={(event) => {
                    // On touch the first tap opens the cover and the second follows the link.
                    const pointer = (event.nativeEvent as PointerEvent).pointerType;
                    if (pointer && pointer !== "mouse" && !wasOpen.current) {
                      event.preventDefault();
                      wasOpen.current = true;
                      return;
                    }
                    if (grow) growCover(event, () => navigate(article.to));
                  }}>
              {/* Drawn covers carry their title, so they stay put. */}
              <span className="frame"><img data-drift={article.image.endsWith(".svg") ? undefined : ""} src={article.image} alt="" draggable={false}/></span>
              <span className="caption">
                <span>
                  <Badge variant="secondary" lang={article.lang}>{article.tag}</Badge>
                  <span data-title className="mt-1 block w-fit text-lg font-semibold leading-snug" dir="auto" lang={article.lang}>{article.title}</span>
                  <span className="mt-1 block text-sm text-(--neu-text-muted)" dir="auto" lang={article.descriptionKey ? undefined : article.lang}>
                    {article.descriptionKey ? t[article.descriptionKey] : article.description}
                  </span>
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CoverStrip;
