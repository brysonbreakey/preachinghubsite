// The /workshop funnel: ad → opt-in (/workshop) → video and booking (/workshop/watch).

/** The unlisted YouTube video's id (the part after "v=" or "youtu.be/"). Empty shows a placeholder. */
export const WORKSHOP_YOUTUBE_ID = "";

/** Same pixel as /checklist. */
export const META_PIXEL_ID = "1749227409631509";

/** What someone entered at opt-in, kept in their own browser so booking doesn't ask again. */
export const REMEMBERED_LEAD_KEY = "ph_workshop_lead";
export const REMEMBERED_FIELDS = ["firstName", "lastName", "email", "phone", "churchName", "role", "preachers"] as const;
export type RememberedLead = Partial<Record<(typeof REMEMBERED_FIELDS)[number], string>>;

/** One-time flag: the opt-in sets it for qualified signups, the video page fires Meta's Lead once. */
export const WORKSHOP_LEAD_FLAG = "ph_workshop_meta_lead";

export function saveRememberedLead(storage: Pick<Storage, "setItem">, values: Record<string, string>): void {
  try {
    storage.setItem(REMEMBERED_LEAD_KEY, JSON.stringify(Object.fromEntries(REMEMBERED_FIELDS.map((k) => [k, values[k] ?? ""]))));
  } catch {
    // storage blocked: booking just asks for everything
  }
}

export function readRememberedLead(storage: Pick<Storage, "getItem">): RememberedLead {
  try {
    const saved = JSON.parse(storage.getItem(REMEMBERED_LEAD_KEY) ?? "null");
    if (!saved || typeof saved !== "object") return {};
    return Object.fromEntries(REMEMBERED_FIELDS.flatMap((k) => (typeof saved[k] === "string" && saved[k] ? [[k, saved[k]]] : [])));
  } catch {
    return {};
  }
}

type Flags = Pick<Storage, "getItem" | "setItem" | "removeItem">;
type Fbq = (command: string, event: string, params?: Record<string, unknown>) => void;

export function fireWorkshopLead(storage: Flags, fbq: Fbq | undefined): boolean {
  try {
    if (storage.getItem(WORKSHOP_LEAD_FLAG) !== "1") return false;
    storage.removeItem(WORKSHOP_LEAD_FLAG);
  } catch {
    return false;
  }
  if (typeof fbq !== "function") return false;
  // No personal information in the parameters.
  fbq("track", "Lead", { content_name: "Church Workshop", content_category: "church_leader" });
  return true;
}

/** What the video delivers: listed on the opt-in page and under the video. */
export const WORKSHOP_DISCOVER = [
  "Build a preaching team you can trust without compromising the quality of your pulpit.",
  "Identify who has preaching potential and know when they're ready for greater responsibility.",
  "Develop more preachers without adding hours of coaching and sermon review to your already busy week.",
  "Take a Sunday off with confidence, knowing your congregation is in capable hands.",
  "Establish a shared preparation process that maintains your church's DNA without requiring you to micromanage every sermon.",
  "Create a repeatable system that develops better preachers without everything depending on you.",
];
