import {useEffect, useRef, useState} from "react";

const GRID = 76; // dots across the photo

type Particle = {x: number; y: number; hx: number; hy: number; phase: number; radius: number; color: string};

type Props = {src: string; alt: string; revealed: boolean; className: string};

// At rest the photo is a cloud of gently drifting dots; `revealed` swaps in the real photo.
const ParticlePortrait = ({src, alt, revealed, className}: Props) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const revealedRef = useRef(revealed);
  const wakeRef = useRef(() => {});

  useEffect(() => {
    revealedRef.current = revealed;
    if (!revealed) wakeRef.current();
  }, [revealed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let particles: Particle[] = [];
    let frame = 0;
    let size = 0;
    let visible = true;

    const draw = (time: number) => {
      frame = 0;
      const drift = still ? 0 : (size / GRID) * 0.45;
      context.clearRect(0, 0, size, size);
      for (const p of particles) {
        // Ease towards home, which gathers the scattered dots into the picture on load.
        p.x += still ? p.hx - p.x : (p.hx - p.x) * 0.06;
        p.y += still ? p.hy - p.y : (p.hy - p.y) * 0.06;
        context.fillStyle = p.color;
        context.beginPath();
        context.arc(p.x + Math.cos(time / 700 + p.phase) * drift, p.y + Math.sin(time / 900 + p.phase) * drift,
                    p.radius, 0, 2 * Math.PI);
        context.fill();
      }
      // Nothing to animate while the photo covers the dots or the portrait is off screen.
      if (!still && visible && !revealedRef.current) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    wakeRef.current = wake;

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
      const jitter = () => (Math.random() - 0.5) * cell * 0.6;
      particles = [];
      for (let row = 0; row < GRID; row++) {
        for (let column = 0; column < GRID; column++) {
          const hx = (column + 0.5) * cell + jitter();
          const hy = (row + 0.5) * cell + jitter();
          if (Math.hypot(hx - size / 2, hy - size / 2) > size / 2 - cell) continue;
          const i = (row * GRID + column) * 4;
          const scatter = first && !still;
          particles.push({
            hx, hy,
            x: scatter ? Math.random() * size : hx,
            y: scatter ? Math.random() * size : hy,
            phase: Math.random() * 2 * Math.PI,
            radius: cell * (0.3 + Math.random() * 0.25),
            color: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`,
          });
        }
      }
      setReady(true);
      wake();
    };
    image.onload = build;
    image.src = src;

    const resizes = new ResizeObserver(build);
    resizes.observe(canvas);
    const sightings = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    sightings.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resizes.disconnect();
      sightings.disconnect();
      image.onload = null;
    };
  }, [src]);

  const photo = revealed || !ready;
  return (
    <div className={`relative ${className}`}>
      {/* The photo is also what screen readers get, and the fallback until the dots are drawn. */}
      <img src={src} alt={alt} draggable={false}
           className={`size-full object-cover transition-opacity duration-500 ${photo ? "" : "opacity-0"}`}/>
      <canvas ref={canvasRef} aria-hidden="true"
              className={`absolute inset-0 size-full transition-opacity duration-500 ${photo ? "opacity-0" : ""}`}/>
    </div>
  );
};

export default ParticlePortrait;
