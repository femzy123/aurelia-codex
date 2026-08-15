'use client';

import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';

type InquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

export function InquiryModal({ open, onClose }: InquiryModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="inquiry-dialog"
      aria-labelledby="inquiry-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className="inquiry-panel">
        <button className="dialog-close" type="button" aria-label="Close enquiry form" onClick={onClose}><X size={21} /></button>
        <p className="eyebrow">Private viewings</p>
        <h2 id="inquiry-title">Begin your<br /><em>Aurelia</em> enquiry.</h2>
        <p className="dialog-intro">Tell us a little about what you are looking for. Our sales team will be in touch privately.</p>
        <form onSubmit={(event) => { event.preventDefault(); onClose(); }}>
          <label>Full name<input required name="name" autoComplete="name" placeholder="Your full name" /></label>
          <div className="form-split">
            <label>Email<input required name="email" type="email" autoComplete="email" placeholder="you@email.com" /></label>
            <label>Phone<input required name="phone" type="tel" autoComplete="tel" placeholder="+234" /></label>
          </div>
          <label>Preferred residence
            <select name="residence" defaultValue="">
              <option value="" disabled>Select a residence</option>
              <option>Residence 01 — 4 bedrooms</option>
              <option>Residence 02 — 5 bedrooms</option>
              <option>Residence 03 — 4 bedrooms</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows={3} placeholder="How can we help?" /></label>
          <button className="button button-dark form-submit" type="submit">Request a private viewing <ArrowUpRight size={17} /></button>
        </form>
        <p className="form-note">By submitting this form, you agree to be contacted about Aurelia. This is a fictional demonstration property.</p>
      </div>
    </dialog>
  );
}
