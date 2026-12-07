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
    'Placeholder bio, first paragraph. Where you started, what pulled you into product design, and how working in both design and front-end code shapes the way you work.',
    'Second paragraph. The products and problems you do your best work on, and how you like to work day to day: close to engineers, prototyping early, caring about the last 10%.',
  ],

  facts: [
    { label: 'Based in', value: 'Dubai, UAE' },
    { label: 'Experience', value: '5+ years' },
    { label: 'Currently', value: 'Role at Company' },
    { label: 'Focus', value: 'AI interfaces, design systems' },
    { label: 'Education', value: 'Degree, University' },
    { label: 'Open to', value: 'Senior product design roles' },
  ] satisfies Fact[],

  showPortrait: true,
  portraitAlt: 'Portrait of Syed Hassan',

  /** Set to an empty array to remove the "Off the clock" row */
  offTheClock: [
    {
      title: 'Something you love',
      text: 'A hobby or interest outside of work, in one or two short sentences.',
    },
    {
      title: 'A habit or ritual',
      text: 'Something you do regularly that says a little about who you are.',
    },
    {
      title: 'A fun fact',
      text: 'One small, memorable detail people usually enjoy hearing.',
    },
  ] satisfies OffTheClockItem[],
};
