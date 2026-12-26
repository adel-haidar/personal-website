import {useEffect, useRef, useState, type CSSProperties} from "react";
import {Globe} from "lucide-react";
import {Button} from "@/components/ui/neu/button";
import {locales, useI18n, type Locale} from "@/i18n";

const names: Record<Locale, string> = {en: "English", de: "Deutsch", fr: "Français", ar: "العربية"};

// Hovering, tapping or focusing the globe fans the languages out beside it, like the links around the portrait.
const LanguageSwitcher = () => {
  const {t, locale, setLocale} = useI18n();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (event: globalThis.PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // The languages are hidden once closed, so focus goes back to the globe first.
  const close = () => {
    root.current?.querySelector("button")?.focus();
    setOpen(false);
  };

  return (
    <div ref={root} className="lang-orbit" data-open={open || undefined}
         onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
         onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
         // Only focus arriving from outside opens it, so handing focus back to the globe keeps it closed.
         onFocus={(event) => !event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible") && setOpen(true)}
         onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
         onKeyDown={(event) => event.key === "Escape" && close()}>
      <Button size="icon-lg" className="relative rounded-full [--neu-depth:0.5]" aria-expanded={open} aria-label={t.chooseLanguage}
              onClick={(event) => {
                // A mouse already opened it by hovering, so only touch and keyboard toggle.
                const mouse = (event.nativeEvent as globalThis.PointerEvent).pointerType === "mouse";
                setOpen(mouse || !open);
              }}>
        <Globe/>
      </Button>
      <ul>
        {locales.map((code, index) => {
          // Equal 30 degree steps at one radius, swinging left, away from the theme button. Small screens
          // start the arc lower (60° to 150° instead of 90° to 180°) so it does not cover the menu.
          const at = (start: number) => (start + index * 30) * (Math.PI / 180);
          const [wide, narrow] = [at(90), at(60)];
          return (
            <li key={code} className="lang-item" style={{"--x": Math.cos(wide), "--y": Math.sin(wide), "--mx": Math.cos(narrow), "--my": Math.sin(narrow),
                                             "--i": index} as CSSProperties}>
              <button type="button" lang={code} title={names[code]} aria-label={names[code]} aria-pressed={code === locale}
                      className={`size-10 cursor-pointer rounded-full text-xs font-semibold [--neu-depth:0.5] ${code === locale ? "neu-pressed" : "neu neu-convex"}`}
                      onClick={() => {
                        setLocale(code);
                        close();
                      }}>
                {code.toUpperCase()}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default LanguageSwitcher;
