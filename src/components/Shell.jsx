import { useEffect } from 'react';
import Icon from './Icon';
import Logo from './Logo';
import BgArt from './BgArt';
import { CHECK } from '../wishes';

const STEPS = ['Wishes & photo', 'Your card'];

export default function Shell({ step, children }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  return (
    <div className="shell">
      <BgArt />
      <header className="topline">
        <div className="brand">
          <span className="brand-mark">
            <Logo size={24} />
          </span>
          <span>
            Vision <em>Wish</em> Card
          </span>
        </div>

        {step > 0 && (
        <ol className="journey" aria-label="Progress">
          {STEPS.map((label, i) => {
            const n = i + 1;
            const state = n < step ? 'done' : n === step ? 'now' : 'todo';
            return (
              <li key={label} className={state} aria-current={state === 'now' ? 'step' : undefined}>
                <span className="pip">
                  {state === 'done' && <Icon paths={CHECK} size={12} width={3} />}
                </span>
                <span className="pip-label">{label}</span>
              </li>
            );
          })}
        </ol>
        )}
      </header>

      <main className="stage">{children}</main>
    </div>
  );
}
