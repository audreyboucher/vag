import { useEffect, useRef, type ReactNode } from 'react';
import CloseIcon from '@mui/icons-material/Close';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
}

export function Dialog({ open, onClose, label, children }: Readonly<DialogProps>) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;

    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      className="group fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-clip bg-transparent p-0 text-text transition-[display,overlay] duration-300 transition-discrete backdrop:bg-black/60 lg:hidden"
    >
      <div className="flex h-full">
        <button
          onClick={onClose}
          aria-label="Fermer le menu"
          tabIndex={-1}
          className="flex-1 cursor-default"
        />
        <div className="flex h-full w-72 max-w-[85vw] flex-col gap-6 bg-header p-5 shadow-main translate-x-full group-open:translate-x-0 starting:group-open:translate-x-full transition-transform duration-300 ease-out">
          <button
            onClick={onClose}
            aria-label="Fermer le menu"
            className="cursor-pointer self-end"
          >
            <CloseIcon />
          </button>
          {children}
        </div>
      </div>
    </dialog>
  );
}
