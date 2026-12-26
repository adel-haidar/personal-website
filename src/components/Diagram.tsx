import {Fragment, type ComponentType, type ReactNode} from "react";
import {ArrowDown, ArrowUpDown} from "lucide-react";
import {cn} from "@/lib/utils";

// Diagrams are plain boxes and arrows that run top to bottom, so they work on phones and right-to-left.
export type Step = {icon: ComponentType<{className?: string}>; title: string; text: string};

export const Node = ({step: {icon: Icon, title, text}, dashed}: {step: Step; dashed?: boolean}) => (
  <div className={cn("flex w-full items-start gap-3 px-4 py-3 text-sm",
    dashed ? "rounded-2xl border-2 border-dashed border-(--neu-text-muted)" : "neu [--neu-depth:0.45]")}>
    <Icon className="mt-0.5 size-5 shrink-0"/>
    <div>
      <p className="font-semibold"><bdi>{title}</bdi></p>
      <p className="text-(--neu-text-muted)">{text}</p>
    </div>
  </div>
);

export const Arrow = ({both}: {both?: boolean}) => {
  const Icon = both ? ArrowUpDown : ArrowDown;
  return <Icon aria-hidden="true" className="mx-auto my-2 size-5 shrink-0 text-(--neu-text-muted)"/>;
};

export const Flow = ({steps, dashed, children}: {steps: Step[]; dashed?: boolean; children?: ReactNode}) => (
  <div className="flex w-full flex-col">
    {steps.map((step, index) => (
      <Fragment key={step.title}>
        {index > 0 && <Arrow/>}
        <Node step={step} dashed={dashed}/>
      </Fragment>
    ))}
    {children}
  </div>
);
