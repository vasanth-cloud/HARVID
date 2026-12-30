import React, { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import EnquiryForm from './EnquiryForm';

export default function Modal({ isOpen, onClose, onShowToast }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      aria-labelledby="enquiry-title"
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto bg-surface text-ink"
    >
      <div className="p-6 sm:p-9">
        <div className="flex items-start justify-between gap-4 mb-7">
          <h2 id="enquiry-title" className="text-2xl sm:text-3xl font-bold tracking-tight">Start a project</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="-mt-1 -mr-2 w-11 h-11 shrink-0 grid place-items-center text-muted hover:text-ink"
          >
            <X className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
        <EnquiryForm onSent={(message) => { onClose(); onShowToast(message); }} />
      </div>
    </dialog>
  );
}
