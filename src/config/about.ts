/**
 * About section content.
 * PLACEHOLDER copy: rewrite everything below in your own voice.
 *
 * Portrait: add src/assets/portrait.jpg (or .jpeg / .png / .webp), ideally 4:5,
 * at least 1200 × 1500. Until then a placeholder frame is shown.
 * Set showPortrait to false to remove the portrait entirely.
 */
export interface Fact {
  label: string;
  value: string;
}

export interface OffTheClockItem {
  title: string;
  text: string;
}

export const about = {
  statement:
    'I’m a product designer who writes code. I care about the details people feel but rarely notice, and I’d rather ship a good idea than polish a perfect one forever.',

  /** Two short paragraphs: they sit beside the portrait, so keep them brief */
  bio: [
    'I started in web design and front-end development, then moved into product design as I realised I wanted more say in what gets built, not just how it looks. Working across both disciplines means I think in components and constraints from the start — I know what is easy to build, what is expensive, and where the trade-offs are.',
    'Most of my work has been on government and enterprise platforms in the UAE and Qatar — complex systems with real users who need things to just work. I use AI tools throughout my design process, from research and ideation to generating concepts and exploring variations quickly. I like working close to engineers, prototyping early, and sweating the details that make an interface feel right.',
  ],

  facts: [
    { label: 'Based in', value: 'Dubai, UAE' },
    { label: 'Experience', value: '5+ years' },
    { label: 'Currently', value: 'Experience Design Analyst at ADRES' },
    { label: 'Focus', value: 'Product design, design systems' },
    { label: 'Education', value: 'BSCS, SZABIST' },
    { label: 'Open to', value: 'UI/UX & product design roles' },
  ] satisfies Fact[],

  showPortrait: true,
  portraitAlt: 'Portrait of Syed Hassan',

  /** Set to an empty array to remove the "Off the clock" row */
  offTheClock: [
    {
      title: 'At the gym',
      text: 'A good workout is one of my favourite ways to spend an hour.',
    },
    {
      title: 'New places, new food',
      text: 'I love exploring somewhere new. My first question is usually ‘What should I eat here?’',
    },
    {
      title: 'People and ideas',
      text: 'I like meeting creative people, hearing what they’re working on, and trying little experiments when a piece of research catches my eye.',
    },
  ] satisfies OffTheClockItem[],
};
