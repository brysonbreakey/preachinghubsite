import { describe, expect, it } from "vitest";
import { playerWidth } from "../components/YouTubeEmbed";

describe("playerWidth", () => {
  it("enlarges only on sharp, wide screens, and only as far as 1080p needs", () => {
    expect(playerWidth(720, 2)).toBe(960);
    expect(playerWidth(1100, 2)).toBe(1100);
    expect(playerWidth(720, 1)).toBe(720);
    expect(playerWidth(343, 3)).toBe(343);
  });
});
