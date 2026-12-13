import { supabase } from './supabase';
import {
  ArrivalBatch,
  ArrivalStudent,
  CompanyOutreach,
  OutreachStatus,
} from '@/types/database';
import { generateOutreachEmailDraft } from './email';

const INITIAL_BATCHES: ArrivalBatch[] = [
  {
    id: 1,
    name: 'GALLIPOLI PRO 2027',
    city: 'Gallipoli',
    start_date: '2027-03-12',
    end_date: '2027-06-11',
    duration_days: 92,
    notes: '9 studenti ESFMB/STEPV • Volo VLC-BRI FR1610 / BRI-VLC FR1611',
  },
  {
    id: 2,
    name: 'CASARANO MAYO 2027',
    city: 'Casarano',
    start_date: '2027-05-09',
    end_date: '2027-06-09',
    duration_days: 34,
    notes: '8 studenti ESFMB/ALFA/STEPV (2 minorenni) • Volo VLC-BRI FR1610',
  },
];

const INITIAL_STUDENTS: ArrivalStudent[] = [
  // Gallipoli (9)
  { id: 1, batch_id: 1, full_name: 'Hugo Vicente Férriz Simarro', school: 'IES ENRIC SOLER I GODES', profile: 'Technician in Microcomputer Systems and Networks', is_minor: false, email: 'hferriz59@gmail.com', phone: '655667609', placement_status: 'pending' },
  { id: 2, batch_id: 1, full_name: 'Mohammed El Akhal Hammoumina', school: 'IES JOAN FUSTER (BELLREGUARD)', profile: 'Technician in Microcomputer Systems and Networks', is_minor: false, email: 'elakhalmohamed@gmail.com', phone: '651319034', placement_status: 'pending' },
  { id: 3, batch_id: 1, full_name: 'SANTIAGO GÓMEZ ORTEGA', school: 'LUMEN 1993', profile: 'Technician in Hairdressing and Hair Cosmetics', is_minor: false, email: 'santiagogoor@hotmail.com', phone: '640234950', placement_status: 'pending' },
  { id: 4, batch_id: 1, full_name: 'JUAN SEBASTIAN MARQUEZ ZARATE', school: 'IES BENIMÀMET', profile: 'Technician in Administrative Management', is_minor: false, email: 'sebassmz@icloud.com', phone: '747492078', placement_status: 'pending' },
  { id: 5, batch_id: 1, full_name: 'David Granell Paula', school: 'IES GILABERT DE CENTELLES', profile: 'Technician in Electromechanical Maintenance', is_minor: false, email: 'davidgranellpaula@gmail.com', phone: '698952638', placement_status: 'pending' },
  { id: 6, batch_id: 1, full_name: 'Hamza el yamani', school: 'IES ARABISTA RIBERA', profile: 'Technician in Administrative Management', is_minor: false, email: 'elyh1mz4@gmail.com', phone: '614741860', placement_status: 'pending' },
  { id: 7, batch_id: 1, full_name: 'MOHCINE HADJ SAID', school: 'IES SAN VICENTE', profile: 'Technician in Microcomputer Systems and Networks', is_minor: false, email: 'mokcine138@gmail.com', phone: '623436139', placement_status: 'pending' },
  { id: 8, batch_id: 1, full_name: 'Celina Iguodala Osawe', school: 'LA ASUNCION', profile: 'Technician in Microcomputer Systems and Networks', is_minor: false, email: 'osasogiecelina@gmail.com', phone: '631279109', placement_status: 'pending' },
  { id: 9, batch_id: 1, full_name: 'Iván Egea Carreras', school: 'LA ASUNCION', profile: 'Technician in Microcomputer Systems and Networks', is_minor: false, email: 'ivanegea07@gmail.com', phone: '634475297', placement_status: 'pending' },
  // Casarano (8)
  { id: 10, batch_id: 2, full_name: 'ROCIO ROMERO MORENO', school: "IES L'ALMADRAVA", profile: 'Expert in Auxiliary Nursing Care', is_minor: false, email: 'rocioromeromoreno3@gmail.com', phone: '647946507', placement_status: 'pending' },
  { id: 11, batch_id: 2, full_name: 'VERA PÉREZ LÓPEZ', school: 'IES LA SERRANÍA', profile: 'Technician in Assistance to People in Need of Care', is_minor: true, email: 'veraperezlopez99@gmail.com', phone: '611698100', placement_status: 'pending' },
  { id: 12, batch_id: 2, full_name: 'Israel Chiva Montoro', school: 'IES Jaume I', profile: 'Vocational Technician in Carpentry and Furniture', is_minor: false, email: 'israelchivamontoro@gmail.com', phone: '644321905', placement_status: 'pending' },
  { id: 13, batch_id: 2, full_name: 'MAR PLA BENAVENT', school: 'IES VICENTE GANDIA', profile: 'Technician in Assistance to People in Need of Care', is_minor: false, email: 'marplaben@alu.edu.gva.es', phone: '684411294', placement_status: 'pending' },
  { id: 14, batch_id: 2, full_name: 'MIGUEL ALEJANDRO LASCAROV-MOLDAVU MOLINA', school: 'IES LES ALFÀBEGUES', profile: 'Technician in Administrative Management', is_minor: false, email: 'lascarov2009@gmail.com', phone: '680130819', placement_status: 'pending' },
  { id: 15, batch_id: 2, full_name: 'ANTONIO QUESADA HUERTAS', school: 'IES LES ALFÀBEGUES', profile: 'Technician in Administrative Management', is_minor: true, email: 'antonioquesadahuertas2009@gmail.com', phone: '633300085', placement_status: 'pending' },
  { id: 16, batch_id: 2, full_name: 'JESÚS ALOY MORENO', school: 'IES LES ALFÀBEGUES', profile: 'Technician in Administrative Management', is_minor: false, email: 'jaloymoreno@gmail.com', phone: '655998638', placement_status: 'pending' },
  { id: 17, batch_id: 2, full_name: 'RUTH TORONDEL PALOP', school: 'IES LA CANAL DE NAVARRÉS', profile: 'Technician in Assistance to People in Need of Care', is_minor: false, email: 'ruthtorondel@gmail.com', phone: '665298942', placement_status: 'pending' },
];

