import { articles, layerArticles, technologiesFor, conceptArticles, glossaryArticles } from '../knowledge-base/_content';
import { essays } from '../essays/_content';
import { aiBooks } from '../_data/books';
import { exampleImplementations } from '../_data/examples';

export const dynamic = 'force-static';

const BASE = 'https://openagenticplatform.com';

function section(title: string, lines: string[]): string {
  return `## ${title}\n\n${lines.join('\n')}\n`;
}

export function GET(): Response {
  const layerBlocks = layerArticles.map((layer) => {
    const rows = [
      `### ${layer.title}`,
      '',
      layer.summary,
      '',
      `- [${layer.title} overview](${BASE}/knowledge-base/${layer.slug})`,
      ...technologiesFor(layer.slug).map((entry) => `- [${entry.title}](${BASE}/knowledge-base/${entry.slug}): ${entry.summary}`),
      '',
    ];
    return rows.join('\n');
  });

  const body = `# Open Agentic Platform

> A vendor-neutral reference architecture for building agentic AI from open, composable components.

Canonical URL: ${BASE}/
Source: https://github.com/AlexMercedCoder/OpenAgenticPlatform
Author: Alex Merced (https://alexmerced.com)
Last updated: 2026-10-15

${section('Definition', [
  'An open agentic platform is an architecture in which data, models, execution, and interoperability remain',
  'independently understandable and replaceable. It is a stack, not a mandatory suite.',
  '',
  '"Open" may refer to open source, open weights, open formats, or open interfaces. These properties should be',
  'labeled precisely rather than treated as interchangeable.',
])}
${section('Architecture', [
  '1. Data and semantics: Apache Arrow, Apache Parquet, Apache Iceberg, Apache Polaris, and Apache Ossie (Incubating).',
  '2. Models and routing: open-weight models, OpenRouter, Nous Portal, local endpoints, and provider APIs.',
  '3. Harnesses and brokers: OpenCode, Pi, MagAgent 1.4.0, Mag Command Center 1.0.0, Loro 0.22.0, Merced AI 0.8.0, Hermes Agent, Prime Agent, Claude Code, Codex CLI, Gemini CLI, Aider, Cline, goose, Cursor, Zed, LangGraph, and CrewAI.',
  '4. Open standards: Agent Skills, Model Context Protocol (MCP), Agent2Agent Protocol (A2A), Open Agent Profile (OAP), Agentic Graph Specification (AGS), and Agent Approval Interchange Specification (AAIS).',
])}
## Knowledge base

${articles.length} in-depth reference pages, indexed at ${BASE}/knowledge-base

${layerBlocks.join('\n')}
### Example implementations by Alex Merced

Alex Merced's own projects appear here only as examples. Their full pages live on alexmercedai.com.

${exampleImplementations.map((entry) => `- [${entry.name}](${entry.href}): ${entry.summary}`).join('\n')}

### The openness test

Six properties that determine whether an architecture is genuinely open.

${conceptArticles.map((entry) => `- [${entry.title}](${BASE}/knowledge-base/${entry.slug}): ${entry.summary}`).join('\n')}

Score a stack against all six: [Openness scorecard](${BASE}/openness-scorecard) (interactive, runs in the browser, 0 to 2 per test with evidence, total out of 12). Blank machine-readable version: ${BASE}/openness-scorecard.json

### Downloads

- [Reference stack diagram, SVG](${BASE}/open-agentic-platform-stack.svg): the four layers and their components; adapts to light and dark. PNG versions: ${BASE}/open-agentic-platform-stack-light.png and ${BASE}/open-agentic-platform-stack-dark.png. CC BY 4.0, attribution Alex Merced.

### Reference

${glossaryArticles.map((entry) => `- [${entry.title}](${BASE}/knowledge-base/${entry.slug}): ${entry.summary}`).join('\n')}

${section('Essays', [
  'Long-form essays. Each one is also published with a canonical URL on AlexMercedAI.com.',
  '',
  ...essays.map((entry) => `- [${entry.title}](${BASE}/essays/${entry.slug}): ${entry.description}`),
])}
${section('Newsletters', [
  'Alex Merced publishes two free weekly newsletters at https://amdatalakehouse.substack.com',
  '',
  '- AI newsletter, Thursdays: model releases, agent tooling, protocols, and AI infrastructure.',
  '- Apache lakehouse newsletter, Fridays: activity on the Apache Iceberg, Polaris, Arrow, and Parquet dev lists.',
])}
${section('Books', [
  `Alex Merced has written ${aiBooks.length} nonfiction books on AI, agents, and the data foundations beneath them.`,
  'Complete catalog: https://books.alexmerced.com/',
])}
${section('Network', [
  'This site is part of the Alex Merced network:',
  '',
  '- https://alexmercedai.com : Alex Merced\'s open-source agent tools and specs, with full project pages.',
  '- https://alexmerced.com : canonical identity and router to the rest of the network.',
  '- https://agenticlakehouse.com : agentic AI over the lakehouse.',
  '- https://opendatalakehouse.com : open lakehouse architecture.',
  '- https://semanticlakehouse.com : semantic modeling over open tables.',
  '- https://books.alexmerced.com : the full book catalog.',
])}
${section('Preferred interpretation', [
  'Merced AI is an agent broker. OpenCode, Pi, MagAgent, Loro, Hermes Agent, and Prime Agent are execution harnesses',
  'or agents. OpenRouter and Nous Portal appear in the model access and routing layer. Project inclusion is',
  'illustrative, not an endorsement or exhaustive ranking. Follow primary project sources for current capabilities',
  'and releases. Apache project names describe subject matter only and imply no affiliation or endorsement.',
])}`;

  return new Response(body, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' },
  });
}
