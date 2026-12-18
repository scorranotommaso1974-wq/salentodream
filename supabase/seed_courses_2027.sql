-- Seed: 3 nuovi corsi Staff Mobility 2027 allineati al Pacchetto UE Istruzione e Competenze
-- Eseguire in Supabase SQL Editor

INSERT INTO staff_programs (title, type, duration_days, location, host_organization, target_audience, description, topics)
VALUES
  (
    'AI Literacy & Safe Digital Education (EU-OECD Framework 2027)',
    'course',
    5,
    'Casarano & Gallipoli',
    'Salento Dream Training Academy (Lead Trainer: Prof. T. Scorrano)',
    'Secondary & VET Teachers, Digital Coordinators, School Staff',
    'Aligned with the EU 2026-2030 Education & Skills Package and the upcoming European AI Literacy Certificate: master prompt engineering, safe and ethical AI use, digital wellbeing, and authentic AI-assisted assessment.',
    ARRAY['EU-OECD AI Literacy', 'Digital Safety & Wellbeing', 'Authentic Assessment']
  ),
  (
    'School Leadership, Digital Governance & Teacher Wellbeing',
    'course',
    5,
    'Gallipoli',
    'Salento Dream Training Academy (Lead Trainer: Prof. T. Scorrano)',
    'School Principals, Vice-Principals, Early-Career Teachers, Erasmus+ Coordinators',
    'Designed around the EU Teachers Agenda & European Teacher Academies 2.0: practical frameworks for school digital governance, AI working groups, strategic planning, and teacher wellbeing.',
    ARRAY['School Leadership', 'EU Teachers Agenda', 'AI Governance & Wellbeing']
  ),
  (
    'European School Alliances & Basic Skills Innovation (2027 Calls)',
    'course',
    5,
    'Casarano & Lecce',
    'Salento Dream & Accredited Co-Design Partners',
    'Newcomer Schools, Erasmus+ Project Designers, STEM & Literacy Educators',
    'Prepare your school for the new 2027 Erasmus+ European School Alliances: co-design measurable action plans to strengthen basic skills (STEM, literacy, digital citizenship) and build long-term transnational partnerships.',
    ARRAY['School Alliances 2027', 'Basic Skills & STEM', 'Erasmus+ Co-Design']
  );
