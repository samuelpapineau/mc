// Every ad on the site is defined here. To move an ad, change where <AdSlot name="..." />
// is placed in a page. To turn one off, set enabled: false. Slot IDs come from AdSense > Ads > By ad unit.
export interface AdSlotConfig {
  enabled: boolean;
  slot: string;   // AdSense ad unit ID
  format: string; // "auto" is responsive
}

export const adSlots: Record<string, AdSlotConfig> = {
  top:          { enabled: true, slot: "0000000001", format: "auto" },  // under the page intro
  afterResults: { enabled: true, slot: "0000000002", format: "auto" },  // below the anvil steps
  content:      { enabled: true, slot: "0000000003", format: "auto" },  // inside the guide text
};
