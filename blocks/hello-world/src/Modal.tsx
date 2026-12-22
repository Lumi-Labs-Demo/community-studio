import { useEffect, useRef, type ReactNode } from "react";
// Native modal focus containment, Escape and return focus to the opener.
export function Modal({
  children,
  label,
  close,
}: {
  children: ReactNode;
  label: string;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog className="overlay" ref={ref} aria-label={label} onCancel={close}>
      {children}
    </dialog>
  );
}
