import { useOffer } from "../lib/FunnelData";
import { PrimaryCta } from "../components/PrimaryCta";
import { RiskCallout } from "../components/RiskCallout";
import { EmailCapture } from "../components/EmailCapture";
import { NextSteps } from "../components/NextSteps";
import { ProofBlock } from "../components/ProofSlot";
import { HowDisclosure } from "../components/HowDisclosure";

export function OfferSection({ variant }: { variant: "master" | "solo" }) {
  const offer = useOffer();
  const solo = variant === "solo";
  const Heading = solo ? "h1" : "h2";
  return (
    <section className={"offer" + (solo ? " offer--solo" : "")} id="offer">
      <div className="offer__inner shell">
        <div className="microlabel offer__label">{solo ? "OFFER" : "OFFER — 03"}</div>
        <Heading className="offer__h2">{offer.promise_h1}</Heading>
        {solo && <p className="offer__sub">{offer.promise_sub}</p>}
        <div className="offer__stack">
          <PrimaryCta wide />
          <RiskCallout />
          <div className="offer__divider" aria-hidden="true" />
          <EmailCapture />
          <NextSteps />
        </div>
        {solo && (
          <>
            <div className="offer__proofhow">
              <ProofBlock />
              <HowDisclosure defaultOpen />
            </div>
            <div className="offer__beatsrow" aria-hidden="true">
              <span>01 GOLD</span>
              <span>02 COPY</span>
              <span>03 IN YOUR NAME</span>
            </div>
            <footer className="offer__footer">
              <PrimaryCta />
              <RiskCallout />
            </footer>
          </>
        )}
      </div>
    </section>
  );
}
