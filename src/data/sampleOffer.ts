import type { Offer } from "../types/offer";

// SAMPLE data — gold copy for week 1. The engine is reusable; only this file
// carries the offer-specific strings. Copy is locked per the fill spec.
export const sampleOffer: Offer = {
  name: "",
  promise_h1: "Follow gold without sitting on the charts.",
  promise_sub:
    "Trades copy into an account in your name. Not a salary. You can still lose the money.",
  audience:
    "SAMPLE — people who want gold exposure without a day-job at the charts.",
  mechanism: [
    "You follow gold, not a day-job at charts.",
    "Your account mirrors trades. You do not click each trade.",
    "Money sits at a broker in an account you own.",
  ],
  proof: [
    {
      kind: "sample",
      title: "SAMPLE ledger excerpt",
      body: "Placeholder: a one-line copy log (instrument, time). Not a result. Not yours yet.",
    },
    {
      kind: "sample",
      title: "SAMPLE withdrawal note",
      body: "Placeholder: broker payout is in the account holder name. We do not hold funds.",
    },
    {
      kind: "sample",
      title: "SAMPLE honesty card",
      body: "Real proof pack not attached. These cards are layout only.",
    },
  ],
  risk: "You can lose money. This is not pay. Not guaranteed.",
  primary_cta: { label: "Open account", url: "{OFFER_CTA_URL}", type: "link" },
  secondary_cta: { label: "Send me the 3 emails", type: "email" },
  geos_block: "SAMPLE — geo availability not set.",
  how: [
    {
      key: "mt5",
      label: "MT5",
      body: "SAMPLE: copy runs on MetaTrader 5. Not shown as a skill you must learn on day one.",
    },
    {
      key: "copyx",
      label: "CopyX",
      body: "SAMPLE: copy layer that attaches the gold book to your account.",
    },
    {
      key: "tag-markets",
      label: "Tag Markets",
      body: "SAMPLE: broker. Account and money sit there, in your name. Affiliate is not the broker.",
    },
    {
      key: "leverage",
      label: "Leverage",
      body: "SAMPLE: 1x vs amplified promo. Amplification also amplifies drawdown. Not a return forecast. Confirm vs IB terms.",
    },
    {
      key: "fee",
      label: "Fee",
      body: "SAMPLE: performance fee on net new profit, high-water mark. Exact percent is placeholder until IB terms. Not a pitch.",
    },
  ],
  next_steps: [
    "Open — leave this site to the broker (URL not set).",
    "KYC — they identify you. We do not.",
    "Copy attaches — gold book mirrors into that account. You can still lose.",
  ],
  emails: [
    {
      subject: "Gold copies into an account in your name",
      body: "This is not a salary. It is not pay.\n\nGold trades can copy into a brokerage account that is already in your name. You do not sit on the charts. You also do not get a wage for waiting.\n\nSAMPLE: we will add real proof when we have a pack we can show. Until then, treat every ledger on the site as layout.\n\nIf you open an account, the money is at a broker, not with us. You can lose it.",
    },
    {
      subject: "Copy is not a salary",
      body: "Copy means your account mirrors a gold book. You do not click each trade. The account still belongs to you. Losses belong to you too.\n\nPLACEHOLDER how (not a forecast): MT5 is the terminal. CopyX attaches the book. Tag Markets is the broker. Leverage can be 1x or amplified; amplified drawdown is larger. A performance fee may apply on net new profit.\n\nNone of that is income without risk. None of that is guaranteed.",
    },
    {
      subject: "Open an account, or don't",
      body: "The promise is still the same: follow gold without sitting on the charts. Trades copy into an account in your name. Not a salary.\n\nSAMPLE proof on the site is layout. If that is not enough, do not open anything.\n\nIf you do: open at the broker, finish their KYC, attach copy. Or close this email.\n\nUnsubscribe here. We only planned three messages.",
    },
  ],
};
