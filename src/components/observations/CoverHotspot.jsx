import { useEffect, useRef, useState } from "react";
import "./cover-hotspot.css";

// A dot pinned to one spot of a post's cover, like the product tags in a
// video: hover, focus or tap it and a handwritten note opens beside it.
// On touch screens, where nothing hovers, the note opens once by itself
// when the cover has scrolled fully into view.
//
// `x` and `y` are percentages of the image itself, not of its cropped box,
// so the dot stays on its spot however the cover is cropped.
export default function CoverHotspot({ x, y, note, tag, children }) {
  const wrap = useRef(null);
  const [spot, setSpot] = useState(null);
  const [open, setOpen] = useState(false);

  // Where the image point lands inside the cropped box (object-fit: cover).
  useEffect(() => {
    const box = wrap.current;
    const img = box?.querySelector("img");
    if (!img) return undefined;
    const place = () => {
      const { naturalWidth: nw, naturalHeight: nh } = img;
      const bw = img.clientWidth, bh = img.clientHeight;
      if (!nw || !nh || !bw || !bh) return;
      const scale = Math.max(bw / nw, bh / nh);
      const [px, py] = getComputedStyle(img).objectPosition.split(" ").map(v => parseFloat(v) / 100);
      const left = (bw - nw * scale) * (Number.isFinite(px) ? px : 0.5) + nw * scale * x / 100;
      const top = (bh - nh * scale) * (Number.isFinite(py) ? py : 0.5) + nh * scale * y / 100;
      setSpot({ left: Math.min(Math.max(left, 12), bw - 12), top: Math.min(Math.max(top, 12), bh - 12) });
    };
    if (img.complete) place(); else img.addEventListener("load", place, { once: true });
    const resize = new ResizeObserver(place);
    resize.observe(img);
    return () => resize.disconnect();
  }, [x, y]);

  // Touch screens: open once when the whole cover is on screen.
  useEffect(() => {
    if (!wrap.current || window.matchMedia("(hover: hover)").matches) return undefined;
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setOpen(true); seen.disconnect(); }
    }, { threshold: 0.9 });
    seen.observe(wrap.current);
    return () => seen.disconnect();
  }, []);

  return (
    <div className="cover-hotspot" ref={wrap}>
      {children}
      {spot && (
        <div
          className="cover-hotspot__pin"
          data-open={open}
          style={{ left: spot.left, top: spot.top }}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
        >
          <button
            type="button"
            className="cover-hotspot__dot"
            aria-expanded={open}
            aria-label="A note about Homer"
            onClick={() => setOpen(value => !value)}
            onFocus={() => setOpen(true)}
            onBlur={() => setOpen(false)}
            onKeyDown={event => { if (event.key === "Escape") setOpen(false); }}
          />
          <p className="cover-hotspot__note" aria-hidden={!open}>
            {note}
            {tag && <span className="cover-hotspot__tag">{tag}</span>}
          </p>
        </div>
      )}
    </div>
  );
}
