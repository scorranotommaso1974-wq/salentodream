import {
  HostCompany,
  CulturalActivity,
  StaffProgram,
  MobilityRequest,
  StaffRequest,
  ContactMessage,
} from '@/types/database';

export const MOCK_COMPANIES: HostCompany[] = [
  {
    id: 1,
    name: 'Grand Hotel Costa Ionica',
    sector_id: 1,
    location: 'Gallipoli',
    max_trainees: 6,
    description:
      '4-star coastal resort overlooking the Ionian Sea, offering international front-office, guest relations, and F&B management placements.',
    tasks: 'Reception & check-in, multilingual guest support, booking systems, banquet & breakfast service.',
    is_active: true,
    sectors: { name: 'Tourism & Hospitality' },
  },
  {
    id: 2,
    name: 'Masseria Ulivi Antichi DOP',
    sector_id: 2,
    location: 'Casarano',
    max_trainees: 5,
    description:
      'Organic Apulian farmhouse specializing in extra-virgin olive oil production, traditional bakery, and farm-to-table agritourism.',
    tasks: 'Olive oil tasting & quality control, sustainable horticulture, zero-km kitchen prep, agrotourism hosting.',
    is_active: true,
    sectors: { name: 'Agri-Food & Gastronomy' },
  },
  {
    id: 3,
    name: 'Salento Digital Lab S.r.l.',
    sector_id: 3,
    location: 'Casarano',
    max_trainees: 4,
    description:
      'Innovative software house and web agency developing cloud platforms, e-commerce solutions, and digital marketing campaigns.',
    tasks: 'Full-stack web development (React/Node), UI/UX prototyping, SEO & social media analytics, QA testing.',
    is_active: true,
    sectors: { name: 'IT & Digital Transformation' },
  },
  {
    id: 4,
    name: 'Bottega Pietra Leccese & Ceramica',
    sector_id: 4,
    location: 'Casarano',
    max_trainees: 3,
    description:
      'Artisanal workshop blending traditional Salento limestone sculpting and ceramic design with modern interior decoration.',
    tasks: 'Hand-carving techniques, ceramic glazing, CAD design for bespoke decor, showroom customer care.',
    is_active: true,
    sectors: { name: 'Crafts & Local Services' },
  },
  {
    id: 5,
    name: 'Marina Yachting & Blue Tours',
    sector_id: 1,
    location: 'Gallipoli',
    max_trainees: 4,
    description:
      'Nautical tourism operator managing coastal excursions, harbor logistics, and eco-sustainable marine tours.',
    tasks: 'Tour booking & customer desk, social media content, harbor logistics, multilingual tour assistance.',
    is_active: true,
    sectors: { name: 'Tourism & Hospitality' },
  },
  {
    id: 6,
    name: 'Pasticceria & Laboratorio del Borgo',
    sector_id: 2,
    location: 'Gallipoli',
    max_trainees: 4,
    description:
      'Renowned artisanal pastry and gastronomy lab in the historic center, famous for Pasticciotto Leccese and fresh pasta.',
    tasks: 'Pastry dough preparation, traditional baking, food safety (HACCP), international counter service.',
    is_active: true,
    sectors: { name: 'Agri-Food & Gastronomy' },
  },
];

export const MOCK_ACTIVITIES: CulturalActivity[] = [
  {
    id: 1,
    title: 'Sentiero delle Cipolliane Trekking',
    description: 'Panoramic hike along sea cliffs with natural caves overlooking the Adriatic Sea.',
    duration: 'Half Day (4h)',
    location: 'Marina di Novaglie',
    icon: '🥾',
  },
  {
    id: 2,
    title: 'Cava di Bauxite & Baia delle Orte',
    description: 'Natural landscape with red rocks, emerald lake, and unspoiled Adriatic coastline.',
    duration: 'Half Day (4h)',
    location: 'Otranto',
    icon: '🌿',
  },
  {
    id: 3,
    title: 'Laboratorio Tradizionale di Pasta Fresca & Pasticciotto',
    description: 'Hands-on traditional orecchiette and Salento pastry masterclass with show cooking.',
    duration: '3 Hours',
    location: 'Casarano / Gallipoli',
    icon: '🍝',
  },
  {
    id: 4,
    title: 'Raccolta e Trasformazione Prodotti Locali',
    description: 'Zero-km field experience with seasonal fruits and sustainable Apulian farming.',
    duration: 'Half Day (4h)',
    location: 'Sud Salento Farms',
    icon: '🫒',
  },
  {
    id: 5,
    title: 'Lecce Barocca & Anfitro Romano',
    description: 'Guided historical tour of Piazza Duomo, Santa Croce Basilica, and local crafts.',
    duration: 'Full Day (6h)',
    location: 'Lecce',
    icon: '🏛️',
  },
  {
    id: 6,
    title: 'Otranto & Galatina tra Storia e Affreschi',
    description: 'From the Gothic frescoes of Santa Caterina to the medieval Aragonese Castle.',
    duration: 'Full Day (6h)',
    location: 'Otranto & Galatina',
    icon: '🏰',
  },
];

