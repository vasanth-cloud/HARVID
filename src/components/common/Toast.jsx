import React from 'react';
import { X } from 'lucide-react';

export default function Toast({ message, onClose }) {
  return (
    <div role="status" className="fixed z-50 bottom-22 inset-x-5 sm:left-auto sm:max-w-md">
      {message && (
        <div className="step-in flex items-center gap-3 bg-ink text-bg pl-5 pr-2 py-2">
          <p className="flex-1 font-medium leading-snug">{message}</p>
          <button type="button" onClick={onClose} aria-label="Dismiss" className="w-11 h-11 shrink-0 grid place-items-center">
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