function makeInitialOutreach(): CompanyOutreach[] {
  const candidates: Array<{
    id: number;
    batch_id: number;
    batch_name: string;
    city: string;
    start_date: string;
    end_date: string;
    company_name: string;
    company_email: string;
    company_phone: string;
    company_location: string;
    profile: string;
    trainees_requested: number;
    has_minors: boolean;
  }> = [
    {
      id: 101,
      batch_id: 2,
      batch_name: 'CASARANO MAYO 2027',
      city: 'Casarano',
      start_date: '09/05/2027',
      end_date: '09/06/2027',
      company_name: 'Complesso Poliriabilitativo e RSA Euroitalia',
      company_email: 'info@euroitalia.net',
      company_phone: '0833 501384',
      company_location: 'Casarano (LE)',
      profile: 'Assistance to People in Need of Care / Auxiliary Nursing Care',
      trainees_requested: 2,
      has_minors: true,
    },
    {
      id: 102,
      batch_id: 2,
      batch_name: 'CASARANO MAYO 2027',
      city: 'Casarano',
      start_date: '09/05/2027',
      end_date: '09/06/2027',
      company_name: 'RSA Fondazione Edoardo Filograna',
      company_email: 'info@fondazionefilograna.it',
      company_phone: '0833 504609',
      company_location: 'Casarano (LE)',
      profile: 'Technician in Assistance to People in Need of Care',
      trainees_requested: 2,
      has_minors: false,
    },
    {
      id: 103,
      batch_id: 2,
      batch_name: 'CASARANO MAYO 2027',
      city: 'Casarano',
      start_date: '09/05/2027',
      end_date: '09/06/2027',
      company_name: 'Garzia Arredamenti - Legno Design',
      company_email: 'info@garzialegnodesign.it',
      company_phone: '',
      company_location: 'Casarano Z.I. (LE)',
      profile: 'Vocational Technician in Carpentry and Furniture',
      trainees_requested: 1,
      has_minors: false,
    },
    {
      id: 104,
      batch_id: 1,
      batch_name: 'GALLIPOLI PRO 2027',
      city: 'Gallipoli',
      start_date: '12/03/2027',
      end_date: '11/06/2027',
      company_name: 'DDM Informatica',
      company_email: 'info@ddminformatica.it',
      company_phone: '0833 1938324',
      company_location: 'Parabita / Galatina (LE)',
      profile: 'Technician in Microcomputer Systems and Networks',
      trainees_requested: 2,
      has_minors: false,
    },
    {
      id: 105,
      batch_id: 1,
      batch_name: 'GALLIPOLI PRO 2027',
      city: 'Gallipoli',
      start_date: '12/03/2027',
      end_date: '11/06/2027',
      company_name: 'PCNet Service',
      company_email: 'info@pcnet-service.it',
      company_phone: '0833 864836',
      company_location: 'Galatone (LE)',
      profile: 'Technician in Microcomputer Systems and Networks',
      trainees_requested: 2,
      has_minors: false,
    },
    {
      id: 106,
      batch_id: 1,
      batch_name: 'GALLIPOLI PRO 2027',
      city: 'Gallipoli',
      start_date: '12/03/2027',
      end_date: '11/06/2027',
      company_name: 'Tonio & Gina Parrucchieri',
      company_email: 'info@tonioegina.it',
      company_phone: '0833 261868',
      company_location: 'Corso Roma 40, Gallipoli (LE)',
      profile: 'Technician in Hairdressing and Hair Cosmetics',
      trainees_requested: 1,
      has_minors: false,
    },
    {
      id: 107,
      batch_id: 1,
      batch_name: 'GALLIPOLI PRO 2027',
      city: 'Gallipoli',
      start_date: '12/03/2027',
      end_date: '11/06/2027',
      company_name: 'MP Impianti Snc',
      company_email: 'info@mpimpiantimatino.it',
      company_phone: '',
      company_location: 'Matino (LE)',
      profile: 'Technician in Electromechanical Maintenance',
      trainees_requested: 1,
      has_minors: false,
    },
    {
      id: 108,
      batch_id: 2,
      batch_name: 'CASARANO MAYO 2027',
      city: 'Casarano',
      start_date: '09/05/2027',
      end_date: '09/06/2027',
      company_name: 'Studio Commercialista Dott.ssa Ivana Solidoro',
      company_email: 'info@studiosolidorocommercialista.it',
      company_phone: '0833 512617',
      company_location: 'Casarano (LE)',
      profile: 'Technician in Administrative Management',
      trainees_requested: 2,
      has_minors: true,
    },
  ];

  return candidates.map((c) => {
    const draft = generateOutreachEmailDraft({
      companyName: c.company_name,
      city: c.city,
      startDate: c.start_date,
      endDate: c.end_date,
      profile: c.profile,
      traineesRequested: c.trainees_requested,
      hasMinors: c.has_minors,
    });
    return {
      id: c.id,
      batch_id: c.batch_id,
      batch_name: c.batch_name,
      company_name: c.company_name,
      company_email: c.company_email,
      company_phone: c.company_phone,
      company_location: c.company_location,
      profile: c.profile,
      trainees_requested: c.trainees_requested,
      has_minors: c.has_minors,
      status: 'draft' as OutreachStatus,
      subject: draft.subject,
      body_sent: draft.body,
      reply_token: `sd-${c.batch_id}-${c.id}`,
      created_at: new Date().toISOString(),
    };
  });
}

