export type Cta = { label: string; url?: string; type?: "link" | "email" };

export type EmailTpl = { subject: string; body: string };

export type ProofItem = { kind: "sample"; title: string; body: string };

export type HowRow = { key: string; label: string; body: string };

export type Offer = {
  name: string;
  promise_h1: string;
  promise_sub: string;
  audience: string;
  mechanism: [string, string, string];
  proof: ProofItem[];
  risk: string;
  primary_cta: Cta;
  secondary_cta: Cta;
  geos_block: string;
  how: HowRow[];
  next_steps: [string, string, string];
  emails: [EmailTpl, EmailTpl, EmailTpl];
};

export type Campaign = {
  id: string;
  name: string;
  status: "draft";
  emails: Offer["emails"];
};
