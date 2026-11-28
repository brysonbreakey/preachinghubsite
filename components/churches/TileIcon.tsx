// The icon on each "What your church gets" tile. PreachingHub's own tile uses the brand mark.

import { PHMark } from "@/components/Logo";

const PATHS = {
  plan: ["M9 4h6v3H9z", "M9 5.5H6.5A1.5 1.5 0 0 0 5 7v12.500A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.500-1.500V7a1.500 1.500 0 0 0-1.500-1.500H15", "m8.500 14 2.500 2.500 4.500-5"],
  group: ["M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z", "M2.500 20a6.500 6.500 0 0 1 13 0", "M16 4.300a3.500 3.500 0 0 1 0 6.400", "M18 14.200a6.500 6.500 0 0 1 3.500 5.800"],
  feedback: ["M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z", "M5.500 11a6.500 6.500 0 0 0 13 0", "M12 17.500V21", "M8.500 21h7"],
  calendar: ["M5.500 5h13A1.500 1.500 0 0 1 20 6.500v13a1.500 1.500 0 0 1-1.500 1.500h-13A1.500 1.500 0 0 1 4 19.500v-13A1.500 1.500 0 0 1 5.500 5z", "M4 10h16", "M8.500 3v4", "M15.500 3v4"],
  library: ["M12 6.500C10 5 7 4.500 3.500 5v13.500c3.500-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500z", "M12 6.500V20"],
};

export type TileIconName = keyof typeof PATHS | "preachinghub";

export function TileIcon({ name }: { name: TileIconName }) {
  return (
    <span aria-hidden="true" className="flex h-12 w-12 items-center justify-center rounded-full bg-[#4F46E5] text-white">
      {name === "preachinghub" ? (
        <PHMark size={24} color="currentColor" />
      ) : (
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {PATHS[name].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      )}
    </span>
  );
}
