import {useEffect, useRef, useState} from "react";

const GRID = 84; // dots across the photo

type Particle = {hx: number; hy: number; x: number; y: number; vx: number; vy: number; color: string};

// The photo redrawn as dots: they gather into the picture on load and scatter away from the pointer.
const ParticlePortrait = ({src, alt, className}: {src: string; alt: string; className: string}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = {x: -1e4, y: -1e4};
    let particles: Particle[] = [];
    let frame = 0;
    let size = 0;

    const draw = () => {
      frame = 0;
      let moving = false;
      const reach = size * 0.16;
      const radius = (size / GRID) * 0.52;
      context.clearRect(0, 0, size, size);
      for (const p of particles) {
        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (!still && distance < reach && distance > 0) {
          // The random part keeps the hole ragged, like loose particles, instead of a neat ring.
          const push = ((reach - distance) / reach) * size * 0.012 * (0.4 + Math.random() * 1.2);
          p.vx += (dx / distance) * push;
          p.vy += (dy / distance) * push;
        }
        // A damped spring pulls every dot back to its place in the picture.
        p.vx = (p.vx + (p.hx - p.x) * 0.045) * 0.84;
        p.vy = (p.vy + (p.hy - p.y) * 0.045) * 0.84;
        p.x += p.vx;
        p.y += p.vy;
        if (Math.abs(p.vx) + Math.abs(p.vy) > 0.05) moving = true;
        context.fillStyle = p.color;
        context.beginPath();
        context.arc(p.x, p.y, radius, 0, 2 * Math.PI);
        context.fill();
      }
      // Sleep once everything is at rest; the pointer wakes it again.
      if (moving) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    const image = new Image();
    const build = () => {
      const width = canvas.clientWidth;
      if (!width || !image.naturalWidth) return;
      size = Math.round(width * Math.min(window.devicePixelRatio || 1, 2));
      canvas.width = canvas.height = size;

      const sample = document.createElement("canvas");
      sample.width = sample.height = GRID;
      const sampler = sample.getContext("2d", {willReadFrequently: true});
      if (!sampler) return;
      sampler.drawImage(image, 0, 0, GRID, GRID);
      const {data} = sampler.getImageData(0, 0, GRID, GRID);

      const first = particles.length === 0;
      const cell = size / GRID;
      particles = [];
      for (let row = 0; row < GRID; row++) {
        for (let column = 0; column < GRID; column++) {
          const hx = (column + 0.5) * cell;
          const hy = (row + 0.5) * cell;
          if (Math.hypot(hx - size / 2, hy - size / 2) > size / 2) continue;
          const i = (row * GRID + column) * 4;
          const scatter = first && !still;
          particles.push({
            hx, hy, vx: 0, vy: 0,
            x: scatter ? Math.random() * size : hx,
            y: scatter ? Math.random() * size : hy,
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
          });
        }
      }
      setReady(true);
      wake();
    };
    image.onload = build;
    image.src = src;

    const onMove = (event: globalThis.PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = ((event.clientX - box.left) / box.width) * size;
      pointer.y = ((event.clientY - box.top) / box.height) * size;
      wake();
    };
    const onLeave = () => {
      pointer.x = pointer.y = -1e4;
      wake();
    };
    const leaving = ["pointerleave", "pointerup", "pointercancel"] as const;
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointermove", onMove);
    leaving.forEach((type) => canvas.addEventListener(type, onLeave));
    const observer = new ResizeObserver(build);
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      image.onload = null;
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointermove", onMove);
      leaving.forEach((type) => canvas.removeEventListener(type, onLeave));
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      {/* The photo stays underneath for screen readers, and as the fallback until the dots are drawn. */}
      <img src={src} alt={alt} draggable={false} className={`size-full object-cover ${ready ? "opacity-0" : ""}`}/>
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 size-full"/>
    </div>
  );
};

export default ParticlePortrait;
