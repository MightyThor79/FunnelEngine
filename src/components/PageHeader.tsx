import { Wordmark } from "./Wordmark";
import { CampaignChip } from "./CampaignChip";
import { LangChip } from "./LangChip";

export function PageHeader() {
  return (
    <header className="pagehead shell">
      <div className="pagehead__left">
        <Wordmark />
        <CampaignChip />
      </div>
      <LangChip />
    </header>
  );
}
