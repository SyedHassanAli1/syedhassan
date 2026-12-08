/**
 * Expertise section content.
 * PLACEHOLDER copy: rewrite titles, descriptions and tools in your own words.
 * Keep it to 3–5 themes; each description reads best at 1–2 sentences.
 */
export interface ExpertiseTheme {
  title: string;
  description: string;
  tools: readonly string[];
}

export const expertise = {
  intro:
    'Where I add the most value across the whole path, from the first idea to a shipped interface.',
  themes: [
    {
      title: 'Product design',
      description:
        'End-to-end product work: framing the problem, research, flows and prototypes through to high-fidelity UI that ships.',
      tools: ['Research', 'Flows', 'Prototyping', 'Figma'],
    },
    {
      title: 'Design engineering',
      description:
        'Designing in the medium. I build production front-ends, so what ships matches what was designed, down to the interaction.',
      tools: ['HTML & CSS', 'JavaScript, TypeScript', 'Angular, React', 'Tailwind, Sass'],
    },
    {
      title: 'AI interfaces',
      description:
        'Interfaces for AI-powered products: handling uncertainty, earning trust and keeping people in control of the output.',
      tools: ['LLM UX', 'Human-in-the-loop', 'Evaluation'],
    },
    {
      title: 'Design systems',
      description:
        'Tokens, components and documentation that keep products consistent as they grow and let teams ship faster.',
      tools: ['Tokens', 'Components', 'Accessibility'],
    },
    {
      title: 'UI/UX & interaction design',
      description:
        'I turn complex workflows into screens that are easy to navigate, with clear layouts and feedback that helps people know what to do next.',
      tools: ['Information architecture', 'Visual hierarchy', 'Interaction design'],
    },
    {
      title: 'UX research & usability testing',
      description:
        'I map user journeys, review existing interfaces, and test prototypes to understand where people get stuck and which changes will help.',
      tools: ['Journey mapping', 'UX audits', 'Usability testing'],
    },
  ] satisfies ExpertiseTheme[],
};
