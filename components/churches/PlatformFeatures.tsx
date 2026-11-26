"use client";

// The "see features" pop-up on the pricing cards: the same feature list the pricing and teams
// pages show, so it can't drift from the product.

import { useId, useRef } from "react";
import posthog from "posthog-js";
import { FeatureList } from "@/components/FeatureList";
import { PLAN_FEATURES } from "@/lib/planFeatures";

export function PlatformFeaturesLink({ partnership }: { partnership: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  return (
    <>
      <button
        type="button"
        onClick={() => {
          posthog.capture("churches_features_viewed", { partnership });
          dialogRef.current?.showModal();
        }}
        className="font-semibold text-[#4F46E5] underline underline-offset-2"
      >
        (see features)
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // A click on the backdrop lands on the dialog itself.
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/60"
      >
        <div className="p-6 sm:p-8">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-xl font-extrabold leading-tight text-slate-900">
              Every preacher gets the full PreachingHub Platform
            </h2>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close" className="-mt-2 h-10 w-10 shrink-0 rounded-full text-2xl leading-none text-slate-500 hover:bg-slate-100">
              ×
            </button>
          </div>
          <FeatureList features={[...PLAN_FEATURES, { name: "Shared Team Calendar", description: "Assign sermons to your team and share notes for feedback." }]} columns={2} />
        </div>
      </dialog>
    </>
  );
}
