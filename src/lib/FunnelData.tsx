import { createContext, useContext, useState, type ReactNode } from "react";
import { campaign as sampleCampaign } from "../data/campaign";
import { sampleOffer } from "../data/sampleOffer";
import type { Campaign, Offer } from "../types/offer";
import { readJson, readText, STORAGE_KEYS } from "./storage";

type FunnelData = {
  offer: Offer;
  campaign: Campaign;
  leadEmail: string;
};

const sampleData: FunnelData = {
  offer: sampleOffer,
  campaign: sampleCampaign,
  leadEmail: "",
};

const FunnelDataContext = createContext<FunnelData>(sampleData);

export function FunnelDataProvider({ children }: { children: ReactNode }) {
  const [data] = useState<FunnelData>(() => ({
    offer: readJson(STORAGE_KEYS.offer, sampleOffer),
    campaign: readJson(STORAGE_KEYS.campaign, sampleCampaign),
    leadEmail: readText(STORAGE_KEYS.leadEmail),
  }));

  return <FunnelDataContext.Provider value={data}>{children}</FunnelDataContext.Provider>;
}

export function useOffer(): Offer {
  return useContext(FunnelDataContext).offer;
}

export function useCampaign(): Campaign {
  return useContext(FunnelDataContext).campaign;
}

export function useLeadEmail(): string {
  return useContext(FunnelDataContext).leadEmail;
}
