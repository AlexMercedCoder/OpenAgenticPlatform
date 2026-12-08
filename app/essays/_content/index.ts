import { bodyHtml as aiAndWaterUseBody, essayMeta as aiAndWaterUse } from './ai-and-water-use';
import { bodyHtml as ethicsOfAiMusicBody, essayMeta as ethicsOfAiMusic } from './ethics-of-ai-music';

export type { Essay, EssaySection } from './types';

/** Newest first. Each essay keeps its own canonical home in its module. */
export const essays = [
  { ...ethicsOfAiMusic, bodyHtml: ethicsOfAiMusicBody },
  { ...aiAndWaterUse, bodyHtml: aiAndWaterUseBody },
].sort((a, b) => (a.published < b.published ? 1 : -1));

export const essaysBySlug = new Map(essays.map((entry) => [entry.slug, entry]));
