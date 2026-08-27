import { EmailTemplate } from "../components/EmailTemplate";
import { useCampaign } from "../lib/FunnelData";

const META_LABELS = [
  "EMAIL 1 — WHAT THIS IS",
  "EMAIL 2 — HOW IT WORKS / WHAT IT IS NOT",
  "EMAIL 3 — DECISION",
] as const;

export function EmailsPage() {
  const campaign = useCampaign();
  return (
    <main className="canvas">
      <div className="emails">
        <div className="emails__inner">
          <div className="microlabel">THE 3 EMAILS — SAMPLE</div>
          <p className="emails__intro">
            EN bodies, sent after “Send me the 3 emails”. FI later. No scarcity.
          </p>
          <div className="emails__list">
            {campaign.emails.map((tpl, i) => (
              <EmailTemplate key={tpl.subject} tpl={tpl} metaLabel={META_LABELS[i]} />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
