// All landing-page copy lives here so sections stay purely presentational.

export const contact = {
  email: 'dewansh@humanprojects.in',
};

export const nav = {
  brand: 'Human Projects',
  links: [
    { label: 'Mission', href: '#mission' },
    { label: 'What we build', href: '#pillars' },
    { label: 'Goals', href: '#impact' },
    { label: 'Approach', href: '#approach' },
  ],
  cta: { label: 'Join us', href: '#join' },
};

export const hero = {
  eyebrow: 'Technology with a conscience',
  titleLines: ['Building solutions', 'for a better world.'],
  lead:
    'Human Projects designs and builds tools that put people and the planet first: practical solutions to real problems, made to last and made to share.',
  primary: { label: 'See what we build', href: '#pillars' },
  secondary: { label: 'Our mission', href: '#mission' },
  // Floating cards around the hero illustration (positions: tl, tr, bl, br)
  art: [
    { icon: 'leaf', label: 'Planet', meta: 'Climate tools', pos: 'tl' },
    { icon: 'heart', label: 'Health', meta: 'Care for all', pos: 'tr' },
    { icon: 'book', label: 'Learning', meta: 'Open knowledge', pos: 'bl' },
    { icon: 'people', label: 'Community', meta: 'Stronger together', pos: 'br' },
  ],
  // Dark theme: a text-only "field notes" ledger replaces the illustration
  ledger: {
    title: 'field notes / humanprojects',
    status: 'building',
    footer: ['made by humans', 'for humans'],
  },
  // Dark theme: outlined words drifting along the bottom of the hero
  marquee: ['people', 'planet', 'health', 'learning', 'community', 'open by default'],
};

export const mission = {
  eyebrow: 'Why we exist',
  title: 'The world has hard problems. We think that is a reason to start, not to wait.',
  paragraphs: [
    'Climate, access to care, education, clean water, fair work. The challenges are big, but so is what people can do together with the right tools.',
    'We are a team of engineers, designers and dreamers who measure success by one thing: whether life got a little better for someone because of what we made.',
  ],
};

export const pillars = {
  eyebrow: 'What we build',
  title: 'Four places we put our energy',
  items: [
    {
      icon: 'leaf',
      title: 'Planet',
      text: 'Tools that help communities measure, reduce and adapt to their environmental footprint.',
    },
    {
      icon: 'heart',
      title: 'Health',
      text: 'Accessible technology that brings care closer to the people who need it most.',
    },
    {
      icon: 'book',
      title: 'Learning',
      text: 'Open platforms that make knowledge free to find, easy to use and fun to share.',
    },
    {
      icon: 'people',
      title: 'Community',
      text: 'Infrastructure that helps neighbours organise, support each other and be heard.',
    },
  ],
};

export const impact = {
  eyebrow: 'Our goals',
  title: 'Ambitions we hold ourselves to',
  note: 'Targets for the decade ahead. We will report our progress openly, every year.',
  stats: [
    { value: 1000000, suffix: '+', label: 'lives reached by our tools' },
    { value: 100, suffix: '%', label: 'of our core work released openly' },
    { value: 50, suffix: '+', label: 'communities partnered with' },
    { value: 0, suffix: '', label: 'compromises on people or planet' },
  ],
};

export const approach = {
  eyebrow: 'How we work',
  title: 'Small steps, honest feedback, lasting change',
  steps: [
    { title: 'Listen', text: 'We start with the people closest to the problem, not with a product idea.' },
    { title: 'Build', text: 'We prototype quickly and keep solutions simple enough to maintain.' },
    { title: 'Share', text: 'We open what we make so others can adapt it to their own corner of the world.' },
    { title: 'Measure', text: 'We track real outcomes for real people, and change course when we must.' },
  ],
};

export const cta = {
  title: 'Help us build what the world needs next.',
  text: 'Whether you write code, run a community, fund ideas or simply care, there is a place for you here.',
  primary: { label: 'Get involved', href: `mailto:${contact.email}` },
  secondary: { label: 'Back to top', href: '#top' },
};

export const footer = {
  tagline: 'Made by humans, for humans.',
};
