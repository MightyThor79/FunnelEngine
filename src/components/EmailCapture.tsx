import { useId, useRef, useState } from "react";
import { useLeadEmail, useOffer } from "../lib/FunnelData";
import { saveLeadEmail } from "../lib/storage";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function EmailCapture() {
  const offer = useOffer();
  const storedLeadEmail = useLeadEmail();
  const [value, setValue] = useState(storedLeadEmail);
  const [state, setState] = useState<"idle" | "error" | "success">("idle");
  const inputRef = useRef<HTMLInputElement>(null);
  const uid = useId();
  const inputId = `${uid}-email`;
  const errorId = `${uid}-error`;
  const consentId = `${uid}-consent`;

  if (state === "success") {
    return (
      <div className="capture">
        <p className="capture__ok" role="status">
          Check your inbox. Three short emails.
        </p>
        <span className="capture__consent">
          We will send 3 emails about this offer. Unsubscribe in each.
        </span>
      </div>
    );
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const email = value.trim();
    if (EMAIL_RE.test(email)) {
      saveLeadEmail(email);
      setState("success");
    } else {
      setState("error");
      inputRef.current?.focus();
    }
  };

  return (
    <form className="capture" onSubmit={submit} noValidate>
      <label className="sr-only" htmlFor={inputId}>
        Email address
      </label>
      <div className="capture__row">
        <input
          ref={inputRef}
          id={inputId}
          className="capture__input"
          type="email"
          value={value}
          placeholder="Email address"
          aria-invalid={state === "error"}
          aria-describedby={state === "error" ? `${errorId} ${consentId}` : consentId}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
          onChange={(e) => {
            setValue(e.target.value);
            setState("idle");
          }}
        />
        <button
          type="submit"
          className="btn-secondary"
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }
          }}
        >
          {offer.secondary_cta.label}
        </button>
      </div>
      {state === "error" && (
        <span className="capture__err" id={errorId} role="alert">
          That email looks off.
        </span>
      )}
      <span className="capture__consent" id={consentId}>
        We will send 3 emails about this offer. Unsubscribe in each.
      </span>
    </form>
  );
}
