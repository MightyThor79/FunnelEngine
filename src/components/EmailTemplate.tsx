import type { EmailTpl } from "../types/offer";
import { PrimaryCta } from "./PrimaryCta";
import { RiskCallout } from "./RiskCallout";

// Bodies are verbatim; a few leading markers get the dim/underline treatment
// from the accepted design without touching the stored strings.
function renderParagraph(p: string, key: number) {
  const dimPrefixes = ["SAMPLE:", "PLACEHOLDER how (not a forecast):", "SAMPLE proof"];
  for (const prefix of dimPrefixes) {
    if (p.startsWith(prefix)) {
      const dim = prefix === "SAMPLE proof" ? "SAMPLE" : prefix;
      return (
        <p key={key}>
          <span className="emailtpl__dim">{dim}</span>
          {p.slice(dim.length)}
        </p>
      );
    }
  }
  if (p.startsWith("Unsubscribe here")) {
    return (
      <p key={key}>
        <span className="emailtpl__unsub">Unsubscribe here</span>
        {p.slice("Unsubscribe here".length)}
      </p>
    );
  }
  return <p key={key}>{p}</p>;
}

export function EmailTemplate({ tpl, metaLabel }: { tpl: EmailTpl; metaLabel: string }) {
  return (
    <article className="emailtpl">
      <div className="emailtpl__meta">
        <span className="emailtpl__metalabel">{metaLabel}</span>
        <span className="emailtpl__sampletag">SAMPLE</span>
      </div>
      <div className="emailtpl__subjectblock">
        <div className="emailtpl__subjectlabel">Subject</div>
        <div className="emailtpl__subject">{tpl.subject}</div>
      </div>
      <div className="emailtpl__body">
        {tpl.body.split("\n\n").map((p, i) => renderParagraph(p, i))}
      </div>
      <div className="emailtpl__footer">
        <PrimaryCta size="sm" />
        <RiskCallout />
      </div>
    </article>
  );
}