const globalOutreach = globalThis as unknown as {
  __salentoBatches?: ArrivalBatch[];
  __salentoStudents?: ArrivalStudent[];
  __salentoOutreach?: CompanyOutreach[];
};

if (!globalOutreach.__salentoBatches) {
  globalOutreach.__salentoBatches = [...INITIAL_BATCHES];
}
if (!globalOutreach.__salentoStudents) {
  globalOutreach.__salentoStudents = [...INITIAL_STUDENTS];
}
if (!globalOutreach.__salentoOutreach) {
  globalOutreach.__salentoOutreach = makeInitialOutreach();
}

export async function getOutreachState() {
  let batches = globalOutreach.__salentoBatches || [];
  let students = globalOutreach.__salentoStudents || [];
  let outreach = globalOutreach.__salentoOutreach || [];

  if (supabase) {
    try {
      const [bRes, sRes, oRes] = await Promise.all([
        supabase.from('arrival_batches').select('*').order('start_date', { ascending: true }),
        supabase.from('arrival_students').select('*').order('id', { ascending: true }),
        supabase.from('company_outreach').select('*').order('created_at', { ascending: false }),
      ]);
      if (!bRes.error && bRes.data && bRes.data.length > 0) batches = bRes.data as ArrivalBatch[];
      if (!sRes.error && sRes.data && sRes.data.length > 0) students = sRes.data as ArrivalStudent[];
      if (!oRes.error && oRes.data && oRes.data.length > 0) outreach = oRes.data as CompanyOutreach[];
    } catch {
      // Fallback to in-memory store
    }
  }

  return { batches, students, outreach };
}

