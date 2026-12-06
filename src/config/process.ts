/**
 * "How I work" section content.
 * PLACEHOLDER copy: rewrite phases and pipeline steps in your own words.
 * Keep pipeline tool names short (one or two words) so the chain stays on one line on desktop.
 */
export interface Phase {
  title: string;
  description: string;
  outputs: readonly string[];
}

export interface PipelineStep {
  label: string;
  tool: string;
}

export const workProcess = {
  intro:
    'A repeatable way of working, from understanding the problem to shipping the front-end myself.',

  phases: [
    {
      title: 'Discover',
      description:
        'Understand how things work today, what is actually broken, and what success looks like for users and the business.',
      outputs: ['Interviews', 'Audits', 'Problem framing'],
    },
    {
      title: 'Define',
      description:
        'Turn findings into a clear direction: flows, structure and rough prototypes, tested early with real users.',
      outputs: ['Journey maps', 'Flows', 'Prototypes'],
    },
    {
      title: 'Design',
      description:
        'High-fidelity UI built on a shared system, with motion, states and accessibility considered from the start.',
      outputs: ['UI', 'Design system', 'Specs'],
    },
    {
      title: 'Build & ship',
      description:
        'Implement the front-end, review it in the browser, measure what happens after launch, then iterate.',
      outputs: ['Front-end code', 'QA', 'Metrics'],
    },
  ] satisfies Phase[],

  pipelineLabel: 'Design → code',
  pipelineIntro: 'How a design becomes a shipped interface, without losing anything in hand-off.',

  pipeline: [
    { label: 'Design', tool: 'Figma' },
    { label: 'Tokens', tool: 'Variables' },
    { label: 'Components', tool: 'UI library' },
    { label: 'Code', tool: 'TypeScript' },
    { label: 'Shipped', tool: 'Netlify' },
  ] satisfies PipelineStep[],
};
