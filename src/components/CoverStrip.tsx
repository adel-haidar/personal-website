import {useRef, useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import type {Article} from "@/articles";
import {growCover} from "@/motion";

// Covers side by side (stacked on phones); the one you point at, focus or tap opens up.
// `grow` is for targets that show the same picture at the top.
const CoverStrip = ({title, articles, grow = false}: {title: string; articles: Article[]; grow?: boolean}) => {
  const [open, setOpen] = useState(0);
  const wasOpen = useRef(true);
  const navigate = useNavigate();

  return (
    <section aria-label={title}>
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>
      <ul className="cover-strip">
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
                <span className="text-xs opacity-80" lang={article.lang}>{article.tag}</span>
                <span className="font-semibold" dir="auto" lang={article.lang}>{article.title}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default CoverStrip;
