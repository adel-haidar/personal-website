import {useState} from "react";
import {useI18n} from "@/i18n";
import {engagements, work, type EngagementId} from "@/work";

const START = 2019;

// The CV as a timeline: each row is a project, its bar shows when, and picking it lights up its tools below.
const WorkExplorer = ({picked, onPick}: {picked: EngagementId; onPick: (id: EngagementId) => void}) => {
  const {locale} = useI18n();
  const copy = work[locale];
  const [now] = useState(() => {
    const today = new Date();
    return today.getFullYear() + today.getMonth() / 12;
  });
  const end = Math.floor(now) + 1;
  const percent = (year: number) => ((year - START) / (end - START)) * 100;
  const current = engagements.find((item) => item.id === picked)!;
  const detail = copy.items[picked];
  const name = (item: (typeof engagements)[number]) => item.name || copy.agentic;

  return (
    <section aria-labelledby="work-title">
      <h2 id="work-title" className="display text-3xl sm:text-4xl">{copy.title}</h2>
      <p className="mt-2 text-(--neu-text-muted)">{copy.hint}</p>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1.25fr_1fr]">
        <ul className="self-start">
          {engagements.map((item) => (
            <li key={item.id}>
              <button type="button" className="row" aria-pressed={item.id === picked} aria-controls="work-detail"
                      onClick={() => onPick(item.id)}>
                <span className="row-name"><bdi>{name(item)}</bdi></span>
                <span className="track" aria-hidden="true">
                  {"from" in item
                    ? <span className="bar" style={{insetInlineStart: `${percent(item.from)}%`, width: `${percent(item.to ?? now + 1 / 12) - percent(item.from)}%`}}/>
                    : <span className="dot" style={{insetInlineStart: `${percent(now)}%`}}/>}
                </span>
              </button>
            </li>
          ))}
          <li aria-hidden="true" className="row row-axis">
            <span/>
            <span className="flex justify-between">
              {Array.from({length: end - START}, (_, i) => <span key={i} className="flex-1">{`’${String(START + i).slice(2)}`}</span>)}
            </span>
          </li>
        </ul>
        <div id="work-detail" aria-live="polite" className="detail">
          <h3 className="display text-2xl"><bdi>{name(current)}</bdi></h3>
          <p className="mt-1 font-medium">{detail.role}</p>
          <p className="text-sm text-(--neu-text-muted)"><bdi>{"dates" in current ? `${current.dates}${current.to === null ? ` ${copy.now}` : ""}` : copy.now}</bdi></p>
          <ul className="mt-4 flex list-disc flex-col gap-2 ps-5 leading-relaxed">
            {detail.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WorkExplorer;
