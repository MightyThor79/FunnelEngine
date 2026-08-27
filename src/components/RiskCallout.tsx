import { useOffer } from "../lib/FunnelData";

export function RiskCallout() {
  return <p className="risk">{useOffer().risk}</p>;
}
