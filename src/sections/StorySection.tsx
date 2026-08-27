import { useOffer } from "../lib/FunnelData";
import { MechanismBeats } from "../components/MechanismBeats";
import { WindowStill } from "../components/WindowStill";
import { ProofBlock } from "../components/ProofSlot";
import { HowDisclosure } from "../components/HowDisclosure";
import { PrimaryCta } from "../components/PrimaryCta";
import { RiskCallout } from "../components/RiskCallout";

export function StorySection({ variant }: { variant: "master" | "solo" }) {
  const offer = useOffer();
  const solo = variant === "solo";
  const Heading = solo ? "h1" : "h2";
  return (
    <section className={"story" + (solo ? " story--solo" : "")} id="story">
      <div className="story__inner shell">
        <div className="microlabel story__label">STORY — 02</div>
        <Heading className="story__h2">{offer.promise_sub}</Heading>
        <MechanismBeats />
        <div className="story__windows">
          <WindowStill
            index="02"
            title="LOBBY GLASS AT DUSK"
            caption="SAMPLE — The lobby, not the trading floor."
            body="You are not sitting in a booth clicking gold. Copy means the book moves in an account that already has a name on it. That name is yours, or it is not this offer."
            scene="lobby"
            par={0.05}
          />
          <WindowStill
            index="03"
            title="PAPER IN YOUR NAME"
            caption="SAMPLE — Paper first, terminal later."
            body="The serious part is the account paperwork, not a chart. If the paper is not in your name, stop. If it is, you can still lose the money."
            scene="paper"
            par={0.08}
            sheen={false}
          />
        </div>
        <ProofBlock />
        <HowDisclosure defaultOpen={solo} />
        {solo && (
          <div className="story__cta">
            <PrimaryCta />
            <RiskCallout />
          </div>
        )}
      </div>
    </section>
  );
}
