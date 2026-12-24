import { useRef, useState } from 'react';
import { photos } from '../content/site.js';
import Icon from './Icon.jsx';

/** Farm photos that open full size. `strip` is one edge-to-edge row; otherwise a photo wall. */
export default function Gallery({ strip }) {
  const dialog = useRef(null);
  const row = useRef(null);
  const [index, setIndex] = useState(0);
  const move = (by) => setIndex((index + by + photos.length) % photos.length);
  const slide = (by) => row.current.scrollBy({ left: by * row.current.clientWidth * 0.7, behavior: 'smooth' });
  const src = (p) => `/images/${p.key}.webp`;
  const photo = photos[index];
  return (
    <>
      <ul ref={row} className={strip ? 'strip' : 'gallery'}>
        {photos.map((p, i) => (
          <li key={p.key} className={p.shape}>
            <button type="button" aria-label={`Open photo: ${p.caption}`} onClick={() => { setIndex(i); dialog.current.showModal(); }}>
              <img src={src(p)} alt={p.caption} width={p.width} height={p.height} loading="lazy" />
              <span>{p.caption}</span>
            </button>
          </li>
        ))}
      </ul>
      {strip && (
        <div className="wrap strip-buttons">
          <button type="button" className="round" aria-label="Earlier photos" onClick={() => slide(-1)}><Icon name="back" /></button>
          <button type="button" className="round" aria-label="More photos" onClick={() => slide(1)}><Icon name="arrow" /></button>
        </div>
      )}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo"
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); }}
      >
        <figure>
          <img src={src(photo)} alt={photo.caption} width={photo.width} height={photo.height} loading="lazy" />
          <figcaption>
            <button type="button" className="round" aria-label="Previous photo" onClick={() => move(-1)}><Icon name="back" /></button>
            <span>{photo.caption}</span>
            <button type="button" className="round" aria-label="Next photo" onClick={() => move(1)}><Icon name="arrow" /></button>
          </figcaption>
        </figure>
        <button type="button" className="round shut" aria-label="Close" onClick={() => dialog.current.close()}><Icon name="close" /></button>
      </dialog>
    </>
  );
}
