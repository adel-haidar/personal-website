import {useEffect, useRef, useState} from "react";

const DIGITS = "0123456789".split("");

// Each digit is a strip of 0-9 that rolls to its value the first time it scrolls into view.
const Odometer = ({value, suffix = ""}: {value: number; suffix?: string}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [rolled, setRolled] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setRolled(true);
      observer.disconnect();
    }, {threshold: 0.6});
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} dir="ltr" className="inline-flex leading-none tabular-nums">
      <span className="sr-only">{value}{suffix}</span>
      {String(value).split("").map((digit, index) => (
        <span key={index} aria-hidden="true" className="h-[1em] overflow-hidden">
          <span className="odometer-strip flex flex-col" style={{translate: `0 ${rolled ? -Number(digit) * 10 : 0}%`, transitionDelay: `${index * 120}ms`}}>
            {DIGITS.map((d) => <span key={d} className="h-[1em]">{d}</span>)}
          </span>
        </span>
      ))}
      {suffix && <span aria-hidden="true">{suffix}</span>}
    </span>
  );
};

export default Odometer;
