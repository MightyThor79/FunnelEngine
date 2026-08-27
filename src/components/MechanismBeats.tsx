import { useOffer } from "../lib/FunnelData";

const TITLES = ["Gold", "Copy", "In your name"] as const;

export function MechanismBeats() {
  const offer = useOffer();
  return (
    <div className="beats">
      {offer.mechanism.map((body, i) => (
        <div className="beats__item" key={TITLES[i]}>
          <div className="beats__num">0{i + 1}</div>
          <h3 className="beats__title">{TITLES[i]}</h3>
          <p className="beats__body">{body}</p>
        </div>
      ))}
    </div>
  );
}
