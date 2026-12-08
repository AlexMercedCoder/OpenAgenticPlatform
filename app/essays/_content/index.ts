import { bodyHtml as aiAndWaterUseBody, essayMeta as aiAndWaterUse } from './ai-and-water-use';

export type { Essay, EssaySection } from './ai-and-water-use';

export const essays = [{ ...aiAndWaterUse, bodyHtml: aiAndWaterUseBody }];

export const essaysBySlug = new Map(essays.map((entry) => [entry.slug, entry]));
