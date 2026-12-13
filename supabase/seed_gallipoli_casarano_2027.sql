-- Seed: Arrivi Gallipoli PRO (12/03/2027 - 11/06/2027) & Casarano MAYO (09/05/2027 - 09/06/2027)
-- Eseguire in Supabase SQL Editor dopo schema.sql

INSERT INTO sectors (name) VALUES
  ('Microcomputer Systems and Networks'),
  ('Administrative Management'),
  ('Hairdressing and Hair Cosmetics'),
  ('Electromechanical Maintenance'),
  ('Assistance to People in Need of Care'),
  ('Auxiliary Nursing Care'),
  ('Carpentry and Furniture')
ON CONFLICT (name) DO NOTHING;

-- Arrival Batches
INSERT INTO arrival_batches (name, city, start_date, end_date, duration_days, notes)
VALUES
  ('GALLIPOLI PRO 2027', 'Gallipoli', '2027-03-12', '2027-06-11', 92, 'Volo VLC-BRI FR1610 / BRI-VLC FR1611 - 9 studenti ESFMB/STEPV'),
  ('CASARANO MAYO 2027', 'Casarano', '2027-05-09', '2027-06-09', 34, 'Volo VLC-BRI FR1610 / BRI-VLC FR1611 - 8 studenti (2 minorenni)');

