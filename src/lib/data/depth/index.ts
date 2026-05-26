import type { EraDepth, EraSlug } from "@/lib/types";
import { eraDepthPart1, artworkAnalyses } from "./part1";
import { eraDepthPart2 } from "./part2";
import { eraDepthPart3 } from "./part3";

export { artworkAnalyses };

const mergedDepth: Record<EraSlug, EraDepth> = {
  ...eraDepthPart1,
  ...eraDepthPart2,
  ...eraDepthPart3,
} as Record<EraSlug, EraDepth>;

export function getEraDepth(slug: EraSlug): EraDepth {
  return mergedDepth[slug];
}

export function mergeArtworkAnalysis<T extends { id: string }>(
  artworks: T[]
): (T & { deepAnalysis?: (typeof artworkAnalyses)[string] })[] {
  return artworks.map((work) => ({
    ...work,
    deepAnalysis: artworkAnalyses[work.id],
  }));
}
