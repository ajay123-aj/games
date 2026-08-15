"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryItem = {
  /** Base name of the image set in /public/img, e.g. "dashboard". */
  slug: string;
  ariaLabel: string;
  title: string;
  description: string;
  alt: string;
};

export default function Gallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocused = useRef<HTMLElement | null>(null);

  const show = useCallback(
    (i: number) => setIndex((i + items.length) % items.length),
    [items.length],
  );

  function openBox(i: number) {
    lastFocused.current = document.activeElement as HTMLElement | null;
    show(i);
    setOpen(true);
  }

  const closeBox = useCallback(() => {
    setOpen(false);
    lastFocused.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        closeBox();
        return;
      }
      if (e.key === "ArrowLeft") {
        show(index - 1);
        return;
      }
      if (e.key === "ArrowRight") {
        show(index + 1);
        return;
      }
      if (e.key === "Tab") {
        /* keep focus inside the dialog */
        const btns = boxRef.current?.querySelectorAll("button");
        if (!btns || btns.length === 0) return;
        const first = btns[0];
        const last = btns[btns.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, index, show, closeBox]);

  const active = items[index];

  return (
    <>
      <ul className="gallery" id="gallery" aria-labelledby="screenshots-heading">
        {items.map((item, i) => (
          <li key={item.slug}>
            <a
              className="gallery-item"
              href={`/img/${item.slug}-576.jpg`}
              aria-label={item.ariaLabel}
              onClick={(e) => {
                e.preventDefault();
                openBox(i);
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/img/${item.slug}-192.jpg`}
                srcSet={`/img/${item.slug}-192.jpg 192w, /img/${item.slug}-384.jpg 384w, /img/${item.slug}-576.jpg 576w`}
                sizes="(max-width: 921px) 183px, 90px"
                width={576}
                height={1280}
                loading="lazy"
                decoding="async"
                alt={item.alt}
              />
            </a>
          </li>
        ))}
      </ul>

      {/* Rendered only while open so the full-size image is never fetched up front. */}
      {open && (
      <div
        className="lightbox is-open"
        id="lightbox"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lb-title"
        ref={boxRef}
        onClick={(e) => {
          if (e.target === boxRef.current) closeBox();
        }}
      >
        <button
          type="button"
          className="lb-close"
          ref={closeRef}
          aria-label="Close image viewer"
          onClick={closeBox}
        >
          &times;
        </button>
        <button
          type="button"
          className="lb-prev"
          aria-label="Previous image"
          onClick={() => show(index - 1)}
        >
          &#8249;
        </button>
        <button
          type="button"
          className="lb-next"
          aria-label="Next image"
          onClick={() => show(index + 1)}
        >
          &#8250;
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img id="lb-img" src={`/img/${active.slug}-576.jpg`} alt={active.alt} />
        <div className="lightbox-caption">
          <strong id="lb-title">{active.title}</strong>
          <span id="lb-desc">{active.description}</span>
        </div>
      </div>
      )}
    </>
  );
}
