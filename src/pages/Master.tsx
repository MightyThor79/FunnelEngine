import { HookSection } from "../sections/HookSection";
import { StorySection } from "../sections/StorySection";
import { OfferSection } from "../sections/OfferSection";

// One scroll: Hook + Story + Offer, shared sections.
export function MasterPage() {
  return (
    <main className="canvas">
      <HookSection variant="master" />
      <StorySection variant="master" />
      <OfferSection variant="master" />
    </main>
  );
}
