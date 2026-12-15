import type { L } from '../i18n/types.ts';

/** Source of truth: CV (Santiago_Torres_CV.pdf). Don't add claims that aren't on it. */
export interface Role {
  when: L;
  title: L;
  org?: L;
  points: L[];
}

export const roles: Role[] = [
  {
    when: { es: '2026 –', en: '2026 –' },
    title: { es: 'Torres Digital', en: 'Torres Digital' },
    org: { es: 'Independiente, Medellín', en: 'Independent, Medellín' },
    points: [{ es: 'Páginas para negocios de barrio con un generador propio en Node.js: un archivo de datos por cliente produce la página, el código QR y los datos estructurados para Google.', en: 'Websites for local businesses, built with my own Node.js generator: one data file per client produces the page, the QR sign and the schema.org data for Google.' }],
  },
  { when: { es: 'dic 2024 – 2025', en: 'Dec 2024 – 2025' }, title: { es: 'Pausa de carrera', en: 'Career break' }, points: [] },
  {
    when: { es: 'jul 2022 – dic 2024', en: 'Jul 2022 – Dec 2024' },
    title: { es: 'Mercado Libre', en: 'Mercado Libre' },
    org: { es: 'Desarrollador de software, equipo Finance & Billing Information', en: 'Software Developer, Finance & Billing Information team' },
    points: [
      { es: 'Endpoints REST en Java (Spring Web) para las preferencias de facturación de más de 10 millones de usuarios en Latinoamérica, con más del 90% de cobertura de pruebas.', en: 'REST endpoints in Java (Spring Web) for the billing preferences of 10M+ users across Latin America, with over 90% unit-test coverage.' },
      { es: 'Diseñé paneles de administración con los que agentes de CX y producto atienden más de 2.000 solicitudes al mes.', en: 'Led dashboards and admin panels that let CX and Product agents handle 2,000+ requests a month.' },
      { es: 'Análisis en SQL sobre millones de registros de varios países para encontrar dónde mejorar la adopción de funciones nuevas.', en: 'SQL analysis over millions of records from several countries to find where new features could gain adoption.' },
    ],
  },
  {
    when: { es: 'feb – jul 2022', en: 'Feb – Jul 2022' },
    title: { es: 'Bots para Discord', en: 'Discord bots' },
    org: { es: 'Freelance', en: 'Freelance' },
    points: [{ es: 'Bots en Node.js con la API de Discord que redujeron a la mitad las tareas administrativas de varias comunidades, con más de 9.000 usuarios.', en: 'Node.js bots on the Discord API that halved admin work for several communities with 9,000+ users.' }],
  },
  {
    when: { es: 'sep 2021 – mar 2022', en: 'Sep 2021 – Mar 2022' },
    title: { es: 'Desarrollo independiente', en: 'Independent developer' },
    org: { es: 'Freelance', en: 'Freelance' },
    points: [{ es: 'Plataformas web full-stack para que pequeños negocios manejen inventario y facturación y empiecen a vender en línea.', en: 'Full-stack web platforms for small businesses to manage inventory and billing and start selling online.' }],
  },
];

export const stack: { group: L; items: string[] }[] = [
  { group: { es: 'Backend', en: 'Backend' }, items: ['Java', 'Spring Web', 'Node.js', 'REST APIs', 'Python'] },
  { group: { es: 'Frontend', en: 'Frontend' }, items: ['React', 'JavaScript', 'HTML', 'CSS'] },
  { group: { es: 'Datos y herramientas', en: 'Data and tooling' }, items: ['SQL', 'NoSQL', 'Docker', 'Git', 'Bash', 'Unit testing'] },
];
