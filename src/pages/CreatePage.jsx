import { useCallback, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Shell from '../components/Shell';
import Icon from '../components/Icon';
import PhotoPicker from '../components/PhotoPicker';
import { CHECK, WISHES } from '../wishes';
import { MAX_WISHES, useWish } from '../state';

export default function CreatePage() {
  const navigate = useNavigate();
  const { wishes, toggleWish, photo, name, setName } = useWish();
  const [live, setLive] = useState(false);
  const [wishError, setWishError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const listRef = useRef(null);
  const nameRef = useRef(null);
  const pickerRef = useRef(null);
  const onLiveChange = useCallback((v) => setLive(v), []);
  const [limitNudge, setLimitNudge] = useState(0); // bumps to replay the shake
  const count = wishes.length;
  const full = count >= MAX_WISHES;

  function makeCard() {
    if (!count) {
      setWishError(true);
      listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    if (!photo) {
      pickerRef.current?.showError('Please take a selfie or upload a photo first.');
      return;
    }
    if (!name.trim()) {
      setNameError(true);
      nameRef.current?.focus();
      return;
    }
    navigate('/card');
  }

  return (
    <Shell step={1}>
      <section className="create">
        <div className="create-wishes">
          <span className="eyebrow">Step 01 · Wishes &amp; photo</span>
          <h1>
            Bring your wishes into <em>focus</em>.
          </h1>
          {full ? (
            <p className="lede limit" key={limitNudge} role="status">
              That's {MAX_WISHES}, the most a card can hold. Untap one to swap it.
            </p>
          ) : (
            <p className="lede">
              Tap up to {MAX_WISHES} things you'd love to do comfortably after surgery.
            </p>
          )}
          {wishError && !count && (
            <p className="error left" role="alert">
              Please choose at least one wish.
            </p>
          )}

          <div className="toggle-list" role="group" aria-label="Wishlist options" ref={listRef}>
            {WISHES.map((w) => {
              const on = wishes.includes(w.id);
              const locked = full && !on;
              return (
                <button
                  key={w.id}
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-disabled={locked || undefined}
                  className={`wish-card${on ? ' on' : ''}${locked ? ' locked' : ''}`}
                  style={{ '--c': w.color, '--tint': w.tint }}
                  onClick={() => {
                    if (locked) {
                      setLimitNudge((n) => n + 1);
                      return;
                    }
                    toggleWish(w.id);
                    setWishError(false);
                  }}
                >
                  <span className="wc-check" aria-hidden="true">
                    <Icon paths={CHECK} size={14} width={3} />
                  </span>
                  <span className="wc-ic">
                    <Icon paths={w.icon} size={34} width={1.7} />
                  </span>
                  <span className="wc-tx">{w.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className="photo-panel" aria-label="Your photo and name">
          <PhotoPicker ref={pickerRef} onLiveChange={onLiveChange} />

          <label className={`name-field${nameError ? ' invalid' : ''}`}>
            <span>
              Name for your card <b aria-hidden="true">*</b>
            </span>
            <input
              ref={nameRef}
              type="text"
              value={name}
              maxLength={24}
              placeholder="e.g. Asha"
              required
              aria-required="true"
              aria-invalid={nameError}
              aria-describedby={nameError ? 'name-error' : undefined}
              onChange={(e) => {
                setName(e.target.value);
                if (e.target.value.trim()) setNameError(false);
              }}
              autoComplete="given-name"
            />
            {nameError && (
              <em id="name-error" className="field-error" role="alert">
                Please enter your name to put on the card.
              </em>
            )}
          </label>

          <div className="dock">
            <div className="dock-count" aria-live="polite">
              <span className="dock-num">{count}</span>
              <span>
                of {MAX_WISHES} wishes
                <br />
                chosen
              </span>
            </div>
            <button className="btn coral" disabled={live} onClick={makeCard}>
              Make my card <span className="btn-arrow">→</span>
            </button>
          </div>
        </aside>
      </section>
    </Shell>
  );
}
