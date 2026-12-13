import { OutreachStatus } from '@/types/database';

const DEFAULT_FROM =
  process.env.EMAIL_FROM || 'Salento Dream <info@salentodream.eu>';
const INBOUND_DOMAIN =
  process.env.OUTREACH_INBOUND_DOMAIN || 'reply.salentodream.eu';

export function buildOutreachReplyTo(replyToken: string): string {
  if (process.env.OUTREACH_INBOUND_ENABLED === 'true') {
    return `outreach+${replyToken}@${INBOUND_DOMAIN}`;
  }
  return process.env.EMAIL_REPLY_TO || 'info@salentodream.eu';
}

export async function sendNotificationEmail(params: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.log(
      `[Email Dev Log] From: ${DEFAULT_FROM} | To: ${params.to} | Reply-To: ${params.replyTo || 'info@salentodream.eu'} | Subject: ${params.subject}`
    );
    return { sent: false, reason: 'dev-log-only' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: DEFAULT_FROM,
        to: [params.to],
        reply_to: params.replyTo || 'info@salentodream.eu',
        subject: params.subject,
        text: params.text,
      }),
    });
    if (!res.ok) {
      const errText = await res.text();
      console.error('Resend API error:', errText);
      return { sent: false, reason: errText };
    }
    return { sent: true };
  } catch (err) {
    console.error('Email notification error:', err);
    return { sent: false, reason: 'network-error' };
  }
}

export function generateOutreachEmailDraft(params: {
  companyName: string;
  city: string;
  startDate: string;
  endDate: string;
  profile: string;
  traineesRequested: number;
  hasMinors: boolean;
}): { subject: string; body: string } {
  const studentiLabel =
    params.traineesRequested === 1
      ? '1 studente tirocinante'
      : `${params.traineesRequested} studenti tirocinanti`;

  const minorNote = params.hasMinors
    ? '\nNota: uno o più studenti del gruppo sono minorenni; tutta la documentazione, l’assicurazione e il tutoraggio scolastico sono interamente gestiti dal nostro ente.'
    : '';

  const subject = `Proposta tirocinio Erasmus+ (${params.profile}) – ${params.city} (${params.startDate} / ${params.endDate})`;

  const body = `Gentile ${params.companyName},

siamo Salento Dream, ente di accoglienza nel Salento per programmi europei Erasmus+ VET.
Stiamo organizzando l'arrivo a ${params.city} di un gruppo di studenti spagnoli in mobilità formativa nel periodo ${params.startDate} – ${params.endDate}.

Vorremmo verificare la Vostra eventuale disponibilità ad ospitare ${studentiLabel} con profilo:
- ${params.profile}

Piena regolarità normativa (anche in caso di controlli ispettivi):
- Il tirocinio si svolge nell'ambito del Programma europeo Erasmus+ 2021–2027 (Regolamento UE 2021/817) come mobilità formativa transnazionale e non costituisce rapporto di lavoro subordinato.
- Prima dell'inizio viene sottoscritto regolare Learning Agreement / convenzione Erasmus+ tra scuola di invio, azienda ospitante e studente, con copertura assicurativa completa (infortuni e responsabilità civile) e documentazione sempre pronta da esibire in caso di eventuali controlli.${minorNote}

Vantaggi per la Vostra azienda:
- Zero costi e zero burocrazia: tutta la documentazione e il tutoraggio sono gestiti da Salento Dream.
- Visibilità gratuita: menzione e promozione della Vostra collaborazione nelle nostre campagne social, sul nostro canale YouTube e nella sezione Partner di salentodream.eu.
- Attestato ufficiale "Azienda Ospitante Erasmus+" rilasciato a fine percorso.

Qualora foste interessati o desideraste maggiori dettagli (orari, programma formativo, CV degli studenti), potete rispondere direttamente a questa email o contattarmi telefonicamente.

Restiamo a disposizione e porgiamo cordiali saluti,

Prof. Tommaso Scorrano
Team Salento Dream
Tel. 328 4520450
info@salentodream.eu
https://salentodream.eu`;

  return { subject, body };
}

export function classifyCompanyReply(replyText: string): {
  status: OutreachStatus;
  classification: string;
  suggestedReply: string;
} {
  const lower = replyText.toLowerCase();

  const unavailablePatterns = [
    'non siamo disponibili',
    'non possiamo',
    'al completo',
    'non ci è possibile',
    'purtroppo',
    'impossibilitati',
    'non abbiamo posto',
    'spiacenti',
  ];

  const availablePatterns = [
    'siamo disponibili',
    'disponibili',
    'volentieri',
    'con piacere',
    'va bene',
    'possiamo ospitare',
    'confermiamo',
    'ci interessa',
    'ok per',
  ];

  if (unavailablePatterns.some((p) => lower.includes(p))) {
    return {
      status: 'replied_unavailable',
      classification: 'Non disponibile',
      suggestedReply: `Gentili,\n\nvi ringraziamo molto per la celere risposta e la disponibilità nel riscontrarci.\nTerremo volentieri il vostro contatto per futuri arrivi Erasmus+ nel Salento.\n\nUn cordiale saluto,\nProf. Tommaso Scorrano\nTeam Salento Dream\nTel. 328 4520450`,
    };
  }

  if (availablePatterns.some((p) => lower.includes(p))) {
    return {
      status: 'replied_available',
      classification: 'Disponibile ad ospitare',
      suggestedReply: `Gentili,\n\nvi ringraziamo moltissimo per la disponibilità! In allegato/di seguito vi invieremo il CV dello studente e la bozza del Learning Agreement Erasmus+ con orari e attività previste.\nQuando possiamo sentirci telefonicamente 5 minuti per definire i dettagli?\n\nUn cordiale saluto,\nProf. Tommaso Scorrano\nTeam Salento Dream\nTel. 328 4520450`,
    };
  }

  return {
    status: 'needs_info',
    classification: 'Richiede maggiori informazioni',
    suggestedReply: `Gentili,\n\ngrazie per il riscontro! Ecco i dettagli principali del tirocinio Erasmus+:\n- Nessun costo per l'azienda ospitante\n- Copertura assicurativa completa INAIL/RC inclusa\n- Orario indicativo: 30-35 ore settimanali concordabili con voi\n\nRestiamo a disposizione per inviarvi i profili degli studenti o per una breve chiamata.\n\nCordiali saluti,\nProf. Tommaso Scorrano\nTeam Salento Dream\nTel. 328 4520450`,
  };
}
