import {languageArticles, techArticles} from "@/articles";

// Menu order decides the direction: further right slides in from the right, going back reverses.
const menu = ["/", "/tech-articles", "/language-learning", "/presentations", "/side-projects"];
const sections = [[techArticles, "/tech-articles"], [languageArticles, "/language-learning"]] as const;

// A page under a section sits half a step past it. Pages outside the menu come last.
export const rank = (path: string) => {
  const parent = sections.find(([articles]) => articles.some(({to}) => to === path))?.[1];
  if (parent) return menu.indexOf(parent) + 0.5;
  const index = menu.findIndex((p) => path === p || path.startsWith(p + "/"));
  return index < 0 ? menu.length : index + (path === menu[index] ? 0 : 0.5);
};
