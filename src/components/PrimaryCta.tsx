import { useState } from "react";
import { createPortal } from "react-dom";
import { useOffer } from "../lib/FunnelData";

function getCtaUrl(url: string | undefined): string | null {
  const value = url?.trim();
  if (!value || value === "{OFFER_CTA_URL}") return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? value : null;
  } catch {
    return null;
  }
}

type Props = { size?: "lg" | "sm"; wide?: boolean };

// Gold primary. With no real URL configured it stays gold, never navigates,
// never invents a broker URL — it explains itself instead.
export function PrimaryCta({ size = "lg", wide = false }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const cta = useOffer().primary_cta;
  const ctaUrl = getCtaUrl(cta.url);
  const cls =
    "btn-gold" +
    (size === "sm" ? " btn-gold--sm" : "") +
    (wide ? " btn-gold--wide" : "");
  const label = (
    <>
      {cta.label}&nbsp;&nbsp;↗
    </>
  );

  if (ctaUrl) {
    return (
      <a className={cls} href={ctaUrl} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  }

  return (
    <>
      <button
        type="button"
        className={cls}
        onClick={() => setModalOpen(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setModalOpen(true);
          }
        }}
      >
        {label}
      </button>
      {modalOpen &&
        createPortal(
          <div className="ctamodal" onClick={() => setModalOpen(false)}>
            <div
              className="ctamodal__box"
              role="dialog"
              aria-modal="true"
              aria-label="CTA URL not set"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="ctamodal__title">CTA URL not set</h3>
              <p className="ctamodal__body">
                primary_cta.url is still{" "}
                <span className="ctamodal__code">{"{OFFER_CTA_URL}"}</span>. Set a
                real URL in the admin config. This prototype never opens a broker
                site.
              </p>
              <button
                type="button"
                className="ctamodal__close"
                onClick={() => setModalOpen(false)}
              >
                Close
              </button>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
