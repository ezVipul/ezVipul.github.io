import { useEffect, useRef, useState } from 'react';
import type { Certificate } from '../data/portfolio';
import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, CheckIcon, CloseIcon, CopyIcon } from './Icons';

interface CertificateModalProps {
  certificate: Certificate;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onNotify: (msg: string) => void;
}

export function CertificateModal({
  certificate,
  onClose,
  onPrev,
  onNext,
  onNotify,
}: CertificateModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [copiedId, setCopiedId] = useState(false);

  const isPdf = certificate.fileUrl.toLowerCase().endsWith('.pdf');

  useEffect(() => {
    setCopiedId(false);
  }, [certificate.id]);

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onPrev();
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        onNext();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [onClose, onPrev, onNext]);

  const copyCredentialId = async () => {
    if (!certificate.credentialId) return;
    try {
      await navigator.clipboard.writeText(certificate.credentialId);
      setCopiedId(true);
      onNotify(`Copied ID: ${certificate.credentialId}`);
      window.setTimeout(() => setCopiedId(false), 2000);
    } catch {
      onNotify(`ID: ${certificate.credentialId}`);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel cert-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-modal-title"
      >
        <div className="modal-topbar">
          <span className="font-mono-meta" style={{ color: 'var(--accent)' }}>
            {certificate.category} Certificate
          </span>
          <button ref={closeRef} type="button" className="modal-close" onClick={onClose}>
            <span>Close</span>
            <CloseIcon size={13} />
          </button>
        </div>

        <div className="modal-content">
          <div className="cert-modal-head">
            <div>
              <h2 id="cert-modal-title" className="modal-title" style={{ marginTop: 0 }}>
                {certificate.title}
              </h2>
              <p className="cert-issuer" style={{ marginTop: '0.35rem' }}>
                {certificate.issuer}
                {certificate.team ? ` · ${certificate.team}` : ''}
                {certificate.date ? ` · ${certificate.date}` : ''}
              </p>
            </div>

            <div className="cert-modal-actions">
              {certificate.credentialId && (
                <button type="button" className="btn btn-ghost" onClick={copyCredentialId}>
                  {copiedId ? <CheckIcon size={13} /> : <CopyIcon size={13} />}
                  <span>{copiedId ? 'ID Copied' : 'Copy ID'}</span>
                </button>
              )}
              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cta"
              >
                Open Original
                <ArrowUpRightIcon size={13} />
              </a>
            </div>
          </div>

          <div className="cert-preview-frame">
            {isPdf ? (
              <iframe
                src={certificate.fileUrl}
                title={`Preview of ${certificate.title}`}
                className="cert-preview-pdf"
              />
            ) : (
              <img
                src={certificate.fileUrl}
                alt={certificate.title}
                className="cert-preview-img"
              />
            )}
          </div>

          <nav className="modal-footer-nav" aria-label="Navigate certificates">
            <button type="button" className="modal-nav-btn" onClick={onPrev}>
              <ArrowLeftIcon size={13} />
              <span>Previous</span>
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext}>
              <span>Next</span>
              <ArrowRightIcon size={13} />
            </button>
          </nav>
        </div>
      </div>
    </div>
  );
}
