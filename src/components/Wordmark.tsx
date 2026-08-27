import { useOffer } from "../lib/FunnelData";

export function Wordmark() {
  return <span className="wordmark">{useOffer().name || "Offer"}</span>;
}
