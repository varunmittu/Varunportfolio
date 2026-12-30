import { useCallback, useEffect, useRef, useState } from 'react';
import { jobs, type Job } from '../content';
import { useMedia, useReducedMotion } from '../hooks';

type Point = [number, number];

interface Layout {
  width: number;
  height: number;
  main: Point[];
  /** Points between the third stop and the last when a case is diverted. */
  siding: Point[];
  sidingStop: number;
}

const wide: Layout = {
  width: 1000,
  height: 250,
  main: [[110, 76], [345, 76], [580, 76], [890, 76]],
  siding: [[650, 166], [735, 166], [820, 166]],
  sidingStop: 1,
};

const tall: Layout = {
  width: 340,
  height: 500,
  main: [[28, 40], [28, 160], [28, 280], [28, 460]],
  siding: [[72, 324], [72, 370], [72, 416]],
  sidingStop: 1,
};

const TRAVEL = 620;
const DWELL = 620;

const toPath = (points: Point[]) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');

function pointAt(points: Point[], distance: number): Point {
  let left = distance;
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    const length = Math.hypot(bx - ax, by - ay);
    if (left <= length) return [ax + ((bx - ax) * left) / length, ay + ((by - ay) * left) / length];
    left -= length;
  }
  return points[points.length - 1];
}

function lengthTo(points: Point[], index: number) {
  let total = 0;
  for (let i = 1; i <= index; i++) total += Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]);
  return total;
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function RouteBoard() {
  const [job, setJob] = useState<Job>(jobs[0]);
  const [problem, setProblem] = useState(false);
  const [reached, setReached] = useState(-1);
  const layout = useMedia('(max-width: 760px)') ? tall : wide;
  const reduced = useReducedMotion();
  const frame = useRef(0);
  const trail = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const board = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [runId, setRunId] = useState(0);

  const route: Point[] = problem
    ? [...layout.main.slice(0, 3), ...layout.siding, layout.main[3]]
    : layout.main;
  const stopIndexes = problem ? [0, 1, 2, 3 + layout.sidingStop, route.length - 1] : [0, 1, 2, 3];
  const stops = problem ? [...job.main.slice(0, 3), job.siding, job.main[3]] : job.main;
  const total = lengthTo(route, route.length - 1);
  // A diverted case stops with the person or customer who has to act on it.
  const lastStop = 3;

  const place = useCallback(
    (distance: number) => {
      const [x, y] = pointAt(route, distance);
      marker.current?.setAttribute('transform', `translate(${x} ${y})`);
      if (trail.current) trail.current.style.strokeDashoffset = String(total - distance);
    },
    // route and total are derived from these two values
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [layout, problem],
  );

  useEffect(() => {
    const node = board.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!started) {
      place(0);
      return;
    }
    const marks = stopIndexes.map((i) => lengthTo(route, i));
    if (reduced) {
      place(marks[lastStop]);
      setReached(lastStop);
      return;
    }
    place(0);
    setReached(0);
    let shown = 0;
    let begin = 0;
    const tick = (now: number) => {
      if (!begin) begin = now;
      const elapsed = Math.max(0, now - begin - DWELL);
      const leg = Math.min(Math.floor(elapsed / (TRAVEL + DWELL)), lastStop);
      if (leg >= lastStop) {
        place(marks[lastStop]);
        setReached(lastStop);
        return;
      }
      const t = Math.min((elapsed - leg * (TRAVEL + DWELL)) / TRAVEL, 1);
      place(marks[leg] + (marks[leg + 1] - marks[leg]) * ease(t));
      const at = t >= 1 ? leg + 1 : leg;
      if (at !== shown) {
        shown = at;
        setReached(at);
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [started, job, problem, layout, reduced, runId]);

  const choose = (next: Job) => {
    setJob(next);
    setProblem(false);
    setRunId((n) => n + 1);
  };
  const send = (withProblem: boolean) => {
    setProblem(withProblem);
    setRunId((n) => n + 1);
  };

  const sidingPoint = layout.siding[layout.sidingStop];
  const labels = [
    ...job.main.map((stop, i) => ({
      stop,
      point: layout.main[i],
      siding: false,
      // On a diverted run the final stop is not reached until someone acts.
      on: problem && i === 3 ? false : reached >= i,
    })),
    { stop: job.siding, point: sidingPoint, siding: true, on: problem && reached >= 3 },
  ];
  const current = stops[Math.max(0, reached)];
  const diverted = problem && reached >= 3;

  return (
    <div className="board" ref={board}>
      <div className="board-jobs" role="group" aria-label="Choose a job to run">
        {jobs.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === job.id} onClick={() => choose(item)}>
            {item.name}
          </button>
        ))}
      </div>

      <div className="board-map" style={{ aspectRatio: `${layout.width} / ${layout.height}` }}>
        <svg viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true">
          <path className="track" d={toPath(layout.main)} />
          <path className="track" d={toPath([layout.main[2], ...layout.siding, layout.main[3]])} />
          <path
            ref={trail}
            className={diverted ? 'trail is-siding' : 'trail'}
            d={toPath(route)}
            style={{ strokeDasharray: total, strokeDashoffset: total }}
          />
          {labels.map(({ point, on, siding }, i) => (
            <circle
              key={i}
              className={`stop${on ? ' is-on' : ''}${siding ? ' is-siding' : ''}`}
              cx={point[0]}
              cy={point[1]}
              r={11}
            />
          ))}
          <g ref={marker} className={diverted ? 'marker is-siding' : 'marker'}>
            <circle className="marker-glow" r={20} />
            <circle r={7} />
          </g>
        </svg>
        {labels.map(({ stop, point, siding, on }) => (
          <span
            key={stop.label}
            className={`stop-label${siding ? ' is-siding' : ''}${on ? ' is-on' : ''}`}
            style={{ left: `${(point[0] / layout.width) * 100}%`, top: `${(point[1] / layout.height) * 100}%` }}
          >
            {stop.label}
          </span>
        ))}
      </div>

      <div className="board-foot">
        <p className="board-status" role="status">
          <span className={`lamp${diverted ? ' is-amber' : ' is-green'}`} aria-hidden="true" />
          {current.note}
        </p>
        <div className="board-send">
          <button type="button" className="button is-light" onClick={() => send(false)}>
            Run a normal case
          </button>
          <button type="button" className="button is-amber" onClick={() => send(true)}>
            {job.problem}
          </button>
        </div>
      </div>
    </div>
  );
}
