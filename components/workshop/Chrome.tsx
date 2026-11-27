import Link from "next/link";
import { PHLogo } from "@/components/Logo";

// Ad landing pages: a logo and the legal links, nothing else to click away to.
export function WorkshopHeader() {
  return (
    <header className="flex justify-center px-5 py-5">
      <PHLogo height={30} />
    </header>
  );
}

export function WorkshopFooter() {
  return (
    <footer className="px-5 py-8 pb-24 text-center text-xs text-slate-500 sm:pb-8">
      © PreachingHub ·{" "}
      <Link href="/privacy" className="underline underline-offset-2">Privacy</Link> ·{" "}
      <Link href="/terms" className="underline underline-offset-2">Terms</Link>
    </footer>
  );
}
