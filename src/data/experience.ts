/** Work history for /en/. Source of truth: CV (Santiago_Torres_CV.pdf). Don't add claims that aren't on it. */
export interface Role {
  when: string;
  title: string;
  org?: string;
  points: string[];
}

export const roles: Role[] = [
  {
    when: '2026 –',
    title: 'Torres Digital',
    org: 'Independent, Medellín',
    points: ['Websites for local businesses, built with my own Node.js generator: one data file per client produces the page, the QR sign and the schema.org data for Google.'],
  },
  { when: 'Dec 2024 – 2025', title: 'Career break', points: [] },
  {
    when: 'Jul 2022 – Dec 2024',
    title: 'Mercado Libre',
    org: 'Software Developer, Finance & Billing Information team',
    points: [
      'REST endpoints in Java (Spring Web) for the billing preferences of 10M+ users across Latin America, with over 90% unit-test coverage.',
      'Led dashboards and admin panels that let CX and Product agents handle 2,000+ requests a month.',
      'SQL analysis over millions of records from several countries to find where new features could gain adoption.',
    ],
  },
  {
    when: 'Feb – Jul 2022',
    title: 'Discord bots',
    org: 'Freelance',
    points: ['Node.js bots on the Discord API that halved admin work for several communities with 9,000+ users.'],
  },
  {
    when: 'Sep 2021 – Mar 2022',
    title: 'Independent developer',
    org: 'Freelance',
    points: ['Full-stack web platforms for small businesses to manage inventory and billing and start selling online.'],
  },
];

export const stack: { group: string; items: string[] }[] = [
  { group: 'Backend', items: ['Java', 'Spring Web', 'Node.js', 'REST APIs', 'Python'] },
  { group: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { group: 'Data and tooling', items: ['SQL', 'NoSQL', 'Docker', 'Git', 'Bash', 'Unit testing'] },
];
