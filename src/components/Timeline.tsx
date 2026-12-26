import {useEffect, useRef} from "react";
import {useI18n} from "@/i18n";
import {engagements, work} from "@/work";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/neu/card";

// Newest first. The line fills as you scroll, and each project lights up when the line reaches it.
const jobs = engagements.filter((item) => item.id !== "agentic");

const Timeline = () => {
  const {locale} = useI18n();
  const copy = work[locale];
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      const {top, height} = element.getBoundingClientRect();
      // The tip of the line follows a point two thirds down the window; at the end of the page it completes.
      const atEnd = scrollY >= document.documentElement.scrollHeight - innerHeight - 2;
      const reached = matchMedia("(prefers-reduced-motion: reduce)").matches || atEnd
        ? height : Math.min(height, Math.max(0, innerHeight * 0.66 - top));
      element.style.setProperty("--drawn", `${reached}px`);
      for (const item of element.querySelectorAll<HTMLElement>(":scope > li")) {
        item.toggleAttribute("data-reached", item.offsetTop + 8 <= reached);
      }
    };
    const schedule = () => { frame ||= requestAnimationFrame(draw); };
    const resize = new ResizeObserver(schedule);
    resize.observe(element);
    addEventListener("scroll", schedule, {passive: true});
    addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <Card>
      <CardHeader><CardTitle className="text-xl">{copy.title}</CardTitle></CardHeader>
      <CardContent>
        <ol ref={list} className="timeline">
          {jobs.map((job) => (
            <li key={job.id}>
              <h3 className="font-semibold"><bdi>{job.name}</bdi></h3>
              <p className="text-sm">{copy.items[job.id].role}</p>
              <p className="text-sm text-(--neu-text-muted)"><bdi>{"dates" in job ? `${job.dates}${job.to === null ? ` ${copy.now}` : ""}` : ""}</bdi></p>
              <ul className="mt-2 flex max-w-3xl list-disc flex-col gap-1 ps-5 text-sm leading-relaxed">
                {copy.items[job.id].points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
};

export default Timeline;
