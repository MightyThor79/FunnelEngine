import { useOffer } from "../lib/FunnelData";

export function NextSteps() {
  const offer = useOffer();
  return (
    <div className="nextsteps">
      <div className="nextsteps__label">PLACEHOLDER — WHAT HAPPENS NEXT</div>
      <div className="nextsteps__rows">
        {offer.next_steps.map((step, i) => (
          <div className="nextsteps__row" key={step}>
            <span className="nextsteps__num">0{i + 1}</span>
            <span>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
