import { useOffer } from "../lib/FunnelData";

// Locked H1/sub. "Continue the story" appears only on Master and scrolls to
// the Story section; CSS scroll-behavior handles smooth vs reduced-motion.
export function Hero({ showContinue }: { showContinue: boolean }) {
  const offer = useOffer();
  const scrollToStory = () => {
    document.getElementById("story")?.scrollIntoView({ block: "start" });
  };
  return (
    <div className="hook__copy">
      <div className="microlabel hook__label">HOOK — 01</div>
      <h1 className="display-h1">{offer.promise_h1}</h1>
      <p className="hook__sub">{offer.promise_sub}</p>
      {showContinue && (
        <button type="button" className="hook__continue" onClick={scrollToStory}>
          Continue the story&nbsp;&nbsp;↓
        </button>
      )}
    </div>
  );
}
