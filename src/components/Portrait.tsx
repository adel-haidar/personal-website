import {useEffect, useRef, useState, type CSSProperties, type PointerEvent} from "react";
import {FaGithub, FaInstagram} from "react-icons/fa";
import {CiLinkedin} from "react-icons/ci";
import {FileText, Mail} from "lucide-react";
import {Button} from "@/components/ui/neu/button";

const links = [
  {label: "View CV", href: "/assets/cv.pdf", Icon: FileText, newTab: true},
  {label: "Email me", href: "mailto:info@adel-haidar.com", Icon: Mail, newTab: false},
  {label: "Instagram", href: "https://www.instagram.com/adel.haider.946/", Icon: FaInstagram, newTab: true},
  {label: "LinkedIn", href: "https://www.linkedin.com/in/adel-haidar-7937689a/", Icon: CiLinkedin, newTab: true},
  {label: "GitHub", href: "https://github.com/adel-haidar", Icon: FaGithub, newTab: true},
];

// Hovering, tapping or focusing the portrait fans the links out around it.
// The portrait tilts toward the pointer (mouse, pen or finger) and sinks into its frame when pressed.
const Portrait = () => {
  const [open, setOpen] = useState(false);
  const orbit = useRef<HTMLDivElement>(null);

  // A tap outside closes the ring; touch screens have no "pointer left" moment.
  useEffect(() => {
    if (!open) return;
    const onDown = (event: globalThis.PointerEvent) => {
      if (!orbit.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const tilt = (event: PointerEvent<HTMLButtonElement>) => {
    const el = event.currentTarget;
    const {left, top, width, height} = el.getBoundingClientRect();
    const x = (event.clientX - left) / width;
    const y = (event.clientY - top) / height;
    el.style.setProperty("--tilt-x", `${(0.5 - y) * 28}deg`);
    el.style.setProperty("--tilt-y", `${(x - 0.5) * 28}deg`);
    el.style.setProperty("--glare-x", `${x * 100}%`);
    el.style.setProperty("--glare-y", `${y * 100}%`);
    el.dataset.active = "";
  };

  const reset = (event: PointerEvent<HTMLButtonElement>) => {
    const el = event.currentTarget;
    el.style.removeProperty("--tilt-x");
    el.style.removeProperty("--tilt-y");
    delete el.dataset.active;
  };

  return (
    <div ref={orbit} className="orbit" data-open={open || undefined}
         onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
         onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
         onFocus={(event) => event.target.matches(":focus-visible") && setOpen(true)}
         onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
         onKeyDown={(event) => event.key === "Escape" && setOpen(false)}>
      <button type="button" className="portrait rounded-full" aria-expanded={open} aria-label="Show contact links"
              onClick={(event) => {
                // A mouse already opened the ring by hovering, so only touch and keyboard toggle it.
                const mouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse";
                setOpen(mouse || !open);
              }}
              onPointerMove={tilt} onPointerDown={tilt} onPointerLeave={reset} onPointerCancel={reset}
              onPointerUp={(event) => event.pointerType !== "mouse" && reset(event)}>
        <div className="portrait-frame neu neu-convex rounded-full p-3">
          <div className="neu-pressed rounded-full p-3 [--neu-depth:0.5]">
            <div className="portrait-photo relative overflow-hidden rounded-full">
              <img src="/assets/portrait.jpg" alt="Portrait of Adel Haidar" draggable={false}
                   className="size-52 object-cover sm:size-64"/>
              <div aria-hidden className="portrait-glare absolute inset-0"/>
            </div>
          </div>
        </div>
      </button>
      <ul aria-label="Contact and profiles">
        {links.map(({label, href, Icon, newTab}, index) => {
          const angle = (index / links.length) * 2 * Math.PI - Math.PI / 2;
          return (
            <li key={label} className="orbit-item"
                style={{"--x": Math.cos(angle), "--y": Math.sin(angle), "--i": index} as CSSProperties}>
              <Button asChild size="icon-lg" className="size-12 rounded-full [--neu-depth:0.6]">
                <a href={href} aria-label={label} title={label}
                   {...(newTab && {target: "_blank", rel: "noopener noreferrer"})}>
                  <Icon className="!size-5"/>
                </a>
              </Button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Portrait;
