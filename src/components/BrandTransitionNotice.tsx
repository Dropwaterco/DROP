'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import './brand-transition-notice.css';

export default function BrandTransitionNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const overflowRef = useRef<string | null>(null);

  function openNotice() {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    overflowRef.current = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  }

  function restoreScroll() {
    if (overflowRef.current !== null) {
      document.body.style.overflow = overflowRef.current;
      overflowRef.current = null;
    }
  }

  useEffect(() => {
    openNotice();
    const dialog = dialogRef.current;
    return () => { dialog?.close(); restoreScroll(); };
  }, []);

  function dismiss() {
    dialogRef.current?.close();
    restoreScroll();
  }

  return (
    <>
      <button type="button" className="brand-notice-launcher" onClick={openNotice} aria-haspopup="dialog" aria-controls="brand-transition-dialog">
        <span className="brand-notice-tab-icon" aria-hidden="true">↗</span> Brand notice <span className="brand-notice-launcher-dot" aria-hidden="true" />
      </button>
      <dialog id="brand-transition-dialog" ref={dialogRef} className="brand-notice" aria-labelledby="brand-notice-title" aria-describedby="brand-notice-description" onClose={restoreScroll}>
        <div className="brand-notice-topline">
          <span>Rawous® / Identity in motion</span>
          <button type="button" onClick={dismiss} className="brand-notice-close" aria-label="Close packaging announcement">×</button>
        </div>
        <div className="brand-notice-grid">
          <div className="brand-notice-studio">
            <span className="brand-notice-studio-id">RAWOUS® / A NEW CHAPTER</span>
            <div className="brand-notice-envelope" aria-hidden="true">
              <div className="brand-notice-envelope-back" />
              <div className="brand-notice-letter">
                <span>A little note</span>
                <strong>from us.</strong>
                <small>DROP → RAWOUS</small>
              </div>
              <div className="brand-notice-envelope-front" />
              <div className="brand-notice-envelope-fold" />
              <span className="brand-notice-envelope-seal">R.</span>
            </div>
            <div className="brand-notice-message-preview">
              <span className="brand-notice-message-icon" aria-hidden="true">↗</span>
              <div><strong>Rawous <span>· now</span></strong><p>Same spirit. A fresh new identity.</p></div>
            </div>
            <p className="brand-notice-concept">YOUR NEXT CHAPTER STARTS HERE.</p>
          </div>
          <div className="brand-notice-copy">
            <p className="brand-notice-eyebrow"><span /> A note before your first sip</p>
            <h2 id="brand-notice-title">New name.<br />Fresh skin.<br /><em>Rawous.</em></h2>
            <p id="brand-notice-description" className="brand-notice-description">
              We’re changing from DROP to Rawous, and our cans are getting a new design.
            </p>
            <div className="brand-notice-disclosure"><span>PLEASE NOTE /</span><p>DROP-branded products shown here are earlier design previews. They are <strong>not the final product or packaging</strong> that will be commercially released under Rawous.</p></div>
            <button type="button" className="brand-notice-continue" onClick={dismiss} autoFocus>Got it. Explore Rawous <span aria-hidden="true">↗</span></button>
            <Link className="brand-notice-terms" href="/terms#product-design" onClick={dismiss}>Read the full brand notice <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <div className="brand-notice-bottom"><span>ALUMINIUM OUTSIDE. A FRESH CHAPTER WITHIN.</span><span>DROP → RAWOUS</span></div>
      </dialog>
    </>
  );
}
