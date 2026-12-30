import { useState } from 'react';
import { signals } from '../content';

const verdicts = [
  { tone: 'green', title: 'Looks genuine', text: 'Nothing here is enough to act on.' },
  { tone: 'amber', title: 'Send to a person', text: 'The signals are suspicious but not conclusive.' },
  { tone: 'red', title: 'Likely fake', text: 'Several strong signals point the same way.' },
];

export default function Detector() {
  const [on, setOn] = useState<string[]>(['rhythm']);
  const score = Math.min(100, signals.reduce((sum, s) => sum + (on.includes(s.id) ? s.weight : 0), 0));
  const level = score >= 60 ? 2 : score >= 30 ? 1 : 0;
  const toggle = (id: string) => setOn((list) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]));

  return (
    <div className="detector">
      <fieldset>
        <legend>What does the account look like?</legend>
        {signals.map((signal) => (
          <label key={signal.id}>
            <input type="checkbox" checked={on.includes(signal.id)} onChange={() => toggle(signal.id)} />
            <span>{signal.label}</span>
          </label>
        ))}
      </fieldset>
      <div className="verdict">
        <div className="signal-head" aria-hidden="true">
          {['red', 'amber', 'green'].map((tone) => (
            <span key={tone} className={`${tone}${verdicts[level].tone === tone ? ' is-lit' : ''}`} />
          ))}
        </div>
        <div role="status">
          <p className="verdict-title">{verdicts[level].title}</p>
          <p>{verdicts[level].text}</p>
          <div className="meter" aria-hidden="true">
            <span style={{ transform: `scaleX(${score / 100})` }} />
          </div>
          <p>Score {score} of 100</p>
        </div>
      </div>
      <p className="detector-note">A simplified model to show the idea. The scores here are illustrative.</p>
    </div>
  );
}
