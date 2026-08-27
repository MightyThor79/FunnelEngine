import { useState } from "react";
import { useOffer } from "../lib/FunnelData";

// Bodies arrive verbatim with a leading "SAMPLE:"; that prefix is dimmed.
function splitSample(body: string): [string | null, string] {
  const m = body.match(/^SAMPLE:\s*/);
  return m ? ["SAMPLE:", body.slice(m[0].length)] : [null, body];
}

export function HowDisclosure({ defaultOpen = false }: { defaultOpen?: boolean }) {
  const offer = useOffer();
  const [open, setOpen] = useState(defaultOpen);
  return (
    <details
      className="how"
      open={open}
      onToggle={(event) => setOpen(event.currentTarget.open)}
    >
      <summary
        className="how__toggle"
        aria-expanded={open}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setOpen((current) => !current);
          }
        }}
      >
        <span>How this works, exactly</span>
        <span className="how__glyph" aria-hidden="true">
          {open ? "▴" : "▾"}
        </span>
      </summary>
      {open && (
        <div className="how__rows">
          {offer.how.map((row) => {
            const [prefix, rest] = splitSample(row.body);
            return (
              <div className="how__row" key={row.key}>
                <span className="how__key">{row.label}</span>
                <span className="how__body">
                  {prefix && <span className="how__sample">{prefix} </span>}
                  {rest}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </details>
  );
}
