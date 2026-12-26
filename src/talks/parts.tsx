import {useState, type ReactNode} from "react";

// The interactive building blocks the talks share.

export const Choice = ({pressed, onClick, children, className = ""}:
  {pressed: boolean; onClick: () => void; children: ReactNode; className?: string}) => (
  <button type="button" aria-pressed={pressed} onClick={onClick}
          className={`choice neu neu-active-sink px-4 py-3 text-sm font-medium [--neu-depth:0.4] ${className}`}>
    {children}
  </button>
);

/** A row of buttons; the chosen one opens its detail underneath. */
export const Explorer = ({items, columns = "grid-cols-2 md:grid-cols-4"}:
  {items: {label: ReactNode; detail: ReactNode}[]; columns?: string}) => {
  const [active, setActive] = useState(0);
  return (
    <div className="flex flex-col gap-6">
      <div className={`grid gap-4 ${columns}`}>
        {items.map((item, i) => <Choice key={i} pressed={i === active} onClick={() => setActive(i)}>{item.label}</Choice>)}
      </div>
      <div key={active} className="deck-reveal neu-pressed min-h-32 px-5 py-4 [--neu-depth:0.3]">{items[active].detail}</div>
    </div>
  );
};

export const Stat = ({value, label}: {value: string; label: string}) => (
  <div className="neu-pressed min-w-0 px-3 py-4 text-center break-words hyphens-auto [--neu-depth:0.3]">
    <div className="font-serif text-3xl font-bold text-(--neu-knob-ink)">{value}</div>
    <div className="mt-1 text-sm text-(--neu-text-muted)">{label}</div>
  </div>
);

export const Points = ({items}: {items: ReactNode[]}) => (
  <ul className="flex list-disc flex-col gap-2 ps-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>
);

export const Note = ({children}: {children: ReactNode}) => (
  <p className="neu-pressed px-5 py-4 font-medium [--neu-depth:0.3]">{children}</p>
);

export const Portrait = ({src, name, className = "w-40 sm:w-56"}: {src: string; name: string; className?: string}) => (
  <figure className={`shrink-0 ${className}`}>
    <img src={`/assets/talks/${src}`} alt={name} className="neu w-full rounded-(--neu-radius) object-cover grayscale [--neu-depth:0.6]"/>
    <figcaption className="mt-2 text-center text-xs text-(--neu-text-muted)">{name}</figcaption>
  </figure>
);
