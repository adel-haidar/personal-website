import type {PointerEvent} from "react";

// The portrait tilts toward the pointer (mouse, pen or finger) and sinks into its frame when pressed.
const Portrait = () => {
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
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

  const reset = (event: PointerEvent<HTMLDivElement>) => {
    const el = event.currentTarget;
    el.style.removeProperty("--tilt-x");
    el.style.removeProperty("--tilt-y");
    delete el.dataset.active;
  };

  return (
    <div className="portrait" onPointerMove={tilt} onPointerDown={tilt} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="portrait-frame neu neu-convex rounded-full p-3">
        <div className="neu-pressed rounded-full p-3 [--neu-depth:0.5]">
          <div className="portrait-photo relative overflow-hidden rounded-full">
            <img src="/assets/portrait.jpg" alt="Portrait of Adel Haidar" draggable={false}
                 className="size-52 object-cover sm:size-64"/>
            <div aria-hidden className="portrait-glare absolute inset-0"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portrait;
