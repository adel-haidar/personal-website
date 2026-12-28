import type {MouseEvent} from "react";

export const motionOk = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;

// The router swaps pages asynchronously, so the article page says when it is on screen.
let arrived: (() => void) | undefined;
export const coverArrived = () => {
  if (!arrived) return;
  window.scrollTo(0, 0);
  arrived();
  arrived = undefined;
};

// The clicked picture and title travel to the top of the next page. Other browsers just change page.
export const growCover = (event: MouseEvent<HTMLAnchorElement>, go: () => void) => {
  // A link that is only a button names the card it belongs to with data-shared.
  const card = event.currentTarget.closest("[data-shared]") ?? event.currentTarget;
  const image = card.querySelector("img");
  const title = card.querySelector<HTMLElement>("[data-title]");
  const newTab = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
  if (event.defaultPrevented || newTab || !image || !document.startViewTransition || !motionOk()) return;
  event.preventDefault();
  image.style.viewTransitionName = "cover";
  if (title) title.style.viewTransitionName = "title";
  const transition = document.startViewTransition(() => {
    image.style.viewTransitionName = "";
    if (title) title.style.viewTransitionName = "";
    document.documentElement.classList.add("growing");
    return new Promise<void>((resolve) => {
      arrived = resolve;
      go();
    });
  });
  // The browser may skip the animation (a resized window, say); the page changes regardless.
  transition.ready.catch(() => {});
  transition.finished.finally(() => document.documentElement.classList.remove("growing"));
};

// A stuck sheet reports where it is stuck, so its real place is added up from what lies above it.
export const scrollToSheet = (sheet: HTMLElement) => {
  let top = sheet.parentElement!.getBoundingClientRect().top + scrollY;
  for (let above = sheet.previousElementSibling as HTMLElement | null; above; above = above.previousElementSibling as HTMLElement | null) {
    top += above.offsetHeight + parseFloat(getComputedStyle(above).marginBottom);
  }
  const header = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
  window.scrollTo({top: top - header, behavior: motionOk() ? "smooth" : "auto"});
};
