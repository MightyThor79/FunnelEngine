import { useOffer } from "../lib/FunnelData";
import type { ProofItem } from "../types/offer";

export function ProofSlot({ item }: { item: ProofItem }) {
  return (
    <div className="proofslot">
      <div className="proofslot__title">{item.title}</div>
      <p className="proofslot__body">{item.body}</p>
    </div>
  );
}

export function ProofBlock() {
  const offer = useOffer();
  return (
    <section className="proof">
      <div className="microlabel">PROOF</div>
      <div className="proof__grid">
        {offer.proof.map((item) => (
          <ProofSlot key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
