"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import EvaluationPopup from "@/components/EvaluationPopup";
import BlackFridayPopup from "@/components/BlackFridayPopup";
import { isBlackFridayNow } from "@/lib/blackFriday";

// One site-wide popup at a time. During the Black Friday window it replaces the free sermon
// evaluation popup; before and after, the evaluation popup is back.
export default function SitePopup() {
  const [bf, setBf] = useState<boolean | null>(null);
  const pathname = usePathname();
  useEffect(() => setBf(isBlackFridayNow()), []);
  // No individual-offer popups on the church pages (they sell something else to a pastor) or on
  // the video pages, which are for watching.
  if (bf === null || pathname === "/churches" || pathname.startsWith("/workshop") || pathname.startsWith("/watch/")) return null;
  return bf ? <BlackFridayPopup /> : <EvaluationPopup />;
}
