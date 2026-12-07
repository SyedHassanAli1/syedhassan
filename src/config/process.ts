/**
 * "How I work" section content: the Double Diamond.
 * Keep each description to one or two sentences and tags to one or two words.
 */
export interface Phase {
  title: string;
  /** open = widening the search (diverge), narrow = choosing (converge) */
  mode: 'open' | 'narrow';
  description: string;
  outputs: readonly string[];
}

export interface PipelineStep {
  label: string;
  tool: string;
}

export const workProcess = {
  intro:
    'I follow the Double Diamond: open up to understand the problem, narrow down to the one worth solving, then do the same for the solution.',

  /** Labels drawn on the diagram */
  diamonds: { first: 'The right problem', second: 'The right solution' },
  milestones: { start: 'Brief', middle: 'Problem defined', end: 'Shipped' },

  phases: [
    {
      title: 'Discover',
      mode: 'open',
      description:
        'Understand before designing. I talk to users and stakeholders, review the data and the current product, and map where things actually break.',
      outputs: ['Interviews', 'Product audit', 'Analytics'],
    },
    {
      title: 'Define',
      mode: 'narrow',
      description:
        'Turn what I’ve learned into one clear problem, with success measures the team agrees on and constraints we can design within.',
      outputs: ['Problem statement', 'Success metrics', 'Priorities'],
    },
    {
      title: 'Develop',
      mode: 'open',
      description:
        'Explore several directions quickly through flows and prototypes, test them with real users, and keep what works.',
      outputs: ['Flows', 'Prototypes', 'Usability tests'],
    },
    {
      title: 'Deliver',
      mode: 'narrow',
      description:
        'Refine the chosen direction into production-ready UI, build the front-end with engineering, then measure after launch and iterate.',
      outputs: ['UI and design system', 'Front-end', 'Metrics'],
    },
  ] satisfies Phase[],

  /** "Design → code" demo: one component built step by step */
  pipelineLabel: 'Design → code',
  pipelineIntro: 'One component, from frame to production, with nothing lost in hand-off.',

  pipeline: [
    { label: 'Design', tool: 'Figma' },
    { label: 'Tokens', tool: 'Variables' },
    { label: 'Components', tool: 'UI library' },
    { label: 'Code', tool: 'TypeScript' },
    { label: 'Shipped', tool: 'Netlify' },
  ] satisfies PipelineStep[],
};