export async function createOutreachRecord(
  payload: Omit<CompanyOutreach, 'id' | 'reply_token' | 'status' | 'created_at'>
): Promise<CompanyOutreach> {
  const id = Date.now();
  const reply_token = `sd-${payload.batch_id}-${id.toString(36)}`;
  const record: CompanyOutreach = {
    ...payload,
    id,
    reply_token,
    status: 'draft',
    created_at: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('company_outreach')
        .insert([
          {
            batch_id: record.batch_id,
            company_id: record.company_id ?? null,
            company_name: record.company_name,
            company_email: record.company_email,
            company_phone: record.company_phone ?? null,
            company_location: record.company_location,
            profile: record.profile,
            trainees_requested: record.trainees_requested,
            has_minors: record.has_minors,
            status: record.status,
            subject: record.subject,
            body_sent: record.body_sent,
            reply_token: record.reply_token,
          },
        ])
        .select()
        .single();
      if (!error && data) {
        globalOutreach.__salentoOutreach?.unshift(data as CompanyOutreach);
        return data as CompanyOutreach;
      }
    } catch {
      // Fall through
    }
  }

  globalOutreach.__salentoOutreach?.unshift(record);
  return record;
}

export async function updateOutreachRecord(
  id: number,
  patch: Partial<CompanyOutreach>
): Promise<CompanyOutreach | null> {
  if (supabase) {
    try {
      await supabase
        .from('company_outreach')
        .update({ ...patch, updated_at: new Date().toISOString() })
        .eq('id', id);
    } catch {
      // Fall through
    }
  }

  let updated: CompanyOutreach | null = null;
  if (globalOutreach.__salentoOutreach) {
    globalOutreach.__salentoOutreach = globalOutreach.__salentoOutreach.map((item) => {
      if (item.id === id) {
        updated = { ...item, ...patch };
        return updated;
      }
      return item;
    });
  }
  return updated;
}

export async function findOutreachByToken(replyToken: string): Promise<CompanyOutreach | null> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('company_outreach')
        .select('*')
        .eq('reply_token', replyToken)
        .single();
      if (!error && data) return data as CompanyOutreach;
    } catch {
      // Fall through
    }
  }
  return (globalOutreach.__salentoOutreach || []).find((o) => o.reply_token === replyToken) || null;
}
