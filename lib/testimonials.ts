export interface Testimonial {
  id: string;
  name: string;
  country: string;
  emoji: string;
  university: string;
  program: string;
  quote: string;
  year: number;
  service: 'study-abroad' | 'immigration' | 'business';
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    country: 'Canada',
    emoji: '🇨🇦',
    university: 'University of Toronto',
    program: 'MSc Computer Science',
    quote: "Aviva Consultants didn't just help me apply — they coached me through every step from IELTS prep to visa approval. I got into my dream school on the first try.",
    year: 2024,
    service: 'study-abroad',
  },
  {
    id: '2',
    name: 'Mohamed Al-Rashid',
    country: 'UK',
    emoji: '🇬🇧',
    university: 'University of Manchester',
    program: 'MBA Finance',
    quote: "The team understood exactly what Manchester's admissions committee was looking for. My SOP was transformed completely. Result: scholarship offer included.",
    year: 2023,
    service: 'study-abroad',
  },
  {
    id: '3',
    name: 'Fatima Khalil',
    country: 'Australia',
    emoji: '🇦🇺',
    university: 'University of Melbourne',
    program: 'BEng Civil Engineering',
    quote: "Five agencies told me Australia was too competitive with my grades. Aviva found the right program, prepared my documents properly, and I'm now finishing my second year.",
    year: 2023,
    service: 'study-abroad',
  },
  {
    id: '4',
    name: 'Rajesh Kumar',
    country: 'Canada',
    emoji: '🇨🇦',
    university: 'N/A — PR Pathway',
    program: 'Permanent Residency via Express Entry',
    quote: "The immigration team handled everything — CRS score optimization, job offer coordination, and Express Entry profile management. We got our PR letter in 11 months.",
    year: 2024,
    service: 'immigration',
  },
  {
    id: '5',
    name: 'Sarah Chen',
    country: 'Ireland',
    emoji: '🇮🇪',
    university: 'Trinity College Dublin',
    program: 'MSc Business Analytics',
    quote: "I was nervous about applying to Trinity — it seemed out of reach. The mock interviews and essay reviews from Aviva gave me the confidence I needed. Got in with a partial scholarship.",
    year: 2024,
    service: 'study-abroad',
  },
  {
    id: '6',
    name: 'David Okonkwo',
    country: 'UK',
    emoji: '🇬🇧',
    university: 'Business Migration',
    program: 'UK Innovator Founder Visa',
    quote: "We needed an endorsing body and had no idea where to start. Aviva's business migration team walked us through the UK Innovator Founder visa from scratch. We're now operating from London.",
    year: 2024,
    service: 'business',
  },
];
