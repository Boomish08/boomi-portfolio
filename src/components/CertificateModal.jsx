// ============================================================
// FILE:     src/components/CertificateModal.jsx
// PURPOSE:  The certificate pop-up. Uses an accessible fixed overlay
//           (role="dialog" aria-modal="true") instead of native top-layer
//           showModal() so the custom desktop cursor remains visible on top.
// ============================================================
import { useEffect, useRef, useState } from "react";
import Icon from "./Icon.jsx";

// Shows the picture, or a clearly-labelled placeholder if it is missing.
function Preview({ cert }) {
  const [failed, setFailed] = useState(false);

  if (cert.image && !failed) {
    return <img src={cert.image} alt={`Certificate: ${cert.title}`} onError={() => setFailed(true)} />;
  }

  return (
    <div className="preview-placeholder">
      <Icon name="award" />
      <p>
        Certificate image placeholder.<br />
        Add the picture as <code>public{cert.image}</code>
      </p>
    </div>
  );
}

export default function CertificateModal({
  cert,
  currentIndex = -1,
  totalCount = 0,
  onPrev,
  onNext,
  onClose,
}) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!cert) return undefined;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cert, onPrev, onNext, onClose]);

  if (!cert) return null;

  // Rows of details: [label, value]. Rows with no value are skipped.
  const rows = [
    ["Category", cert.category],
    ["Program", cert.program],
    ["Conducted by", cert.conductedBy],
    ["Offered by", cert.offeredBy],
    ["Achievement", cert.achievement],
    ["Score", cert.score],
    ["NSQF Level", cert.nsqfLevel],
    ["Credential ID", cert.credentialId],
    ["Date", cert.date],
    ["Duration", cert.duration],
    ["Valid until", cert.validUntil],
  ].filter((row) => row[1]);

  return (
    <div
      className="cert-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certModalTitle"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="cert-modal">
        <button
          ref={closeBtnRef}
          type="button"
          className="modal-close"
          aria-label="Close certificate details"
          onClick={onClose}
        >
          <Icon name="close" />
        </button>

        <div className="modal-body">
          <div className="modal-preview">
            {/* key={cert.id} makes React start a fresh Preview for each certificate */}
            <Preview key={cert.id} cert={cert} />
          </div>
          <div className="modal-info">
            <p className="eyebrow">{cert.issuer}</p>
            <h3 id="certModalTitle">{cert.title}</h3>
            <dl className="modal-details">
              {rows.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {totalCount > 1 && (
              <div className="modal-nav" aria-label="Browse certificates">
                <button type="button" className="modal-nav-btn" onClick={onPrev}>
                  <Icon name="arrow" className="icon icon-sm icon-flip" /> Previous
                </button>
                <span className="modal-counter">{currentIndex + 1} / {totalCount}</span>
                <button type="button" className="modal-nav-btn" onClick={onNext}>
                  Next <Icon name="arrow" className="icon icon-sm" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
