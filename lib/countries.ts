export interface Country {
  slug: string;
  name: string;
  emoji: string;
  tagline: string;
  blurb: string;
  color: string;
  textColor: string;
  whyStudy: { title: string; body: string }[];
  ieltsScore: string;
  tuitionRange: string;
  documents: string[];
  timeline: { step: string; title: string; duration: string }[];
}

export const countries: Country[] = [
  {
    slug: 'canada',
    name: 'Canada',
    emoji: '🇨🇦',
    tagline: 'World-class education meets post-study work rights.',
    blurb: 'Top-ranked universities, bilingual culture, and one of the most welcoming post-study immigration pathways in the world.',
    color: '#E05C6F',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'Home to 26 QS Top-500 universities including University of Toronto, McGill, and UBC. Globally recognized degrees with cutting-edge research.' },
      { title: 'Cost of Living', body: 'Tuition ranges from CAD 15,000–35,000/year. Lower than US/UK, with abundant scholarship opportunities for international students.' },
      { title: 'Post-Study Work', body: 'PGWP allows graduates to work in Canada for up to 3 years after graduation — a direct pathway to Canadian Permanent Residency.' },
    ],
    ieltsScore: '6.0 – 7.0 (institution-dependent)',
    tuitionRange: 'CAD 15,000 – 35,000/year',
    documents: ['Valid passport', 'Letter of Acceptance', 'Proof of funds (CAD 10,000+)', 'Study Permit application', 'Medical examination', 'Biometrics'],
    timeline: [
      { step: '01', title: 'Profile Assessment', duration: '1–2 weeks' },
      { step: '02', title: 'Application & Admission', duration: '4–8 weeks' },
      { step: '03', title: 'Visa Application', duration: '6–12 weeks' },
      { step: '04', title: 'Pre-Departure Prep', duration: '2–4 weeks' },
    ],
  },
  {
    slug: 'uk',
    name: 'United Kingdom',
    emoji: '🇬🇧',
    tagline: 'Centuries of academic excellence, globally recognized.',
    blurb: 'Shorter degree durations, prestigious institutions, and the Graduate Route visa make the UK a compelling destination.',
    color: '#2EC4B6',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'Home to Oxford, Cambridge, Imperial, and UCL — 4 of the world\'s top 10 universities. UK degrees command global respect across all industries.' },
      { title: 'Cost of Living', body: 'Undergraduate degrees take 3 years (vs 4 in Canada/US), reducing overall costs. Tuition averages £15,000–£28,000/year.' },
      { title: 'Post-Study Work', body: 'The 2-year Graduate Route visa lets you work in the UK after graduation, with pathways to Skilled Worker visa for longer stays.' },
    ],
    ieltsScore: '6.0 – 7.5 (institution-dependent)',
    tuitionRange: '£15,000 – £28,000/year',
    documents: ['Valid passport', 'Confirmation of Acceptance for Studies (CAS)', 'Financial proof (£1,334/month for London)', 'ATAS clearance (if applicable)', 'TB test results'],
    timeline: [
      { step: '01', title: 'Course Selection & UCAS', duration: '2–4 weeks' },
      { step: '02', title: 'Offer & CAS Receipt', duration: '4–8 weeks' },
      { step: '03', title: 'Student Visa Application', duration: '3–8 weeks' },
      { step: '04', title: 'Pre-Departure Orientation', duration: '2 weeks' },
    ],
  },
  {
    slug: 'australia',
    name: 'Australia',
    emoji: '🇦🇺',
    tagline: 'Sun, study, and a clear path to residency.',
    blurb: 'High quality of life, 8 universities in the global top 100, and an unmatched natural environment for international students.',
    color: '#FFCA28',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'ANU, University of Melbourne, and University of Sydney consistently rank in the global top 50. Industry-aligned curricula prepare graduates for real-world careers.' },
      { title: 'Cost of Living', body: 'Tuition ranges AUD 20,000–45,000/year. Students can work up to 48 hours per fortnight during study, helping offset costs.' },
      { title: 'Post-Study Work', body: 'Temporary Graduate visa (subclass 485) allows 2–4 years of post-study work, with clear pathways to skilled migration and PR.' },
    ],
    ieltsScore: '6.0 – 7.0 (institution-dependent)',
    tuitionRange: 'AUD 20,000 – 45,000/year',
    documents: ['Valid passport', 'Confirmation of Enrolment (CoE)', 'Genuine Temporary Entrant (GTE) statement', 'Financial evidence', 'Health insurance (OSHC)', 'Health examinations'],
    timeline: [
      { step: '01', title: 'Assessment & Course Match', duration: '1–2 weeks' },
      { step: '02', title: 'Application & Enrolment', duration: '3–6 weeks' },
      { step: '03', title: 'Student Visa (subclass 500)', duration: '4–8 weeks' },
      { step: '04', title: 'Pre-Departure Checklist', duration: '2 weeks' },
    ],
  },
  {
    slug: 'ireland',
    name: 'Ireland',
    emoji: '🇮🇪',
    tagline: 'English-speaking gateway to Europe.',
    blurb: 'EU access, a booming tech hub, and one of the fastest-growing graduate employment rates in Europe.',
    color: '#7B5EA7',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'Trinity College Dublin and UCD are world-renowned. Ireland is home to the European HQs of Google, Meta, Apple, and LinkedIn — ideal for tech careers.' },
      { title: 'Cost of Living', body: 'Tuition averages €10,000–€25,000/year. Post-study, graduates benefit from Ireland\'s Third Level Graduate Scheme allowing 1–2 years of work permission.' },
      { title: 'Post-Study Work', body: 'Stay Back Option allows graduates to work for 1 year (ordinary degree) or 2 years (masters/PhD) after graduation in Ireland.' },
    ],
    ieltsScore: '6.0 – 6.5 (institution-dependent)',
    tuitionRange: '€10,000 – €25,000/year',
    documents: ['Valid passport', 'Letter of Offer', 'Proof of funds (€7,000+)', 'Study visa application', 'Private medical insurance', 'Language proficiency proof'],
    timeline: [
      { step: '01', title: 'University Application', duration: '2–4 weeks' },
      { step: '02', title: 'Offer & Acceptance', duration: '3–6 weeks' },
      { step: '03', title: 'Irish Study Visa', duration: '4–8 weeks' },
      { step: '04', title: 'GNIB Registration Prep', duration: '1–2 weeks' },
    ],
  },
  {
    slug: 'usa',
    name: 'United States',
    emoji: '🇺🇸',
    tagline: 'Ivy League prestige and Silicon Valley access.',
    blurb: 'The world\'s largest higher education market with unmatched research funding, campus life, and alumni networks.',
    color: '#7B5EA7',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'MIT, Stanford, Harvard, and 200+ globally ranked universities. The US holds more Nobel laureates and top research citations than any other country.' },
      { title: 'Cost of Living', body: 'Wide range from USD 20,000 (state universities) to USD 60,000+ (private Ivy League). Financial aid and scholarships widely available.' },
      { title: 'Post-Study Work', body: 'OPT (Optional Practical Training) allows 12 months of work after graduation, with STEM graduates eligible for a 24-month extension (36 months total).' },
    ],
    ieltsScore: '6.5 – 7.5 (institution-dependent)',
    tuitionRange: 'USD 20,000 – 60,000/year',
    documents: ['Valid passport', 'I-20 form from university', 'F-1 visa application', 'SEVIS fee payment', 'Financial statements', 'DS-160 form'],
    timeline: [
      { step: '01', title: 'SAT/GRE/GMAT & Applications', duration: '3–6 months' },
      { step: '02', title: 'Admission & I-20 Receipt', duration: '4–8 weeks' },
      { step: '03', title: 'F-1 Visa Interview', duration: '2–6 weeks' },
      { step: '04', title: 'Orientation & Arrival', duration: '2 weeks' },
    ],
  },
  {
    slug: 'germany',
    name: 'Germany',
    emoji: '🇩🇪',
    tagline: 'Tuition-free world-class engineering education.',
    blurb: 'Many public universities charge no tuition, making Germany the best value for STEM and engineering graduates globally.',
    color: '#E05C6F',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'TU Munich, LMU, and Heidelberg rank among Europe\'s finest. Germany leads in engineering, automotive, and pharmaceutical research worldwide.' },
      { title: 'Cost of Living', body: 'Most public universities charge only a semester fee (€150–350). Cost of living is moderate at €700–1,200/month in major cities.' },
      { title: 'Post-Study Work', body: '18-month job seeker visa after graduation allows graduates to find work in Germany. Once employed, transition to an EU Blue Card for long-term residency.' },
    ],
    ieltsScore: '6.0 – 7.0 (or TestDaF for German-taught programs)',
    tuitionRange: '€0 – €20,000/year (public vs private)',
    documents: ['Valid passport', 'University admission letter', 'Proof of funds (€11,208/year in blocked account)', 'German language proficiency (if applicable)', 'Academic records'],
    timeline: [
      { step: '01', title: 'University Research & Application', duration: '2–4 months' },
      { step: '02', title: 'Admission & Document Legalization', duration: '4–8 weeks' },
      { step: '03', title: 'Blocked Account & Visa Application', duration: '4–8 weeks' },
      { step: '04', title: 'Residence Permit on Arrival', duration: 'First week in Germany' },
    ],
  },
  {
    slug: 'malaysia',
    name: 'Malaysia',
    emoji: '🇲🇾',
    tagline: 'Affordable excellence in the heart of Asia.',
    blurb: 'Twin campuses of UK and Australian universities at a fraction of the cost — a smart gateway to globally recognized degrees.',
    color: '#2EC4B6',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'Monash University Malaysia, University of Nottingham Malaysia, and Heriot-Watt offer the same curriculum and degrees as their parent campuses.' },
      { title: 'Cost of Living', body: 'Tuition ranges MYR 30,000–70,000/year ($6,000–15,000 USD). Cost of living is among the lowest of any English-speaking study destination.' },
      { title: 'Post-Study Work', body: 'Professional Visit Pass allows graduates to work for 12 months in Malaysia. Strong tech sector and regional business hub for Asia-Pacific careers.' },
    ],
    ieltsScore: '5.5 – 6.5 (institution-dependent)',
    tuitionRange: 'MYR 30,000 – 70,000/year',
    documents: ['Valid passport (6+ months validity)', 'Offer letter from university', 'EMGS health screening', 'Financial proof', 'Medical insurance', 'Passport photos'],
    timeline: [
      { step: '01', title: 'Application & Offer', duration: '2–4 weeks' },
      { step: '02', title: 'EMGS Visa Approval', duration: '4–8 weeks' },
      { step: '03', title: 'Student Pass Issuance', duration: '2–4 weeks' },
      { step: '04', title: 'Arrival & Registration', duration: 'Day 1–3' },
    ],
  },
  {
    slug: 'turkey',
    name: 'Turkey',
    emoji: '🇹🇷',
    tagline: 'Historic culture, modern education, global connections.',
    blurb: 'Booming universities, EU proximity, and Türkiye Scholarships covering full tuition make Turkey an emerging star for international students.',
    color: '#F5A623',
    textColor: '#0D1321',
    whyStudy: [
      { title: 'Education Quality', body: 'Istanbul Technical University, Boğaziçi, and METU are recognized globally for engineering, architecture, and social sciences. 200+ English-taught programs available.' },
      { title: 'Cost of Living', body: 'Tuition ranges $3,000–8,000/year. Cost of living is very affordable — Istanbul and Ankara offer vibrant city life at emerging-market prices.' },
      { title: 'Post-Study Work', body: 'Turkey\'s growing economy and EU candidate status create strong employment prospects, especially in tech, finance, and architecture sectors.' },
    ],
    ieltsScore: '5.5 – 6.5 (institution-dependent)',
    tuitionRange: '$3,000 – $8,000/year',
    documents: ['Valid passport', 'University acceptance letter', 'Student visa application', 'Proof of funds', 'Health insurance', 'Biometric photos'],
    timeline: [
      { step: '01', title: 'Application & Scholarship', duration: '2–6 weeks' },
      { step: '02', title: 'Acceptance & Document Prep', duration: '3–5 weeks' },
      { step: '03', title: 'Student Visa Application', duration: '3–6 weeks' },
      { step: '04', title: 'Residence Permit on Arrival', duration: 'First 30 days' },
    ],
  },
];

export function getCountryBySlug(slug: string): Country | undefined {
  return countries.find((c) => c.slug === slug);
}
