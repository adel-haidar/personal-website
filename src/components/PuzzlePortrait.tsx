import {useId, type CSSProperties} from "react";

const COUNT = 4; // pieces per side
const SIZE = 100; // one piece, in SVG units
const BOARD = COUNT * SIZE;

// Where each piece sits while unsolved: the slot it has been moved to, and how far it is turned.
const SLOTS = [5, 2, 9, 7, 1, 10, 4, 14, 11, 6, 13, 8, 3, 15, 0, 12];
const TURNS = [-9, 7, -5, 11, 8, -12, 6, -7, -10, 9, -6, 12, 5, -8, 10, -11];

type Point = [number, number];

// One side of a piece from `from` to `to`. `bulge` pushes the knob down/right (1), up/left (-1) or not at all (0).
// Both neighbours use the same points, one of them backwards, so their edges fit exactly.
const side = (from: Point, to: Point, bulge: number, reverse: boolean) => {
  const horizontal = from[1] === to[1];
  const at = (along: number, out: number): Point => horizontal
    ? [from[0] + along * SIZE, from[1] + out * SIZE * bulge]
    : [from[0] + out * SIZE * bulge, from[1] + along * SIZE];
  const points = [from, at(0.38, 0), at(0.47, 0), at(0.33, 0.2), at(0.5, 0.2), at(0.67, 0.2), at(0.53, 0), at(0.62, 0), to];
  if (reverse) points.reverse();
  const p = points.map((point) => point.join(","));
  return bulge === 0 ? `L${p[8]}` : `L${p[1]}C${p[2]} ${p[3]} ${p[4]}C${p[5]} ${p[6]} ${p[7]}L${p[8]}`;
};

const PIECES = Array.from({length: COUNT * COUNT}, (_, index) => {
  const column = index % COUNT;
  const row = Math.floor(index / COUNT);
  const [left, top, right, bottom] = [column * SIZE, row * SIZE, (column + 1) * SIZE, (row + 1) * SIZE];
  // Knobs alternate direction like on a real jigsaw; the outer border stays straight.
  const knob = (inner: boolean, odd: number) => (inner ? (odd % 2 ? 1 : -1) : 0);
  const path = `M${left},${top}`
    + side([left, top], [right, top], knob(row > 0, row + column), false)
    + side([right, top], [right, bottom], knob(column < COUNT - 1, row + column), false)
    + side([left, bottom], [right, bottom], knob(row < COUNT - 1, row + column + 1), true)
    + side([left, top], [left, bottom], knob(column > 0, row + column + 1), true)
    + "Z";
  const slot = SLOTS[index];
  const center: Point = [left + SIZE / 2, top + SIZE / 2];
  const moved: Point = [(slot % COUNT) * SIZE + SIZE / 2, Math.floor(slot / COUNT) * SIZE + SIZE / 2];
  // Pull the pieces in a little, so fewer of them are lost outside the round frame.
  const pulled = moved.map((value) => BOARD / 2 + (value - BOARD / 2) * 0.88);
  const transform = (x: number, y: number, turn: number) =>
    `translate(${x}px, ${y}px) rotate(${turn}deg) translate(${-center[0]}px, ${-center[1]}px)`;
  return {path, scrambled: transform(pulled[0], pulled[1], TURNS[index]), solved: transform(center[0], center[1], 0)};
});

type Props = {src: string; alt: string; solved: boolean; className: string};

// The photo as a shuffled jigsaw that puts itself together while `solved`.
const PuzzlePortrait = ({src, alt, solved, className}: Props) => {
  const id = useId();
  return (
    <svg role="img" aria-label={alt} viewBox={`0 0 ${BOARD} ${BOARD}`} className={`puzzle ${className}`}
         data-solved={solved || undefined}>
      <defs>
        {PIECES.map(({path}, index) => (
          <clipPath key={index} id={`${id}-${index}`}><path d={path}/></clipPath>
        ))}
      </defs>
      {PIECES.map(({path, scrambled, solved: home}, index) => (
        <g key={index} className="puzzle-piece"
           style={{transform: solved ? home : scrambled, "--i": index} as CSSProperties}>
          <image href={src} width={BOARD} height={BOARD} clipPath={`url(#${id}-${index})`}/>
          <path d={path} className="puzzle-edge"/>
        </g>
      ))}
      {/* The finished photo on top hides the hairline seams between clipped pieces. */}
      <image href={src} width={BOARD} height={BOARD} className="puzzle-whole"/>
    </svg>
  );
};

export default PuzzlePortrait;
