import { useCampaign } from "../lib/FunnelData";

export function CampaignChip() {
  const campaign = useCampaign();
  return (
    <span className="chip">
      Campaign: {campaign.name} ({campaign.status})
    </span>
  );
}