export const MOCK_STAFF_PROGRAMS: StaffProgram[] = [
  {
    id: 1,
    title: 'Digital Transformation & AI Tools for VET Educators',
    type: 'course',
    duration_days: 5,
    location: 'Casarano',
    host_organization: 'Salento Dream Training Academy',
    target_audience: 'VET Teachers, School Coordinators, Trainers',
    description:
      'Hands-on 5-day structured course exploring generative AI, interactive e-learning platforms, and digital assessment for vocational classrooms.',
    topics: ['AI in Education', 'Digital Assessment', 'Project-Based Learning'],
  },
  {
    id: 2,
    title: 'Green Skills & Sustainable Tourism in Mediterranean VET',
    type: 'course',
    duration_days: 5,
    location: 'Gallipoli',
    host_organization: 'Salento Dream & Apulia Hospitality Network',
    target_audience: 'Hospitality Educators, Erasmus+ Coordinators',
    description:
      'Discover circular economy models, eco-hospitality standards, and zero-km gastronomy curricula with field visits in Gallipoli.',
    topics: ['Eco-Hospitality', 'Circular Economy', 'Curriculum Design'],
  },
  {
    id: 3,
    title: 'Dual Apprenticeship & Enterprise Mentoring Shadowing',
    type: 'job_shadowing',
    duration_days: 5,
    location: 'Casarano & Gallipoli',
    host_organization: 'Partner Secondary Schools & Local SMEs',
    target_audience: 'School Leaders, Placement Tutors, VET Staff',
    description:
      'Direct observation of Italian PCTO / work-based learning workflows, company mentoring protocols, and ECVET evaluation tools.',
    topics: ['Work-Based Learning', 'ECVET Standards', 'Company Mentoring'],
  },
  {
    id: 4,
    title: 'Inclusive Classrooms & CLIL Methodologies in Practice',
    type: 'job_shadowing',
    duration_days: 4,
    location: 'Casarano',
    host_organization: 'Istituto Superiore Partner Sud Salento',
    target_audience: 'Secondary Teachers, Special Needs Educators',
    description:
      'Shadow local teachers implementing Content and Language Integrated Learning (CLIL) and inclusive peer-tutoring strategies.',
    topics: ['CLIL', 'Inclusive Education', 'Peer Tutoring'],
  },
];

export const MOCK_LEARNER_REQUESTS: MobilityRequest[] = [
  {
    id: 101,
    sending_school: 'IES Ramón y Cajal',
    country: 'Spain',
    tutor_name: 'Elena Morales',
    tutor_email: 'e.morales@iesramonycajal.es',
    trainee_count: 4,
    target_sector_id: 1,
    selected_host_id: 1,
    selected_host_name: 'Grand Hotel Costa Ionica (Gallipoli)',
    start_date: '2026-05-04',
    end_date: '2026-05-29',
    ols_level: 'A2 (Elementary)',
    notes: '[Selected Cultural Activities: Lecce Barocca & Anfitro Romano, Laboratorio Tradizionale di Pasta Fresca & Pasticciotto] | [Accommodation: Independent Suites / Residence]',
    status: 'new',
    created_at: '2026-12-06T10:30:00Z',
  },
  {
    id: 102,
    sending_school: 'Berufskolleg Köln-Mitte',
    country: 'Germany',
    tutor_name: 'Markus Weber',
    tutor_email: 'm.weber@bk-koeln.de',
    trainee_count: 3,
    target_sector_id: 3,
    selected_host_id: 3,
    selected_host_name: 'Salento Digital Lab S.r.l. (Casarano)',
    start_date: '2026-06-08',
    end_date: '2026-06-26',
    ols_level: 'B1 (Intermediate)',
    notes: '[Selected Cultural Activities: Sentiero delle Cipolliane Trekking] | [Accommodation: Host Family / Homestay]',
    status: 'confirmed',
    created_at: '2026-12-04T15:12:00Z',
  },
];

export const MOCK_STAFF_REQUESTS: StaffRequest[] = [
  {
    id: 201,
    sending_institution: 'Escola Profissional do Porto',
    country: 'Portugal',
    applicant_name: 'Sofia Almeida',
    applicant_email: 's.almeida@epporto.pt',
    program_id: 1,
    program_title: 'Digital Transformation & AI Tools for VET Educators',
    participants_count: 2,
    preferred_dates: 'October 2026',
    objectives: 'Integrate AI-assisted labs into our vocational IT curriculum and establish a long-term VET student exchange.',
    status: 'reviewing',
    created_at: '2026-12-05T09:00:00Z',
  },
];

export const MOCK_CONTACT_MESSAGES: ContactMessage[] = [
  {
    id: 301,
    name: 'Claire Dubois',
    school: 'Lycée Professionnel de Lyon',
    email: 'c.dubois@ac-lyon.fr',
    subject: 'New Erasmus+ VET Partnership',
    message: 'Hello, we are preparing our KA122 application for 2027 and would love to include Salento Dream as our hosting partner in Hospitality.',
    status: 'new',
    created_at: '2026-12-07T14:20:00Z',
  },
];
