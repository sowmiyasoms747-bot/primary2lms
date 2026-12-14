import { useEffect, useRef } from 'react';
import { useModal } from '../state/modal';
import { playSound } from '../fx/sound';

/** The demo's interactive modal, as an accessible dialog (Esc / backdrop / buttons close it; focus is managed). */
export function AppModal() {
  const { open, title, body, close } = useModal();
  const confirmRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    confirmRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close();
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open, close]);

  const dismiss = () => {
    playSound('click');
    close();
  };

  return (
    <div
      className={`interactive-modal-backdrop${open ? ' active' : ''}`}
      id="lms-modal"
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-hidden={!open}
    >
      {open && (
        <div className="modal-card-box" role="dialog" aria-modal="true" aria-labelledby="modal-header-title" aria-describedby="modal-body-desc">
          <button type="button" className="modal-close-cross" aria-label="Close" onClick={dismiss}>
            ×
          </button>
          <h3 id="modal-header-title">{title}</h3>
          <div id="modal-body-desc" style={{ whiteSpace: 'pre-line' }}>
            {body}
          </div>
          <button type="button" ref={confirmRef} className="modal-confirm-btn" onClick={dismiss}>
            Awesome! 🚀
          </button>
        </div>
      )}
    </div>
  );
}
