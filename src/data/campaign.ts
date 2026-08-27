import type { Campaign } from "../types/offer";
import { sampleOffer } from "./sampleOffer";

export const campaign: Campaign = {
  id: "week1-gold-copy",
  name: "week-1 gold copy",
  status: "draft",
  emails: sampleOffer.emails,
};
