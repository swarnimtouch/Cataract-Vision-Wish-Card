import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { useWish } from '../state';

const OUT = 900; // saved photo is a 900x900 JPEG to keep memory use small

function squareCrop(source, sw, sh, mirror) {
  const s = Math.min(sw, sh);
  const c = document.createElement('canvas');
  c.width = c.height = OUT;
  const ctx = c.getContext('2d');
  if (mirror) {
    ctx.translate(OUT, 0);
    ctx.scale(-1, 1);
  }
  // Bias the crop slightly upward so faces in portrait shots stay centred.
  const sy = sh > sw ? (sh - s) * 0.35 : (sh - s) / 2;
  ctx.drawImage(source, (sw - s) / 2, sy, s, s, 0, 0, OUT, OUT);
  return c.toDataURL('image/jpeg', 0.88);
}

/**
 * Selfie / upload circle with its controls.
 * The parent can read `live` (camera open) and show a message with `showError`.
 */
const PhotoPicker = forwardRef(function PhotoPicker({ onLiveChange }, ref) {
  const { photo, setPhoto } = useWish();
  const [mode, setMode] = useState(photo ? 'review' : 'idle'); // idle | live | review
  const [count, setCount] = useState(0);
  const [flash, setFlash] = useState(false);
  const [error, setError] = useState('');
  const rootRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const uploadRef = useRef(null);
  const captureRef = useRef(null);
  const timerRef = useRef(null);

  useImperativeHandle(ref, () => ({
    showError(msg) {
      setError(msg);
      rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
  }));

  const stopCam = () => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  };

  useEffect(
    () => () => {
      stopCam();
      clearInterval(timerRef.current);
    },
    []
  );

  useEffect(() => {
    onLiveChange?.(mode === 'live');
    if (mode === 'live' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [mode, onLiveChange]);

  async function openCamera() {
    setError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      // No live camera API (e.g. plain http on a phone): use the native camera picker.
      captureRef.current?.click();
      return;
    }
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 1280 } },
        audio: false,
      });
      setMode('live');
    } catch {
      setError("We couldn't open the camera. You can upload a photo instead.");
    }
  }

  function shoot() {
    let n = 3;
    setCount(n);
    timerRef.current = setInterval(() => {
      n -= 1;
      if (n > 0) return setCount(n);
      clearInterval(timerRef.current);
      setCount(0);
      const v = videoRef.current;
      if (!v?.videoWidth) return;
      setPhoto(squareCrop(v, v.videoWidth, v.videoHeight, true));
      setFlash(true);
      setTimeout(() => setFlash(false), 450);
      stopCam();
      setMode('review');
    }, 800);
  }

  function onFile(e) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file.');
      return;
    }
    setError('');
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      setPhoto(squareCrop(img, img.naturalWidth, img.naturalHeight, false));
      URL.revokeObjectURL(url);
      stopCam();
      setMode('review');
    };
    img.onerror = () => {
      setError("That image couldn't be opened. Try another one.");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  }

  function retake() {
    setPhoto(null);
    setMode('idle');
  }

  function cancelLive() {
    clearInterval(timerRef.current);
    setCount(0);
    stopCam();
    setMode(photo ? 'review' : 'idle');
  }

  return (
    <div className="lens-col" ref={rootRef}>
      <div className={`lens ${mode}`}>
        <svg className="lens-ring" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="97" />
          {Array.from({ length: 60 }, (_, i) => (
            <line
              key={i}
              x1="100"
              y1="3"
              x2="100"
              y2={i % 5 === 0 ? 11 : 7}
              transform={`rotate(${i * 6} 100 100)`}
            />
          ))}
        </svg>
        <div className="lens-window">
          {mode === 'live' && <video ref={videoRef} playsInline muted />}
          {mode === 'review' && photo && <img src={photo} alt="Your selfie" />}
          {mode === 'idle' && (
            <div className="lens-empty">
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle cx="60" cy="48" r="22" />
                <path d="M22 108c4-22 20-34 38-34s34 12 38 34" />
              </svg>
              <span>Your photo appears here</span>
            </div>
          )}
          {count > 0 && (
            <div className="countdown" key={count}>
              {count}
            </div>
          )}
          {flash && <div className="flash" />}
        </div>
        {mode === 'review' && <span className="lens-badge">Looking good!</span>}
      </div>

      <div className="lens-controls">
        {mode === 'live' ? (
          <>
            <button className="btn ghost small" onClick={cancelLive}>
              Cancel
            </button>
            <button className="shutter" onClick={shoot} disabled={count > 0} aria-label="Take photo">
              <span />
            </button>
            <button className="btn ghost small" onClick={() => uploadRef.current?.click()}>
              Upload
            </button>
          </>
        ) : mode === 'review' ? (
          <>
            <button className="btn ghost small" onClick={retake}>
              Retake
            </button>
            <button className="btn ghost small" onClick={() => uploadRef.current?.click()}>
              Choose another
            </button>
          </>
        ) : (
          <>
            <button className="btn teal small" onClick={openCamera}>
              <CameraGlyph /> Click a selfie
            </button>
            <button className="btn ghost small" onClick={() => uploadRef.current?.click()}>
              <UploadGlyph /> Upload photo
            </button>
          </>
        )}
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <input ref={uploadRef} type="file" accept="image/*" hidden onChange={onFile} />
      <input ref={captureRef} type="file" accept="image/*" capture="user" hidden onChange={onFile} />
    </div>
  );
});

export default PhotoPicker;

const CameraGlyph = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 8h3l1.5-2.5h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

const UploadGlyph = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 16V4M7 9l5-5 5 5" />
    <path d="M4 15v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
  </svg>
);
