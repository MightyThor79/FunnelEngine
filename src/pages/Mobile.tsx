import { Wordmark } from "../components/Wordmark";
import { LangChip } from "../components/LangChip";
import { CampaignChip } from "../components/CampaignChip";
import { HookSection } from "../sections/HookSection";
import { StorySection } from "../sections/StorySection";
import { OfferSection } from "../sections/OfferSection";

// Master at phone width (~390px frame) so the mobile cut is inspectable on
// desktop. The frame is a size container; the cut comes from @container rules.
export function MobilePage() {
  return (
    <main className="mobilepage">
      <div className="phone canvas">
        <header className="pagehead shell">
          <div className="pagehead__left">
            <Wordmark />
          </div>
          <LangChip compact />
        </header>
        <div className="shell">
          <CampaignChip />
        </div>
        <HookSection variant="master" withHeader={false} />
        <StorySection variant="master" />
        <OfferSection variant="master" />
      </div>
    </main>
  );
}
