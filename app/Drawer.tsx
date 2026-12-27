import { useRef } from "react";
import { X } from "lucide-react";

export function Drawer({
  label,
  title,
  children,
}: {
  label: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="open-panel"
        aria-haspopup="dialog"
        onClick={() => ref.current?.showModal()}
      >
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label={title}
        onClick={(event) => {
          if (event.target === event.currentTarget) ref.current?.close();
        }}
      >
        <div className="drawer-body">
          <div className="drawer-head">
            <h3>{title}</h3>
            <button aria-label="Close" onClick={() => ref.current?.close()}>
              <X />
            </button>
          </div>
          {children}
        </div>
      </dialog>
    </>
  );
}
