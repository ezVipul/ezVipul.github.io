import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

interface ShortcutsModalProps {
  onClose: () => void;
}

const SHORTCUTS = [
  { key: 'Ctrl + K', desc: 'Open quick search' },
  { key: 'M', desc: 'Toggle Career Trajectory / Overview' },
  { key: 'C', desc: 'Copy email address' },
  { key: '1 – 5', desc: 'Jump to Projects, Certificates, About, Education, Contact' },
  { key: '?', desc: 'Open this shortcuts sheet' },
  { key: '← / →', desc: 'Cycle inside project or certificate preview' },
  { key: 'Esc', desc: 'Close any open modal or menu' },
];

export function ShortcutsModal({ onClose }: ShortcutsModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [onClose]);

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="modal-panel shortcuts-panel" role="dialog" aria-modal="true" aria-labelledby="shortcuts-title">
        <div className="modal-topbar">
          <span id="shortcuts-title" className="font-mono-meta" style={{ color: 'var(--accent)' }}>
            Keyboard Shortcuts
          </span>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose}>
            <span>Close</span>
            <CloseIcon size={13} />
          </button>
        </div>

        <div className="modal-content" style={{ gap: '0.65rem' }}>
          {SHORTCUTS.map((item) => (
            <div key={item.key} className="shortcut-row">
              <span className="shortcut-desc">{item.desc}</span>
              <kbd className="shortcut-kbd">{item.key}</kbd>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
