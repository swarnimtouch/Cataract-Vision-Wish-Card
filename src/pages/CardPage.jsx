import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import Shell from '../components/Shell';
import { useWish } from '../state';
import { renderPoster } from '../poster';

export default function CardPage() {
  const { wishes, photo, name } = useWish();
  const [poster, setPoster] = useState(null); // { url, blob }
  const [failed, setFailed] = useState(false);

  const ready = wishes.length > 0 && !!photo;

  useEffect(() => {
    if (!ready) return;
    let alive = true;
    renderPoster({ wishes, photo, name })
      .then((canvas) => new Promise((res) => canvas.toBlob(res, 'image/png')))
      .then((blob) => {
        if (!alive || !blob) return;
        setPoster({ url: URL.createObjectURL(blob), blob });
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [ready, wishes, photo, name]);

  useEffect(() => () => poster && URL.revokeObjectURL(poster.url), [poster]);

  if (!wishes.length || !photo || !name.trim()) return <Navigate to="/" replace />;

  const fileName = `vision-wish-card-${name.trim().toLowerCase().replace(/\s+/g, '-')}.png`;

  function download() {
    const a = document.createElement('a');
    a.href = poster.url;
    a.download = fileName;
    a.click();
  }

  return (
    <Shell step={2}>
      <section className="card-page">
        <div className={`poster-frame${poster ? ' ready' : ''}`}>
          {poster ? (
            <img src={poster.url} alt="Your personalised Vision Wish Card" className="poster-img" />
          ) : (
            <div className="poster-skeleton" />
          )}
          {!failed && <span className="focus-note">Bringing your card into focus…</span>}
          {failed && <span className="focus-note show">Something went wrong. Please try again.</span>}
        </div>

        <div className="row-actions action-bar">
          <button className="btn coral" disabled={!poster} onClick={download}>
            Download card <span className="btn-arrow">↓</span>
          </button>
        </div>
      </section>
    </Shell>
  );
}
