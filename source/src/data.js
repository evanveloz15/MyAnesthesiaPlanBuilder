/* My Anesthesia Plan: the starting template, surgery list, usual plans, learning notes and the example day.
   Chip shorthand:  "Label | quick pick; quick pick => default text # 1,1.5,2 mg/kg r10 aw"
   r10 = round to 10, aw = always actual weight. */
{
const slug = s => s.toLowerCase().replace(/±/g, '').replace(/>/g, 'gt-').replace(/</g, 'lt-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const chip = str => {
  let c = { l: str, o: [] }, dose;
  if (str.includes(' # ')) [str, dose] = str.split(' # ');
  if (str.includes(' => ')) [str, c.d] = str.split(' => ');
  const [l, o] = str.split(' | ');
  c.l = l.trim(); c.id = slug(c.l) || 'x';
  c.o = o ? o.split(';').map(s => s.trim()).filter(Boolean) : [];
  if (dose) { const m = dose.match(/^([\d.,]+) (\w+)\/kg r([\d.]+)( aw)?$/); c.dose = { m: m[1].split(',').map(Number), u: m[2], r: +m[3], aw: !!m[4] }; }
  return c;
};
const B = (id, g, label, title, hint, chips, x = {}) => ({ id, g, label, title, hint, chips: chips.map(chip), ...x });

window.SHARED_DEFAULT = {
  id: 'shared', name: 'VPMIAME day sheet', v: 1,
  heads: { big: 'BIG PICTURE', patient: 'PATIENT', plan: 'PLAN · VPMIAME' },
  day: [['room', 'OR'], ['staff', 'Staff'], ['senior', 'Senior'], ['intern', 'Intern']].map(([id, l]) => ({ id, l })),
  fields: [['start', 'Start'], ['age', 'Age'], ['sex', 'Sex'], ['wt', 'Weight'], ['wtn', 'Weight from'], ['ht', 'Height'], ['pos', 'Position'], ['surg', 'Surgeon'],
    ['asa', 'ASA · METS'], ['npo', 'NPO'], ['block', 'Block?'], ['hgb', 'Hgb · Plt'], ['cr', 'Cr · K']].map(([id, l]) => ({ id, l })),
  writein: ['Wt', 'NPO', 'ASA', 'Mp', 'Last PO'],
  boxes: [
    B('airway', 'patient', 'Airway', 'AIRWAY', 'Mallampati · TMD · mouth opening · neck ROM · teeth · prior grade', [
      'Easy mask', 'Difficult mask | OPA; two-hand; LMA rescue', 'Grade 1 | DL; VL', 'Grade 2a | DL; VL', 'Grade 2b | DL; VL', 'Grade 3 | DL; VL', 'Prior tube | 6.5 ETT; 7.0 ETT; 7.5 ETT; 8.0 ETT; LMA 4; LMA 5',
      'Limited neck ROM | extension; rotation; symptoms with extension', 'Small mouth opening', 'Loose teeth | upper; lower', 'Dentures | upper; lower', 'Beard', 'Prior neck surgery or radiation', 'Neck mass or stridor', 'No prior anesthesia record found']),
    B('cardiac', 'patient', 'Cardiac', 'CARDIAC', 'CAD · HF · valves · arrhythmia · HTN · device · EKG/echo · METs', [
      'HTN | controlled; on ACEi/ARB; on CCB; on beta blocker; on diuretic', 'HLD', 'CAD | medically managed; stent; prior CABG; prior MI', 'Heart failure | reduced EF; preserved EF', 'Aortic stenosis | mild; moderate; severe', 'Other valve disease | MR; MS; AR; TR', 'AFib | rate controlled; on DOAC; on warfarin; prior ablation',
      'PVCs or other arrhythmia | symptomatic; prior ablation', 'Pacemaker / ICD | pacemaker; ICD; pacer dependent; checked in last 6 to 12 months', 'Pulmonary HTN', 'PFO or shunt', 'Denies angina', '>4 METs', '<4 METs', 'EKG | normal sinus; sinus brady; conduction delay; PVCs', 'Echo | normal EF; no significant valve disease']),
    B('pulm', 'patient', 'Pulm', 'PULM', 'OSA/STOP-BANG · asthma/COPD · home O2 · smoking', [
      'OSA | mild; moderate; severe; CPAP nightly; not using CPAP; CPAP use not in any note', 'Asthma | well controlled; not controlled; albuterol only; daily ICS/LABA; ever intubated; severity not in any note', 'COPD | daily inhalers; home O2', 'Recent URI | under 2 weeks; 2 to 6 weeks; still coughing', 'Smoker | current; former', 'Vapes nicotine', 'Home O2', 'Restrictive lung disease', 'No OSA, asthma or COPD']),
    B('gi', 'patient', 'GI', 'GI / ASPIRATION', 'GERD · GLP-1 (last dose) · full stomach', [
      'GERD | controlled on PPI; on H2 blocker; active symptoms; no meds', 'GLP-1 | weekly; daily; still increasing dose; nausea or early fullness', 'Gastroparesis', 'Hiatal hernia', 'Prior gastric or bariatric surgery', 'Full stomach', 'Liver disease | cirrhosis; varices; ascites', 'Denies GERD']),
    B('endo', 'patient', 'Endo', 'RENAL · ENDO · HEME', 'Cr/K · DM/A1c · anticoagulant (last dose) · Hgb/plt', [
      'Type 2 DM | no meds; oral meds; insulin; SGLT2i', 'Type 1 DM | insulin pump; basal + mealtime insulin', 'Hypothyroid | on levothyroxine; TSH normal', 'Hyperthyroid', 'CKD | stage 3; stage 4; dialysis', 'Chronic steroids | now; in past 3 months', 'Anticoagulant | DOAC; warfarin; heparin / LMWH', 'Antiplatelet | aspirin; clopidogrel', 'Bleeding disorder', 'Anemia', 'Low platelets', 'Obesity', 'Pregnant']),
    B('neuro', 'patient', 'Neuro', 'NEURO · MSK', 'stroke/TIA · seizure · baseline deficits · C-spine · positioning', [
      'Stroke / TIA | under 3 months ago; residual deficit; no deficit', 'Seizures | on meds; last over 1 year ago', 'C-spine disease | prior fusion; stenosis; radiculopathy', 'Low back pain | radiculopathy; prior fusion', 'Baseline weakness or numbness', 'Chronic pain | on opioids; on buprenorphine; gabapentinoid', 'Neuromuscular disease | myasthenia; MS; muscular dystrophy', 'Neuropathy', 'Anxiety', 'PTSD', 'Dementia', 'Migraine']),
    B('meds', 'patient', 'Meds', 'HOME MEDICATIONS · ALLERGIES', 'what to confirm day of surgery · conflicts between notes', [
      'Confirm taken DOS | CCB; beta blocker; statin; PPI; levothyroxine; inhalers; gabapentinoid', 'Confirm held | ACEi/ARB; diuretic; SGLT2i; GLP-1; stimulant; metformin', 'Confirm last dose | insulin (dose + time); anticoagulant; Viagra / Cialis; opioid; steroid', 'NKDA', 'Allergy | penicillin (rash); sulfa; latex; reaction unknown'], { sep: ': ' }),
    B('prior', 'patient', 'Prior', 'PRIOR ANESTHESIA', 'airway grade · nausea · MH / pseudocholinesterase family history', [
      'GA before, no problems reported', 'PONV / motion sickness', 'Malignant hyperthermia | personal; family', 'Pseudocholinesterase deficiency | personal; family', 'Emergence delirium', 'No family anesthesia problems', 'No prior records found']),
    B('labs', 'patient', 'Labs', 'LABS · STUDIES', 'normal unless abnormal', [
      'CBC normal', 'BMP normal', 'Hgb', 'Plt', 'Cr', 'K', 'Glucose', 'A1c', 'INR', 'None in chart', 'Ordered, no result seen'], { sep: ' ' }),

    B('v', 'plan', 'V', 'V · VASCULAR ACCESS', '# of PIVs · side · A-line? · T&S / T&C', ['1 PIV', '2 PIV', 'Large-bore PIV', 'A-line | before induction; after induction', 'Central line', 'T&S', 'T&C | 2 units']),
    B('p', 'plan', 'P', 'P · PREMED + POSITION', 'midazolam · antibiotic · scheduled block · position', [
      '± midazolam | 1 mg; 1–2 mg; 2 mg', 'Antibiotic per surgery', 'Cefazolin | 2 g; 3 g', 'Vancomycin | start early, needs about 1 h', 'Albuterol | 2–4 puffs', 'Glucose on arrival', 'Aprepitant | 40 mg PO', 'Scopolamine patch', 'Stress-dose steroid', 'Scheduled block'], { sep: ' ' }),
    B('m', 'plan', 'M', 'M · MONITORS', 'only what is different from standard', ['Twitch monitor', '5-lead', 'A-line', 'BIS', 'Hourly glucose', 'Nerve monitoring | NIM; MEP/SSEP', 'Defib pads on', 'Defibrillator in room', 'Cuff + pulse ox on non-operative arm', 'Foley']),
    B('i', 'plan', 'I', 'I · INDUCTION', 'agents + doses · RSI?', [
      'RSI', 'Ramp, head up', 'Fentanyl # 0.5,1,1.5,2 mcg/kg r10', 'Lidocaine # 1,1.5 mg/kg r10', 'Propofol # 1,1.5,2,2.5 mg/kg r10', 'Etomidate # 0.2,0.3 mg/kg r2', 'Ketamine # 1,2 mg/kg r10', 'Rocuronium # 0.6,1,1.2 mg/kg r5', 'Succinylcholine # 1,1.5 mg/kg r10 aw', 'Esmolol # 0.5 mg/kg r10', 'Mask induction'], { sep: ' ' }),
    B('a', 'plan', 'A', 'A · AIRWAY', 'ETT/LMA · size · DL/VL · backup · taping side', [
      'LMA | 3; 4; 5', 'ETT | 6.0; 6.5; 7.0; 7.5; 8.0', 'DL first, VL backup', 'VL first', 'Neutral neck', 'OPA, bougie, LMA in reach', 'Oral RAE', 'NIM tube | 6.0; 7.0; 8.0', 'Double-lumen tube', 'Awake intubation', 'Nasal cannula + CO2, LMA ready', 'Recheck tube after positioning'], { sep: ' ' }),
    B('m2', 'plan', 'M', 'M · MAINTENANCE', 'volatile/TIVA · opioid · paralytic · fluids', [
      'Sevo', 'Desflurane', 'TIVA | propofol 100–150 mcg/kg/min; remifentanil 0.05–0.2 mcg/kg/min', '± remifentanil', 'Propofol sedation | 25–75 mcg/kg/min', 'Dexmedetomidine', 'Low opioid', 'Spontaneous ventilation', 'Deepen before stimulation', 'Full paralysis', 'No more paralytic', 'Phenylephrine for low BP', 'Normal CO2', 'FiO2 ≤30% near cautery']),
    B('e', 'plan', 'E', 'E · EMERGENCE / EXTUBATION', 'awake/deep · reversal · nausea prevention', [
      'Ondansetron | 4 mg', 'Dexamethasone | 4 mg; 8 mg', 'Skip dexamethasone (glucose)', 'Droperidol | 0.625 mg', 'Sugammadex by twitches | 2 mg/kg if ≥2; 4 mg/kg if deep', 'Neostigmine + glycopyrrolate', 'LMA out awake', 'Awake, head up', 'Smooth awake extubation', 'Deep extubation', 'Stay intubated'], { sep: ' ' }),
    B('post', 'plan', 'Post-op', 'POST-OP', 'pain plan · dispo (PACU / floor / ICU)', [
      'Acetaminophen', 'Ketorolac per surgeon', 'Pain: surgeon-dependent', 'Methadone given', 'Home meds for pain', 'OSA monitoring in PACU', 'Glucose in PACU', 'Home', 'Floor', 'Home vs floor', 'ICU']),

    B('ifthen', 'end', 'If → then', 'CASE CONSIDERATIONS · ACTION PLAN', 'issue → action · about 3 per case', [
      'Laryngospasm => jaw thrust, CPAP, propofol, sux', 'Wheeze / bronchospasm => deepen, albuterol; severe → epi', 'Low BP | vasopressin if not responding (ACEi/ARB) => phenylephrine', 'Desats on induction => OPA, 2-hand mask, then VL or LMA', 'HR drops with stimulation => stop, glycopyrrolate / atropine', 'Glucose >180 => insulin protocol', 'Glucose <70 => D50 25 mL, recheck 15 min',
      'More PVCs => deepen, fix CO2 / K / Mg', 'Chest pain or ST change => check last Viagra/Cialis before nitro', 'Foley discomfort / bladder spasm => reassure, antispasmodic per Urology', 'EBL >1,500 mL => redose antibiotic, check Hgb', 'Neck hematoma => call ENT, open wound at bedside, intubate', 'Low BP sitting up => lower head, pressor; check BP at ear level', 'Malignant hyperthermia => stop volatile, call for help, dantrolene 2.5 mg/kg', 'Airway fire => gases off, ETT out, saline'], { sep: ' → ', list: 1, side: 'R', head: 'IF → THEN' }),
    B('recheck', 'end', 'Recheck at bedside', 'CHART 2ND LOOK / CONFIRM ON DOS AT BEDSIDE', 'unconfirmed facts to check', [
      'Wheeze · last albuterol', 'Recent URI', 'Reflux, nausea or early fullness today', 'Last insulin: dose and time', 'Last GLP-1 dose', 'Last anticoagulant dose', 'CPAP at home?', 'Last Viagra / Cialis', 'Palpitations, dizziness, syncope', 'Baseline numbness or weakness', 'Neck ROM, mouth opening', 'PONV with past procedures?', 'Height + weight DOS', 'Prior anesthesia record'], { mark: '☐', list: 1, side: 'L', head: 'RECHECK AT BEDSIDE' }),
    B('ask', 'end', 'Ask at Team STEPPS / attending', 'DISCUSS AND VERIFY WITH ATTENDING OR SENIOR RESIDENT', 'decisions that are their call · ask before the case', [
      'RSI or standard induction?', 'LMA vs ETT?', 'Antibiotic choice', 'Will the surgeon inject local?', 'Paralysis OK with the surgeon?', 'A-line?', 'Expected blood loss, T&S?', 'Repeat EKG or labs?', 'Home vs floor?', 'ASA class in the note right?', 'How are these cases usually done here?'], { mark: '☐', list: 1, side: 'B', head: 'ASK AT TEAM STEPPS / ATTENDING' }),
    B('why', 'end', 'Rationale', 'RATIONALE', 'one line per decision · decision: reason · prints on the Case Plan sheet', [
      'RSI => aspiration risk', 'LMA => short case, low aspiration risk', 'VL first => prior difficult view', 'TIVA => high nausea risk', 'Awake extubation => OSA', 'Low opioid => OSA', 'No paralytic => nerve monitoring'], { sep: ': ', list: 1, side: 'R', day: 0, head: 'RATIONALE' }),
    B('goals', 'end', 'My learning goals', 'MY LEARNING GOALS', '1 or 2 per case · prints on your copy only', [
      'Smooth LMA on the first try', 'VL with the neck kept neutral', 'Know laryngospasm treatment cold', 'Prevent and treat bronchospasm', 'Go light on opioids with OSA', 'Explain my induction choice in one line', 'Manage insulin + glucose while NPO'], { mark: '★', list: 1, mine: 1, side: null, head: 'MY LEARNING GOALS' })
  ],
  room: [['Machine', 'auto check · backup O2 tank full + wrench · Ambu bag · leak test · CO2 absorbent · vaporizers full · scavenger'], ['Suction', 'Yankauer at head, within reach'], ['Monitors', 'standard ASA (right cuff size) ± A-line zeroed · BIS'], ['Airway', 'ETT · LMA · DL + VL · bougie · OPA/NPA · bite block · tape'], ['IV', 'fluids spiked · 2nd IV kit · extension · fluid warmer PRN'], ['Drugs', 'labeled · induction · NMB + reversal · antibiotic · pressors · epi, atropine, sux'], ['Something else', 'Bair Hugger · twitch monitor · tube tree · positioning pads · transport O2 tank · MH cart']],
  starters: {},
  ref: [
    ['INDUCTION', ['Propofol 1.5–2.5 mg/kg (elderly/frail 1–1.5)', 'Etomidate 0.2–0.3 mg/kg', 'Ketamine 1–2 mg/kg', 'Fentanyl 1–3 mcg/kg', 'Lidocaine 1–1.5 mg/kg', 'Midazolam premed 1–2 mg']],
    ['NEUROMUSCULAR BLOCKERS', ['Succinylcholine 1–1.5 mg/kg (actual wt)', '   Laryngospasm 0.1–0.5 mg/kg', '   label 0.3–1.1 · IM 3–4 mg/kg, max 150 mg', 'Rocuronium 0.6 mg/kg · RSI 1–1.2 mg/kg*', 'Vecuronium 0.1 mg/kg', 'Cisatracurium 0.15–0.2 mg/kg', '*obese: label uses actual wt, many use ideal']],
    ['REVERSAL', ['Sugammadex (actual wt): 2 mg/kg ≥2 twitches', '   4 mg/kg deep (post-tetanic count 1–2)', '   16 mg/kg immediate (after RSI dose)', 'Neostigmine 0.03–0.07 mg/kg (max 5 mg)', '   + glycopyrrolate 0.2 mg per 1 mg', '   only at shallow block (TOF ratio 0.4–0.9)', 'Goal: quantitative TOF ratio ≥0.9', 'Naloxone 40–100 mcg q2–3 min (label 100–200)']],
    ['NAUSEA PREVENTION', ['Risk factors: female · nonsmoker ·', '   hx PONV/motion sickness · post-op opioids', 'Dexamethasone 4–8 mg after induction', 'Ondansetron 4 mg at end', 'Droperidol 0.625 mg at end (QT boxed warning)', 'Scopolamine patch · aprepitant 40 mg PO']],
    ['INFUSIONS · ANESTHETIC', ['Propofol TIVA 100–200 mcg/kg/min', '   sedation 25–75 mcg/kg/min (10 mg/mL)', 'Remifentanil GA 0.05–0.2 mcg/kg/min', '   label range 0.05–2 · sedation 0.025–0.1', 'Dexmedetomidine load 0.5–1 mcg/kg over 10 min', '   then 0.2–0.7 mcg/kg/h (procedural up to 1)', 'Ketamine analgesic 0.1–0.3 mg/kg/h (max 1)', 'Lidocaine ≤1.5 mg/kg over 10 min, then ≤1.5 mg/kg/h', '   ideal wt · max 24 h · not within 4 h of a block', 'Rocuronium 10–12 mcg/kg/min (range 4–16)', 'Cisatracurium 1–2 mcg/kg/min', 'Fentanyl 0.5–2 mcg/kg/h']],
    ['INFUSIONS · VASOACTIVE', ['Phenylephrine 10–100 mcg/min (label start 10–35,', '   max 200)', 'Norepinephrine 2–20 mcg/min (0.02–0.3 mcg/kg/min)', 'Epinephrine 1–10 mcg/min (0.01–0.1 mcg/kg/min)', 'Vasopressin 0.01–0.04 U/min', 'Dobutamine 2–20 mcg/kg/min', 'Milrinone 0.375–0.75 mcg/kg/min', 'Nitroglycerin 5–200 mcg/min', 'Nicardipine 5 mg/h, +2.5 q5–15 min, max 15', 'Clevidipine 1–2 mg/h, double q90 s, usual max 16', '   (limited data to 32)', 'Esmolol 500 mcg/kg load, then 50–300 mcg/kg/min']],
    ['PUSH PRESSORS', ['Phenylephrine 40–100 mcg q1–2 min (100 mcg/mL)', 'Ephedrine 5–10 mg (5 mg/mL), max 50 mg total', 'Epinephrine 10–20 mcg (10 mcg/mL)', 'Vasopressin 0.5–1 U (on ACEi/ARB)', 'Glycopyrrolate 0.2 mg', 'Atropine 1 mg (repeat to 3 mg)', 'Dilutions: confirm against Pyxis']],
    ['BP / RATE CONTROL', ['Esmolol 0.5 mg/kg (10–20 mg)', 'Labetalol 5–10 mg', 'Metoprolol 1–5 mg', 'Hydralazine 5–10 mg']],
    ['LOCAL ANESTHETIC MAX', ['Lidocaine 4.5 mg/kg · 7 with epi', 'Bupivacaine 2–2.5 mg/kg plain', 'Ropivacaine 3 mg/kg']],
    ['MAC (age 40)', ['Sevoflurane ~2 · desflurane ~6', 'Isoflurane 1.2 · N2O 104', 'MAC falls ~6% per decade']],
    ['CALCULATIONS', ['Ideal wt: men 50, women 45.5', '   + 2.3 kg per inch over 5 ft', 'Adjusted wt = ideal + 0.4 × (actual – ideal)', 'Maintenance 4-2-1 (40 + kg mL/h if >20 kg)', 'NPO deficit = maintenance × hours NPO', 'Blood volume: men 70, women 65 mL/kg', 'Allowable loss = blood vol × (Hct start –', '   Hct target) / Hct start', '1 unit pRBC raises Hgb ~1 g/dL']],
    ['EMERGENCIES', ['Malignant hyperthermia: stop volatile,', '   100% O2 ≥10 L/min, charcoal filters, MH cart ·', '   dantrolene 2.5 mg/kg, repeat to response;', '   may need >10 mg/kg, no response → rethink', '   MH hotline 800-644-9737', 'Anaphylaxis: stop trigger, 100% O2 ·', '   epi IV 10–20 mcg (moderate), 50–100 mcg', '   (life-threatening); no response → 50 or 200', '   no IV: epi 0.5 mg IM · fluids 500–1,000 mL', '   >3 boluses → epi infusion', 'Laryngospasm: jaw thrust + CPAP 100%,', '   propofol 0.5–1 mg/kg → succinylcholine', 'Bronchospasm: deepen, 100% O2,', '   albuterol, epi if severe', 'Local anesthetic toxicity: stop, airway,', '   lipid 20%: >70 kg 100 mL bolus, then', '   200–250 mL over 15–20 min;', '   <70 kg 1.5 mL/kg, then 0.25 mL/kg/min', '   epi ≤1 mcg/kg · no vasopressin']],
    ['SHOULDER / BEACH CHAIR', ['Brain MAP ~0.75 mmHg lower per cm', '   above cuff → correct to tragus', 'Cuff + pulse ox on non-operative arm', 'Disconnect circuit when sitting up', 'Bezold-Jarisch → supine, pressor, epi', 'Interscalene → ipsilateral phrenic palsy']],
    ['EXTUBATION (AWAKE)', ['Follows commands · TOF ratio ≥0.9', 'Tidal vol >5 mL/kg · regular RR · SpO2 OK', 'Hemodynamically stable · temp >35.5 °C']],
    ['RSI / PEDS', ['Pre-O2 to end-tidal O2 ≥0.9', '   (3 min or 8 deep breaths)', 'Peds cuffed ETT: age/4 + 3.5', 'Depth at lip ≈ 3 × ETT size']],
    ['KEY', ['ASA I healthy · II mild · III severe ·', '   IV threat to life · V moribund · E emergency', 'METs <4 = poor (<1 flight of stairs)', 'STOP-BANG 0–2 low · 3–4 intermediate · ≥5 high', 'Apfel nausea risk 0–4 ≈ 10/20/40/60/80%', 'Mallampati I pillars · II uvula · III base · IV palate']],
    ['SOURCES · checked Dec 28, 2026', ['Doses and infusions: FDA labels · reversal: ASA 2023 · nausea: Fourth Consensus 2020 · MH: MHAUS · local toxicity: ASRA 2020 dosing', 'Anaphylaxis: ANZCA 2022, Resus Council UK · ketamine: ASRA/AAPM/ASA 2018 · lidocaine infusion: Anaesthesia 2021', 'Not yet reviewed by staff']]
  ]
};

/* Surgery picker: category -> [name, usual position, usual-plan key] */
window.PROCS = {
  'Urology': [['Cystoscopy', 'Lithotomy', 'cysto'], ['Cystoscopy + urethral dilation', 'Lithotomy', 'cysto'], ['Cystoscopy + stent', 'Lithotomy', 'cysto'], ['Bulkamid injection', 'Lithotomy', 'cysto'], ['Ureteroscopy + laser lithotripsy', 'Lithotomy'], ['TURP', 'Lithotomy'], ['TURBT', 'Lithotomy'], ['Penile prosthesis', 'Supine'], ['Vasectomy', 'Supine'], ['Hydrocelectomy', 'Supine'], ['Robotic prostatectomy', 'Steep Trendelenburg', 'lap'], ['Nephrectomy', 'Lateral'], ['PCNL', 'Prone']],
  'Ortho · Shoulder': [['Shoulder arthroscopy, rotator cuff repair', 'Beach chair', 'beach'], ['Shoulder arthroscopy, labral repair', 'Beach chair', 'beach'], ['Total shoulder arthroplasty', 'Beach chair', 'beach'], ['Reverse total shoulder arthroplasty', 'Beach chair', 'beach'], ['Clavicle ORIF', 'Beach chair', 'beach']],
  'Ortho · Hip and knee': [['Knee arthroscopy', 'Supine'], ['ACL reconstruction', 'Supine'], ['Total knee arthroplasty', 'Supine'], ['Total hip arthroplasty', 'Lateral'], ['Hip arthroscopy', 'Supine'], ['Hip fracture fixation', 'Supine']],
  'Ortho · Hand, foot, trauma': [['Carpal tunnel release', 'Supine'], ['Distal radius ORIF', 'Supine'], ['Ankle ORIF', 'Supine'], ['Bunionectomy', 'Supine'], ['Achilles repair', 'Prone']],
  'Spine and neuro': [['ACDF', 'Supine'], ['Lumbar microdiscectomy', 'Prone'], ['Lumbar laminectomy', 'Prone'], ['Posterior lumbar fusion', 'Prone'], ['Posterior cervical fusion', 'Prone'], ['Craniotomy', 'Supine'], ['VP shunt', 'Supine']],
  'ENT': [['Tonsillectomy + adenoidectomy', 'Supine'], ['Thyroid lobectomy', 'Supine', 'thyroid'], ['Total thyroidectomy', 'Supine', 'thyroid'], ['Parathyroidectomy', 'Supine', 'thyroid'], ['Septoplasty', 'Supine'], ['Sinus surgery (FESS)', 'Supine'], ['Direct laryngoscopy + injection', 'Supine'], ['Laryngoplasty', 'Supine'], ['Tympanoplasty', 'Supine'], ['Ear tubes', 'Supine'], ['Neck dissection', 'Supine']],
  'General surgery': [['Laparoscopic cholecystectomy', 'Supine', 'lap'], ['Laparoscopic appendectomy', 'Supine', 'lap'], ['Laparoscopic inguinal hernia repair', 'Supine', 'lap'], ['Open inguinal hernia repair', 'Supine'], ['Ventral hernia repair', 'Supine'], ['Bowel resection', 'Lithotomy'], ['Sleeve gastrectomy', 'Supine', 'lap'], ['Anal exam under anesthesia', 'Prone'], ['Port placement', 'Supine'], ['Exploratory laparotomy', 'Supine']],
  'Breast and plastics': [['Breast lumpectomy', 'Supine'], ['Mastectomy', 'Supine'], ['Breast reduction', 'Supine'], ['Breast reconstruction', 'Supine'], ['Abdominoplasty', 'Supine'], ['Soft tissue excision', 'Supine']],
  'GYN and OB': [['Hysteroscopy + D&C', 'Lithotomy', 'cysto'], ['Laparoscopic hysterectomy', 'Lithotomy', 'lap'], ['Robotic myomectomy', 'Steep Trendelenburg', 'lap'], ['Diagnostic laparoscopy', 'Lithotomy', 'lap'], ['Bilateral salpingectomy', 'Lithotomy', 'lap'], ['Cesarean delivery', 'Supine, left tilt']],
  'Cardiac, thoracic, vascular': [['CABG', 'Supine'], ['Valve repair or replacement', 'Supine'], ['VATS', 'Lateral'], ['Carotid endarterectomy', 'Supine'], ['AV fistula', 'Supine'], ['EVAR', 'Supine'], ['Ablation / EP study', 'Supine']],
  'Eye, dental, OMFS': [['Cataract', 'Supine'], ['Strabismus repair', 'Supine'], ['Vitrectomy', 'Supine'], ['Dental rehabilitation', 'Supine'], ['Orthognathic surgery', 'Supine'], ['Mandible ORIF', 'Supine']],
  'Outside the OR': [['EGD', 'Left lateral'], ['Colonoscopy', 'Left lateral'], ['ERCP', 'Prone'], ['MRI under anesthesia', 'Supine'], ['IR procedure', 'Supine'], ['Cardioversion', 'Supine']],
  'Other': []
};

/* Usual plans, no doses: they tick options, the weight-based doses stay your choice */
window.STARTERS = {
  cysto: { name: 'Short scope with LMA', c: { v: ['1-piv'], p: ['midazolam', 'antibiotic-per-surgery'], i: ['fentanyl', 'lidocaine', 'propofol'], a: ['lma'], m2: ['sevo', 'spontaneous-ventilation', 'deepen-before-stimulation'], e: ['ondansetron', 'dexamethasone', 'lma-out-awake'], post: ['acetaminophen', 'home'], ifthen: ['laryngospasm', 'hr-drops-with-stimulation'] } },
  beach: { name: 'Shoulder, beach chair', c: { v: ['1-piv'], p: ['midazolam', 'scheduled-block', 'antibiotic-per-surgery'], m: ['twitch-monitor', 'cuff-pulse-ox-on-non-operative-arm'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'recheck-tube-after-positioning'], m2: ['sevo', 'phenylephrine-for-low-bp'], e: ['ondansetron', 'dexamethasone', 'sugammadex-by-twitches', 'smooth-awake-extubation'], post: ['acetaminophen', 'home'], ifthen: ['low-bp-sitting-up'] } },
  thyroid: { name: 'Thyroid with nerve monitor', c: { v: ['2-piv'], p: ['midazolam'], m: ['twitch-monitor', 'nerve-monitoring'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['nim-tube', 'vl-first', 'recheck-tube-after-positioning'], m2: ['tiva', 'no-more-paralytic'], e: ['ondansetron', 'dexamethasone', 'sugammadex-by-twitches', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home-vs-floor'], ifthen: ['neck-hematoma'], ask: ['paralysis-ok-with-the-surgeon'], why: ['no-paralytic'] } },
  lap: { name: 'Laparoscopic or robotic', c: { v: ['1-piv'], p: ['midazolam', 'antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'recheck-tube-after-positioning'], m2: ['sevo', 'full-paralysis'], e: ['ondansetron', 'dexamethasone', 'sugammadex-by-twitches', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home'], ifthen: ['hr-drops-with-stimulation'] } }
};

/* What a ticked option points to: [option, then suggest these box:option] */
window.LINKS = [
  ['pulm:asthma', 'p:albuterol ifthen:wheeze-bronchospasm recheck:wheeze-last-albuterol m2:deepen-before-stimulation goals:prevent-and-treat-bronchospasm'],
  ['pulm:copd', 'p:albuterol ifthen:wheeze-bronchospasm recheck:wheeze-last-albuterol'],
  ['pulm:recent-uri', 'ifthen:laryngospasm ifthen:wheeze-bronchospasm recheck:recent-uri'],
  ['pulm:osa', 'm2:low-opioid e:awake-head-up post:osa-monitoring-in-pacu recheck:cpap-at-home ask:home-vs-floor why:low-opioid goals:go-light-on-opioids-with-osa'],
  ['gi:gerd', 'recheck:reflux-nausea-or-early-fullness-today ask:rsi-or-standard-induction'],
  ['gi:glp-1', 'recheck:last-glp-1-dose recheck:reflux-nausea-or-early-fullness-today ask:rsi-or-standard-induction i:rsi'],
  ['gi:gastroparesis', 'i:rsi a:ett ask:rsi-or-standard-induction'], ['gi:full-stomach', 'i:rsi a:ett why:rsi'],
  ['endo:type-2-dm', 'p:glucose-on-arrival m:hourly-glucose ifthen:glucose-gt-180 post:glucose-in-pacu recheck:last-insulin-dose-and-time goals:manage-insulin-glucose-while-npo'],
  ['endo:type-1-dm', 'p:glucose-on-arrival m:hourly-glucose ifthen:glucose-gt-180 ifthen:glucose-lt-70 post:glucose-in-pacu recheck:last-insulin-dose-and-time'],
  ['endo:anticoagulant', 'recheck:last-anticoagulant-dose'], ['endo:chronic-steroids', 'p:stress-dose-steroid p:glucose-on-arrival'], ['endo:obesity', 'i:ramp-head-up a:opa-bougie-lma-in-reach'],
  ['cardiac:cad', 'm:5-lead ifthen:chest-pain-or-st-change recheck:last-viagra-cialis'], ['cardiac:pvcs-or-other-arrhythmia', 'm:5-lead ifthen:more-pvcs m2:normal-co2 recheck:palpitations-dizziness-syncope ask:repeat-ekg-or-labs'], ['cardiac:afib', 'm:5-lead recheck:last-anticoagulant-dose'], ['cardiac:htn:on ACEi/ARB', 'm2:phenylephrine-for-low-bp ifthen:low-bp'], ['cardiac:aortic-stenosis', 'v:a-line m2:phenylephrine-for-low-bp ifthen:low-bp ask:a-line'], ['cardiac:heart-failure', 'v:a-line ask:a-line m2:phenylephrine-for-low-bp'], ['cardiac:pacemaker-icd', 'm:defib-pads-on'],
  ['airway:difficult-mask', 'a:opa-bougie-lma-in-reach i:ramp-head-up ifthen:desats-on-induction recheck:neck-rom-mouth-opening'], ['airway:grade-3', 'a:vl-first a:opa-bougie-lma-in-reach why:vl-first'], ['airway:limited-neck-rom', 'a:vl-first a:neutral-neck recheck:neck-rom-mouth-opening'],
  ['neuro:c-spine-disease', 'a:vl-first a:neutral-neck recheck:baseline-numbness-or-weakness goals:vl-with-the-neck-kept-neutral'], ['neuro:chronic-pain', 'post:home-meds-for-pain'],
  ['prior:ponv-motion-sickness', 'e:ondansetron e:dexamethasone p:aprepitant m2:tiva why:tiva'], ['prior:malignant-hyperthermia', 'm2:tiva'],
  ['i:rocuronium', 'm:twitch-monitor e:sugammadex-by-twitches'], ['a:lma', 'e:lma-out-awake ifthen:laryngospasm why:lma goals:smooth-lma-on-the-first-try'], ['i:rsi', 'a:ett why:rsi'], ['a:nim-tube', 'm:nerve-monitoring m2:no-more-paralytic']
];

/* Learning notes in our own words. read = Morgan & Mikhail chapter title (numbers change by edition) */
const MM = 'Morgan & Mikhail: ';
window.LEARN = {
  'pulm:osa': ['Opioids and sedatives worsen obstruction after surgery. Go light, reverse fully, extubate awake, recover head up.', '', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'pulm:asthma': ['Bronchospasm usually comes from touching the airway while light. Deepen first; propofol and ketamine are kinder to the airway than desflurane.', '', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'pulm:copd': ['Give time to exhale: slower rate, longer expiratory time. Low BP after intubation can be trapped air, so disconnect and look.', '', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'pulm:recent-uri': ['The airway can stay reactive for about 6 weeks after a cold. Expect laryngospasm, bronchospasm and desaturation, most of all in children within 2 weeks.', 'Society for Pediatric Anesthesia, question of the week', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'gi:gerd': ['Ask about symptoms, not the diagnosis. Reflux lying flat or active today changes the airway plan more than controlled GERD on a PPI.', '', MM + 'Preoperative Assessment'],
  'gi:glp-1': ['A normal fast can still leave a full stomach. Risk is higher while the dose is going up, at higher or weekly doses, and with GI symptoms. Options: 24 h liquid diet, gastric ultrasound, RSI.', 'Multisociety GLP-1 guidance (ASA and others), 2024', MM + 'Preoperative Assessment'],
  'cardiac:cad': ['Fast heart rate is the enemy: it raises demand and cuts the diastolic time that feeds the coronaries. Blunt laryngoscopy, protect diastolic BP.', '', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:heart-failure': ['Avoid sudden drops in contractility and fluid overload. Smaller, slower induction doses; circulation time is long, so wait before giving more. An ACEi or ARB for reduced EF is reasonable to continue.', 'AHA/ACC perioperative guideline, 2024 (ACEi part)', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:aortic-stenosis': ['Keep sinus rhythm, a normal to slow rate, and SVR. Treat low BP early with phenylephrine: coronary flow depends on it.', 'OpenAnesthesia; MGH Clinical Anesthesia Procedures', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:afib': ['Know the rate, the anticoagulant and the last dose. The last dose decides whether a spinal, epidural or deep block is on the table.', '', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:pvcs-or-other-arrhythmia': ['New or more PVCs under anesthesia: look for light anesthesia, low O2, abnormal CO2, low K or Mg, and ischemia before reaching for a drug.', '', MM + 'Cardiovascular Monitoring'],
  'cardiac:pacemaker-icd': ['Know the device, why it is there, whether the patient depends on it, and the last check. A magnet usually makes a pacemaker pace without sensing; on an ICD it usually only turns off shocks. Some leadless pacemakers ignore a magnet.', 'AHA/ACC guideline, 2024; HRS; APSF', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:htn': ['Patients on an ACEi or ARB drop their BP more after induction. If it is only for controlled hypertension, stopping 24 h before may help. If phenylephrine and ephedrine do not work, think vasopressin.', 'AHA/ACC perioperative guideline, 2024', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'endo:type-2-dm': ['Autonomic neuropathy means slow stomach and unstable BP. Keep glucose 100 to 180; dexamethasone raises it. SGLT2 inhibitors should be off 3 to 4 days before.', 'ADA Standards of Care, 2026; AHA/ACC guideline, 2024', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:type-1-dm': ['Never stop basal insulin fully: ketoacidosis can happen even while NPO. Check glucose hourly and keep it 100 to 180.', 'ADA Standards of Care, 2026 (glucose range)', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:hypothyroid': ['Mild, treated disease is fine to proceed. Untreated severe disease means low output, slow stomach, low temperature and slow wake-up.', '', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:ckd': ['Check K before succinylcholine. Avoid morphine and meperidine because their metabolites build up. Cisatracurium does not need the kidney.', 'FDA labels: morphine, meperidine, cisatracurium', MM + 'Anesthesia for Patients with Kidney Disease'],
  'endo:chronic-steroids': ['Low BP that ignores fluid and pressors can be adrenal insufficiency. Think stress dose with long steroid courses and bigger surgery.', '', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'neuro:stroke-tia': ['Elective surgery usually waits at least 3 months after a stroke. Document the baseline exam so a new deficit can be recognized.', 'AHA/ACC perioperative guideline, 2024', MM + 'Anesthesia for Patients with Neurological & Psychiatric Diseases'],
  'neuro:seizures': ['Continue seizure meds the morning of surgery. Long-term phenytoin or carbamazepine shortens rocuronium, so watch the twitches.', 'FDA label: rocuronium', MM + 'Anesthesia for Patients with Neurological & Psychiatric Diseases'],
  'neuro:c-spine-disease': ['Keep the neck in the position that is comfortable awake. VL needs less movement. Write down the deficits before you go to sleep.', '', MM + 'Airway Management'],
  'neuro:chronic-pain': ['Continue baseline opioids and buprenorphine, then add non-opioids. Stopping buprenorphine makes pain control harder.', 'ASRA multisociety panel, 2021', MM + 'Perioperative Pain Management & Enhanced Outcomes'],
  'neuro:neuromuscular-disease': ['Myasthenia: resistant to succinylcholine, very sensitive to rocuronium. Muscular dystrophy: avoid succinylcholine and volatile.', 'FDA labels: rocuronium, succinylcholine', MM + 'Anesthesia for Patients with Neuromuscular Disease'],
  'airway:difficult-mask': ['Plan the rescue before induction: ramp, OPA, two hands, LMA. Say out loud when you will move to the next step.', '', MM + 'Airway Management'],
  'airway:grade-3': ['Start with the best first look, not the third. VL, bougie and an LMA in reach, and limit attempts.', '', MM + 'Airway Management'],
  'prior:ponv-motion-sickness': ['Count risk factors: female, nonsmoker, PONV or motion sickness, post-op opioids. 1 or 2: give two agents. More than 2: three or four, plus TIVA.', 'Fourth PONV consensus guideline, 2020', MM + 'Postanesthesia Care'],
  'prior:malignant-hyperthermia': ['No volatile, no succinylcholine. Flush the machine or use charcoal filters, use TIVA, and know where the dantrolene is.', 'MHAUS recommendations', MM + 'Thermoregulation, Hypothermia, & Malignant Hyperthermia'],
  'prior:pseudocholinesterase-deficiency': ['Succinylcholine can last hours. Use rocuronium with sugammadex ready. If it was given, keep asleep and ventilated until twitches return.', '', MM + 'Neuromuscular Blocking Agents'],
  'starter:beach': ['Brain BP is lower than arm BP when sitting: about 0.75 mmHg per cm of height. Correct to the ear before you call the pressure fine.', 'APSF', MM + 'Anesthesia for Orthopedic Surgery'],
  'starter:thyroid': ['Nerve monitoring only works if the cords can move, so a small dose of rocuronium once, then none. Recheck the tube after neck extension. Neck hematoma: open the wound first.', '', MM + 'Anesthesia for Otorhinolaryngology-Head & Neck Surgery'],
  'starter:lap': ['Gas going in can cause sudden bradycardia from peritoneal stretch: ask for release, then glycopyrrolate or atropine. Recheck the tube after Trendelenburg; it can slip into the right mainstem.', '', MM + 'Airway Management'],
  'starter:cysto': ['Short and very stimulating, then nothing. Be deep before the scope goes in or expect movement and laryngospasm.', '', MM + 'Anesthesia for Genitourinary Surgery']
};

/* Made-up example day */
const P = (...ids) => Object.fromEntries(ids.map(x => { const [id, k, d] = x.split('~'); return [id, { k: k ? k.split(';') : [], ...(d ? { d } : {}) }]; }));
window.EXAMPLE = {
  f: { room: '7', staff: 'Rivera', senior: 'Okafor', intern: 'Lane', goal: 'Present each patient in under 1 min, ending with my plan and biggest worry' },
  cases: [
    { f: { proc: 'Shoulder arthroscopy, rotator cuff repair', cat: 'Ortho · Shoulder', start: '07:30', age: '58', sex: 'M', wt: '104', ht: '178', pos: 'Beach chair', surg: 'Haddad', asa: 'III · >4', block: 'Interscalene' }, st: 'beach',
      v: { airway: { c: P('easy-mask', 'grade-2a~DL', 'prior-tube~7.5 ETT') }, cardiac: { c: P('htn~on ACEi/ARB', 'gt-4-mets') }, pulm: { c: P('osa~moderate;not using CPAP') }, gi: { c: P('denies-gerd') }, endo: { c: P('type-2-dm~oral meds') }, meds: { c: P('confirm-held~ACEi/ARB;metformin', 'nkda') }, labs: { c: P('bmp-normal', 'a1c~~7.1') },
        big: { t: 'R rotator cuff tear · HTN on ACEi · moderate OSA, not using CPAP · type 2 DM on oral meds · NKDA' },
        v: { c: P('1-piv') }, p: { c: P('midazolam~1 mg', 'scheduled-block~~R interscalene', 'cefazolin~2 g') }, m: { c: P('twitch-monitor', 'cuff-pulse-ox-on-non-operative-arm') }, i: { c: P('ramp-head-up', 'fentanyl~1', 'lidocaine~1', 'propofol~1.5;2', 'rocuronium~0.6') }, a: { c: P('ett~7.5', 'dl-first-vl-backup') }, m2: { c: P('sevo', 'low-opioid', 'phenylephrine-for-low-bp') }, e: { c: P('ondansetron~4 mg', 'dexamethasone~4 mg', 'sugammadex-by-twitches~2 mg/kg if ≥2', 'awake-head-up') }, post: { c: P('acetaminophen', 'osa-monitoring-in-pacu', 'home-vs-floor') },
        ifthen: { c: P('low-bp-sitting-up', 'low-bp~vasopressin if not responding (ACEi/ARB)', 'glucose-gt-180') }, recheck: { c: P('cpap-at-home', 'baseline-numbness-or-weakness') }, ask: { c: P('home-vs-floor') }, why: { c: P('low-opioid', 'awake-extubation') }, goals: { t: 'Correct BP to the ear before calling it fine' } } },
    { f: { proc: 'Laparoscopic cholecystectomy', cat: 'General surgery', start: '10:15', age: '34', sex: 'F', wt: '71', ht: '165', pos: 'Supine', surg: 'Marsh', asa: 'II · >4' }, st: 'lap',
      v: { airway: { c: P('no-prior-anesthesia-record-found') }, cardiac: { c: P('gt-4-mets') }, pulm: { c: P('asthma~well controlled;albuterol only') }, gi: { c: P('gerd~active symptoms') }, prior: { c: P('ponv-motion-sickness') }, meds: { c: P('allergy~sulfa', 'confirm-taken-dos~inhalers') },
        big: { t: 'Gallstones with reflux symptoms · well controlled asthma · motion sickness · sulfa allergy' },
        v: { c: P('1-piv') }, p: { c: P('albuterol~2–4 puffs', 'aprepitant~40 mg PO', 'midazolam~2 mg') }, m: { c: P('twitch-monitor') }, i: { c: P('rsi', 'fentanyl~1', 'lidocaine~1', 'propofol~2;2.5', 'rocuronium~1.2') }, a: { c: P('ett~7.0', 'vl-first') }, m2: { c: P('tiva', 'full-paralysis') }, e: { c: P('ondansetron~4 mg', 'dexamethasone~8 mg', 'sugammadex-by-twitches~2 mg/kg if ≥2', 'smooth-awake-extubation') }, post: { c: P('acetaminophen', 'ketorolac-per-surgeon', 'home') },
        ifthen: { c: P('wheeze-bronchospasm', 'hr-drops-with-stimulation') }, recheck: { c: P('wheeze-last-albuterol', 'reflux-nausea-or-early-fullness-today') }, ask: { c: P('rsi-or-standard-induction') }, why: { c: P('rsi', 'tiva') }, goals: { c: P('explain-my-induction-choice-in-one-line') } } }
  ]
};
window.MAPDATA = { slug, chip };
}