-- Candidate Host Companies (Gallipoli & Casarano area)
INSERT INTO host_companies (name, sector_id, location, max_trainees, description, tasks, contact_email, contact_phone, website, address, notes)
VALUES
  ('DDM Informatica', (SELECT id FROM sectors WHERE name = 'Microcomputer Systems and Networks'), 'Parabita / Galatina', 2, 'Assistenza PC, server, NAS, reti cablate e Wi-Fi, sicurezza informatica (12 tecnici)', 'Riparazione PC, configurazione reti, backup, supporto sistemistico', 'info@ddminformatica.it', '0833 1938324', 'https://www.ddminformatica.it/', 'Via Ferruccio 4, 73052 Parabita (LE)', 'Email verificata'),
  ('PCNet Service', (SELECT id FROM sectors WHERE name = 'Microcomputer Systems and Networks'), 'Galatone (12 km da Gallipoli)', 2, 'Riparazione PC, consulenza IT, reti, backup e sicurezza', 'Assistenza hardware/software, reti LAN/Wi-Fi, backup', 'info@pcnet-service.it', '0833 864836', 'https://www.pcnet-service.it/', 'Via XX Settembre 60/62, 73044 Galatone (LE)', 'Email verificata - ottima per studenti IT Gallipoli'),
  ('Assitech Salento', (SELECT id FROM sectors WHERE name = 'Microcomputer Systems and Networks'), 'Galatina / Provincia di Lecce', 2, 'Reti informatiche, hardware, assistenza e sviluppo software', 'Configurazione reti, manutenzione hardware, supporto IT', '', '', 'https://www.assitechsalento.com/', 'Galatina (LE)', 'Verificare disponibilità sede'),
  ('Studio Commercialista Dott.ssa M.R. Antonazzo', (SELECT id FROM sectors WHERE name = 'Administrative Management'), 'Gallipoli', 1, 'Studio commercialista, revisione legale e consulenza del lavoro', 'Gestione documentale, contabilità base, archivio amministrativo', '', '', '', 'Gallipoli (LE)', 'Contatto locale Gallipoli'),
  ('Bianco e Casalino Consulenza Tributaria e Lavoro', (SELECT id FROM sectors WHERE name = 'Administrative Management'), 'Gallipoli', 1, 'Consulenza tributaria e del lavoro', 'Supporto ufficio amministrativo, fatturazione, archiviazione', '', '0833 276261', '', 'Gallipoli (LE)', 'Contatto telefonico diretto'),
  ('Tonio & Gina Parrucchieri', (SELECT id FROM sectors WHERE name = 'Hairdressing and Hair Cosmetics'), 'Gallipoli', 1, 'Salone parrucchieri nel centro di Gallipoli', 'Accoglienza clienti, lavaggio, supporto colorazione e styling', 'info@tonioegina.it', '0833 261868', 'https://tonioegina.it/', 'Corso Roma 40, Gallipoli (LE)', 'Email verificata - 4.8/5 su 221 recensioni'),
  ('Ralph Studio - Hair & Beauty', (SELECT id FROM sectors WHERE name = 'Hairdressing and Hair Cosmetics'), 'Gallipoli', 1, 'Salone parrucchieri e beauty su Corso Italia', 'Assistenza parrucchiere, trattamenti capelli, gestione postazione', '', '340 117 1218', 'https://www.treatwell.it/salone/ralph-studio/', 'Corso Italia 70, Gallipoli (LE)', '5/5 su 57 recensioni'),
  ('MP Impianti Snc', (SELECT id FROM sectors WHERE name = 'Electromechanical Maintenance'), 'Matino (10 km da Gallipoli)', 1, 'Impianti civili e industriali, automazioni, reti cablate, videosorveglianza', 'Supporto installazione e manutenzione quadri e impianti industriali', 'info@mpimpiantimatino.it', '', 'https://www.mpimpiantimatino.it/', 'Via Alcide De Gasperi 7/A, Matino (LE)', 'Email verificata - ottima per Elettromeccanica'),
  ('C.R. Elettromeccanica', (SELECT id FROM sectors WHERE name = 'Electromechanical Maintenance'), 'Parabita (11 km da Gallipoli)', 1, 'Motori elettrici e componenti elettromeccanici', 'Manutenzione motori elettrici e diagnostica elettromeccanica', '', '', '', 'Parabita (LE)', 'Specializzata in motori elettrici'),
  ('Complesso Poliriabilitativo e RSA Euroitalia', (SELECT id FROM sectors WHERE name = 'Assistance to People in Need of Care'), 'Casarano', 3, 'RSA, casa di cura riabilitativa e hospice accreditato ASL Lecce', 'Assistenza socio-sanitaria, supporto agli ospiti e al personale infermieristico', 'info@euroitalia.net', '0833 501384', 'https://www.euroitalia.net/', 'Strada Prov.le per Collepasso, Casarano (LE)', 'Email verificata - ideale sia per Care che per Auxiliary Nursing'),
  ('RSA Fondazione Edoardo Filograna', (SELECT id FROM sectors WHERE name = 'Assistance to People in Need of Care'), 'Casarano', 2, 'RSA Non Autosufficienti convenzionata ASL Lecce', 'Supporto assistenza di base agli anziani e attività socio-sanitarie', 'info@fondazionefilograna.it', '0833 504609', 'https://www.fondazionefilograna.it/', 'Viale Salvatore De Matteis 27, Casarano (LE)', 'Email verificata'),
  ('Centro Diagnostico Città di Casarano', (SELECT id FROM sectors WHERE name = 'Auxiliary Nursing Care'), 'Casarano', 1, 'Centro diagnostico e poliambulatorio medico', 'Accoglienza pazienti, supporto infermieristico ausiliario e preparazione ambulatori', '', '0833 501995', '', 'Via Santa Chiara, Casarano (LE)', 'Ideale per Expert in Auxiliary Nursing Care'),
  ('Studio Commercialista Dott.ssa Ivana Solidoro', (SELECT id FROM sectors WHERE name = 'Administrative Management'), 'Casarano', 2, 'Consulenza fiscale, societaria, amministrativa e contabile', 'Registrazione fatture, archivio amministrativo, supporto contabile', 'info@studiosolidorocommercialista.it', '0833 512617', 'http://www.studiosolidorocommercialista.it/', 'Casarano (LE)', 'Email verificata - studio strutturato a Casarano'),
  ('E-Consulenza Srl', (SELECT id FROM sectors WHERE name = 'Administrative Management'), 'Casarano', 2, 'Commercialisti e consulenti del lavoro (sedi Casarano e Cutrofiano)', 'Supporto gestione personale, contabilità e backoffice', '', '', 'https://www.econsulenza.net/', 'Casarano (LE)', 'Team multidisciplinare'),
  ('Studio Dr. Alberto Casarano', (SELECT id FROM sectors WHERE name = 'Administrative Management'), 'Casarano', 1, 'Dottore commercialista, revisore contabile e finanza agevolata', 'Supporto ufficio amministrativo e pratiche aziendali', '', '0833 915802', 'https://studiocasarano.com/', 'Casarano (LE)', 'Contatto telefonico diretto'),
  ('Garzia Arredamenti - Legno Design', (SELECT id FROM sectors WHERE name = 'Carpentry and Furniture'), 'Casarano', 2, 'Arredamento in legno su misura, ante grezze, taglio laser e CNC', 'Lavorazione legno, montaggio mobili, supporto produzione CNC', 'info@garzialegnodesign.it', '', 'https://garzialegnodesign.it/', 'Via Enzo Ferrari, Z.I., Casarano (LE)', 'Email verificata - top match per Carpentry and Furniture');
