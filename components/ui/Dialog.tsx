"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Icon } from "./Icon";

export function Dialog({ open, onClose, label, children, wide = false }: { open: boolean; onClose: () => void; label: string; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) { d.showModal(); document.body.style.overflow = "hidden"; }
    if (!open && d.open) d.close();
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={() => { document.body.style.overflow = ""; onClose(); }}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      className={`m-auto w-[calc(100%-1.5rem)] ${wide ? "max-w-3xl" : "max-w-xl"} max-h-[92vh] overflow-y-auto rounded-sm bg-white p-0 text-ink shadow-lift`}
    >
      {open && (
        <div className="relative">
          <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 z-10 grid size-10 place-items-center bg-white text-navy-900 shadow-soft transition hover:bg-teal-50">
            <Icon name="close" />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
