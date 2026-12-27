import {useEffect, useState, type ReactNode} from "react";

// The interactive building blocks the talks share. Colours come from the talk's theme in talks.css.

export const Choice = ({pressed, onClick, children, className = "", disabled}:
  {pressed?: boolean; onClick: () => void; children: ReactNode; className?: string; disabled?: boolean}) => (
  <button type="button" aria-pressed={pressed} onClick={onClick} disabled={disabled}
          className={`choice px-4 py-3 text-sm font-medium ${className}`}>
    {children}
  </button>
);

/** A row of buttons; the chosen one opens its detail underneath. */
export const Explorer = ({items, columns = "grid-cols-2 md:grid-cols-4"}:
  {items: {label: ReactNode; detail: ReactNode; image?: string}[]; columns?: string}) => {
  const [active, setActive] = useState(0);
  const {image, detail} = items[active];
  return (
    <div className="flex flex-col gap-5">
      <div className={`grid gap-3 ${columns}`}>
        {items.map((item, i) => <Choice key={i} pressed={i === active} onClick={() => setActive(i)}>{item.label}</Choice>)}
      </div>
      <div key={active} className="deck-reveal panel flex min-h-32 flex-col items-center gap-5 px-5 py-4 sm:flex-row">
        {image && <img src={`/assets/talks/${image}`} alt="" className="max-h-48 w-auto rounded-lg object-contain sm:max-w-[45%]"/>}
        <div className="w-full text-lg">{detail}</div>
      </div>
    </div>
  );
};

/** Counts up to the value when it appears. */
export const Count = ({to, decimals = 0, suffix = ""}: {to: number; decimals?: number; suffix?: string}) => {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(to);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const step = (now: number) => {
      const done = Math.min((now - start) / 1400, 1);
      setValue(to * (1 - (1 - done) ** 3));
      if (done < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [to]);
  return <>{value.toLocaleString("de-DE", {minimumFractionDigits: decimals, maximumFractionDigits: decimals})}{suffix}</>;
};

export const Stat = ({value, label}: {value: ReactNode; label: string}) => (
  <div className="panel min-w-0 px-3 py-5 text-center break-words hyphens-auto">
    <div className="big text-3xl font-bold text-(--d-accent) tabular-nums sm:text-5xl">{value}</div>
    <div className="soft mt-1 text-sm">{label}</div>
  </div>
);

export const Points = ({items}: {items: ReactNode[]}) => (
  <ul className="flex list-disc flex-col gap-2 ps-5 text-base">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
);

export const Note = ({children}: {children: ReactNode}) => (
  <p className="panel border-s-4 !border-s-(--d-accent) px-5 py-4 font-medium">{children}</p>
);

export const Portrait = ({src, name, className = "w-40 sm:w-56"}: {src: string; name: string; className?: string}) => (
  <figure className={`shrink-0 ${className}`}>
    <img src={`/assets/talks/${src}`} alt={name} className="w-full rounded-2xl object-cover ring-2 ring-(--d-accent) grayscale"/>
    <figcaption className="soft mt-2 text-center text-xs">{name}</figcaption>
  </figure>
);

/** A short quiz; each question locks once answered. */
export const Quiz = ({questions, score}: {questions: {q: string; options: string[]; right: number}[]; score: string}) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const correct = questions.filter((question, i) => answers[i] === question.right).length;
  return (
    <div className="flex flex-col gap-4">
      {questions.map((question, i) => (
        <fieldset key={question.q} className="panel px-4 py-3">
          <legend className="sr-only">{question.q}</legend>
          <p className="mb-2 font-semibold" aria-hidden="true">{question.q}</p>
          <div className="flex flex-wrap gap-2">
            {question.options.map((option, j) => {
              const given = answers[i] !== undefined;
              const mark = !given ? "" : j === question.right ? "✓ " : answers[i] === j ? "✗ " : "";
              return (
                <Choice key={option} pressed={given && j === question.right} disabled={given && j !== question.right && answers[i] !== j}
                        onClick={() => !given && setAnswers({...answers, [i]: j})}>{mark}{option}</Choice>
              );
            })}
          </div>
        </fieldset>
      ))}
      {/* Always present, so the score is announced when it appears. */}
      <div role="status">
        {Object.keys(answers).length === questions.length && (
          <p className="deck-reveal big text-center text-3xl font-bold text-(--d-accent)">
            {score.replace("{n}", String(correct)).replace("{total}", String(questions.length))}
          </p>
        )}
      </div>
    </div>
  );
};
