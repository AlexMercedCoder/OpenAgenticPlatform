/**
 * Shared shape for the long-form essays. Each essay lives in its own module and
 * exports `essayMeta` plus the body HTML for that essay.
 */

export type EssaySection = { id: string; label: string };

export type Essay = {
  slug: string;
  title: string;
  description: string;
  standfirst: string;
  kicker: string;
  /** ISO date the essay was published. */
  published: string;
  /**
   * The canonical home for the essay. Set this when the piece was first published
   * somewhere else (for example AlexMercedMusic.com): the page then points its
   * canonical tag at that URL and shows an "originally published at" note up top.
   * Leave it unset when this site is the original.
   */
  canonical?: string;
  keywords: string[];
  sections: EssaySection[];
  wordCount: number;
};
