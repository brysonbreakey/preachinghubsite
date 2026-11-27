"use client";

import { useEffect } from "react";
import { fireWorkshopLead } from "@/lib/workshop";

export function MetaWorkshopLead() {
  useEffect(() => {
    const fbq = (window as unknown as { fbq?: (...args: unknown[]) => void }).fbq;
    fireWorkshopLead(window.sessionStorage, fbq as never);
  }, []);
  return null;
}
