import React from 'react';

export default function Brand() {
  return (
    <a href="#hero" className="inline-flex items-center gap-3">
      <img src="/harvid-emblem-clean.png" alt="" className="h-9 w-auto" />
      <span className="text-2xl font-extrabold tracking-wide">
        HARVID<span className="ml-1 text-sm font-semibold tracking-normal text-accent">(India)</span>
      </span>
    </a>
  );
}
