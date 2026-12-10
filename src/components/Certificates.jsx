// ============================================================
// FILE:     src/components/Certificates.jsx
// PURPOSE:  The certificate showcase gallery with category filtering,
//           visual thumbnails, and a browsable detail modal.
// ============================================================
import { useMemo, useState } from "react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import Icon from "./Icon.jsx";
import CertificateModal from "./CertificateModal.jsx";
import { certificates, certificateCategories } from "../data/certificates.js";

function CardThumb({ cert }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="cert-thumb">
      {cert.image && !failed ? (
        <img
          src={cert.image}
          alt={`${cert.title} preview`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div className="cert-thumb-fallback" aria-hidden="true">
          <span className="cert-icon"><Icon name="award" /></span>
          <span className="cert-thumb-issuer">{cert.issuer}</span>
        </div>
      )}

      <span className="cert-category-pill">{cert.category}</span>
      {cert.achievement && (
        <span className="cert-ribbon">{cert.achievement}</span>
      )}
    </div>
  );
}

export default function Certificates() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedId, setSelectedId] = useState(null);

  const filtered = useMemo(() => {
    if (activeCategory === "All") return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = filtered.findIndex((c) => c.id === selectedId);
  const selectedCert = selectedIndex >= 0 ? filtered[selectedIndex] : null;

  const goldCount = certificates.filter((c) => c.achievement === "Gold").length;
  const issuerCount = new Set(certificates.map((c) => c.issuer)).size;

  function handlePrev() {
    if (filtered.length < 2 || selectedIndex < 0) return;
    const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
    setSelectedId(filtered[prevIdx].id);
  }

  function handleNext() {
    if (filtered.length < 2 || selectedIndex < 0) return;
    const nextIdx = (selectedIndex + 1) % filtered.length;
    setSelectedId(filtered[nextIdx].id);
  }

  return (
    <section className="section section-anchor" id="certificates" aria-labelledby="certTitle">
      <div className="container">
        <SectionHead num="06" id="certTitle" title="Certificates" />

        <Reveal className="cert-showcase-bar">
          <div className="cert-summary">
            <p className="sub-note">
              {certificates.length} verified certificates earned across AI, Full-Stack MERN, Cloud &amp; UI/UX programs.
            </p>
            <div className="cert-stats" aria-label="Certificate highlights">
              <span className="cert-stat"><strong>{certificates.length}</strong> Credentials</span>
              <span className="cert-stat"><strong>{goldCount}</strong> Gold Honours</span>
              <span className="cert-stat"><strong>{issuerCount}</strong> Institutions</span>
            </div>
          </div>

          <div className="cert-filters" role="tablist" aria-label="Filter certificates by category">
            {certificateCategories.map((cat) => {
              const count = cat === "All"
                ? certificates.length
                : certificates.filter((c) => c.category === cat).length;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`cert-filter-btn ${isActive ? "active" : ""}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <span className="cert-filter-count">{count}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="cert-grid">
          {filtered.map((c, index) => {
            const when = c.date ? c.date : c.duration;
            return (
              <Reveal as="article" key={c.id} index={index % 4} className="card cert-card">
                <CardThumb cert={c} />

                <div className="cert-body">
                  <p className="cert-issuer">{c.issuer}</p>
                  <h3>{c.title}</h3>

                  <div className="cert-meta-row">
                    <span className="cert-date">{when}</span>
                    {c.credentialId && (
                      <span className="cert-id" title="Credential ID">ID: {c.credentialId}</span>
                    )}
                  </div>

                  {(c.achievement || c.score || c.validUntil || c.program) && (
                    <div className="cert-badges">
                      {c.achievement && <span className="badge badge-gold">{c.achievement}</span>}
                      {c.score && <span className="badge">Score {c.score}</span>}
                      {c.program && <span className="badge badge-soft">{c.program}</span>}
                      {c.validUntil && <span className="badge">Valid until {c.validUntil}</span>}
                    </div>
                  )}

                  <button type="button" className="cert-btn" onClick={() => setSelectedId(c.id)}>
                    View Certificate <Icon name="arrow" className="icon icon-sm" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <CertificateModal
        cert={selectedCert}
        currentIndex={selectedIndex}
        totalCount={filtered.length}
        onPrev={handlePrev}
        onNext={handleNext}
        onClose={() => setSelectedId(null)}
      />
    </section>
  );
}
