import {useEffect, useRef, useState, type CSSProperties} from "react";
import {FaGithub, FaInstagram} from "react-icons/fa";
import {CiLinkedin} from "react-icons/ci";
import {FileText, Mail, Plus} from "lucide-react";
import {useI18n} from "@/i18n";
import {Button} from "@/components/ui/neu/button";
import {Tooltip, TooltipContent, TooltipTrigger} from "@/components/ui/neu/tooltip";

export const links = [
  {label: "viewCv", href: "/assets/cv.pdf", Icon: FileText, newTab: true},
  {label: "emailMe", href: "mailto:info@adel-haidar.com", Icon: Mail, newTab: false},
  {label: "LinkedIn", href: "https://www.linkedin.com/in/adel-haidar-7937689a/", Icon: CiLinkedin, newTab: true},
  {label: "GitHub", href: "https://github.com/adel-haidar", Icon: FaGithub, newTab: true},
  {label: "Instagram", href: "https://www.instagram.com/adel.haider.946/", Icon: FaInstagram, newTab: true},
];

// At rest a pulsing ring and a tag invite a hover; hovering, tapping or focusing fans the links out on the right.
const Portrait = () => {
  const {t, rtl} = useI18n();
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

  return (
    <div ref={orbit} className="orbit" data-open={open || undefined}
         onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
         onFocus={(event) => !event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible") && setOpen(true)}
         onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
         onKeyDown={(event) => {
           if (event.key !== "Escape") return;
           // The links are hidden once closed, so focus goes back to the photo first.
           orbit.current?.querySelector<HTMLButtonElement>("button.portrait")?.focus();
           setOpen(false);
         }}>
      <button type="button" className="portrait rounded-full" aria-expanded={open} aria-label={t.getInTouch}
              onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
              onClick={(event) => {
                // A mouse already opened the ring by hovering, so only touch and keyboard toggle it.
                const mouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse";
                setOpen(mouse || !open);
              }}>
        <div className="portrait-frame neu neu-convex rounded-full p-3">
          <div className="neu-pressed rounded-full p-3 [--neu-depth:0.5]">
            <div className="portrait-photo relative overflow-hidden rounded-full">
              <img src="/assets/portrait.jpg" alt={t.portraitAlt} draggable={false}
                   className="size-44 object-cover sm:size-64"/>
            </div>
          </div>
        </div>
        {/* The invitation: visible at rest, gone once the links are out. */}
        <span aria-hidden="true" className="portrait-tag accent neu neu-convex [--neu-depth:0.6]">
          <Plus className="size-3.5"/>{t.getInTouch}
        </span>
      </button>
      <ul aria-label={t.linksList}>
        {links.map(({label: key, href, Icon, newTab}, index) => {
          const label = key === "viewCv" || key === "emailMe" ? t[key] : key;
          // Evenly spaced over 140 degrees of the right side, first link at the top.
          const angle = (-70 + index * (140 / (links.length - 1))) * (Math.PI / 180);
          return (
            <li key={label} className="orbit-item"
                style={{"--x": Math.cos(angle), "--y": Math.sin(angle), "--i": index} as CSSProperties}>
              <Tooltip disableHoverableContent>
                {/* TooltipTrigger sits inside Button: neu's Button can't pass a ref on React 18, and the
                    tooltip needs the link's ref to position itself. */}
                <Button asChild size="icon-lg" className="size-12 rounded-full [--neu-depth:0.6]">
                  <TooltipTrigger asChild>
                    <a href={href} aria-label={label} {...(newTab && {target: "_blank", rel: "noopener noreferrer"})}>
                      <Icon className="!size-5"/>
                    </a>
                  </TooltipTrigger>
                </Button>
                <TooltipContent side={rtl ? "left" : "right"} className="pointer-events-none">{label}</TooltipContent>
              </Tooltip>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Portrait;
