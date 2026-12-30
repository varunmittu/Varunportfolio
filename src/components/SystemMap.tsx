import { useEffect, useRef, useState } from 'react';
import type { Step } from '../content';
import { useReducedMotion } from '../hooks';

interface Props {
  steps: Step[];
  /** The line the system runs on, drawn in a 400 by 400 box. */
  path: string;
  /** Position of each step along the line, from 0 to 1. */
  stops: number[];
  tone: 'blue' | 'red';
}

/** A line that stays in view while its steps scroll past, with a marker at the current step. */
export default function SystemMap({ steps, path, stops, tone }: Props) {
  const [active, setActive] = useState(0);
  const [points, setPoints] = useState<DOMPoint[]>([]);
  const line = useRef<SVGPathElement>(null);
  const fill = useRef<SVGPathElement>(null);
  const marker = useRef<SVGGElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const position = useRef(stops[0]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const node = line.current;
    if (!node) return;
    const length = node.getTotalLength();
    setPoints(stops.map((t) => node.getPointAtLength(length * t)));
  }, [path, stops]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(items.current.indexOf(entry.target as HTMLLIElement));
        });
      },
      { rootMargin: '-55% 0px -44% 0px' },
    );
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = line.current;
    if (!node) return;
    const length = node.getTotalLength();
    const target = stops[active];
    let frame = 0;
    const draw = () => {
      const gap = target - position.current;
      position.current = reduced || Math.abs(gap) < 0.0008 ? target : position.current + gap * 0.11;
      const point = node.getPointAtLength(length * position.current);
      marker.current?.setAttribute('transform', `translate(${point.x} ${point.y})`);
      if (fill.current) fill.current.style.strokeDashoffset = String(1 - position.current);
      if (position.current !== target) frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, [active, stops, reduced]);

  return (
    <div className={`system tone-${tone}`}>
      <div className="system-map" aria-hidden="true">
        <svg viewBox="0 0 400 400">
          <path ref={line} className="line" d={path} />
          <path ref={fill} className="line-fill" d={path} pathLength={1} style={{ strokeDasharray: 1, strokeDashoffset: 1 }} />
          {points.map((point, i) => (
            <circle key={i} className={i <= active ? 'line-stop is-on' : 'line-stop'} cx={point.x} cy={point.y} r={12} />
          ))}
          <g ref={marker} className="line-marker">
            <circle className="ripple" r={24} />
            <circle r={24} />
          </g>
        </svg>
        <p>{steps[active].title}</p>
      </div>
      <ol className="system-steps">
        {steps.map((step, i) => (
          <li
            key={step.title}
            ref={(node) => {
              items.current[i] = node;
            }}
            className={i === active ? 'is-active' : undefined}
          >
            <h4>{step.title}</h4>
            <p>{step.text}</p>
            <ul>
              {step.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
