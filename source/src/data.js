/* My Anesthesia Plan: the starting template, surgery list, usual plans, learning notes and the example day.
   Chip shorthand:  "Label | quick pick; quick pick => default text # 1,1.5,2 mg/kg r10 aw"
   r10 = round to 10, aw = always actual weight, iw = ideal weight when dosing by drug. */
{
const slug = s => s.toLowerCase().replace(/±/g, '').replace(/>/g, 'gt-').replace(/</g, 'lt-').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
const chip = str => {
  let c = { l: str, o: [] }, dose; if (str[0] === '+') { c.more = 1; str = str.slice(1); }   // + = shown under More options
  if (str.includes(' # ')) [str, dose] = str.split(' # ');
  if (str.includes(' => ')) [str, c.d] = str.split(' => ');
  const [l, o] = str.split(' | ');
  const at = l.indexOf('@@'); c.l = (at < 0 ? l : l.slice(at + 2)).trim(); c.id = at < 0 ? slug(c.l) || 'x' : l.slice(0, at).trim();
  c.o = o ? o.split(';').map(s => s.trim()).filter(Boolean) : [];
  if (dose) { const m = dose.match(/^([\d.,]+) (\w+)\/kg r([\d.]+)( aw| iw)?$/); c.dose = { m: m[1].split(',').map(Number), u: m[2], r: +m[3], aw: m[4] === ' aw', ...(m[4] === ' iw' ? { iw: 1 } : {}) }; }
  return c;
};
window.CHIP = chip;
const B = (id, g, label, title, hint, chips, x = {}) => ({ id, g, label, title, hint, chips: chips.map(chip), ...x });

window.SHARED_DEFAULT = {
  id: 'shared', name: 'VPMIAME day sheet', v: 8,
  heads: { big: 'SUMMARY', patient: 'PRE-OP ASSESSMENT', plan: 'ANESTHETIC PLAN · VPMIAME' },
  day: [['room', 'OR'], ['staff', 'Attending'], ['senior', 'Senior'], ['intern', 'Resident']].map(([id, l]) => ({ id, l })),
  fields: [['start', 'Start'], ['age', 'Age'], ['sex', 'Sex'], ['wt', 'Weight'], ['wtn', 'Weight date'], ['ht', 'Height'], ['pos', 'Position'], ['surg', 'Surgeon'],
    ['asa', 'ASA · METS'], ['npo', 'NPO'], ['block', 'Regional block'], ['hgb', 'Hgb · Plt'], ['cr', 'Cr · K']].map(([id, l]) => ({ id, l })),
  writein: ['Wt', 'NPO', 'ASA', 'Mp', 'Last PO'],
  boxes: [
    B('allergy', 'patient', 'Allergies', 'ALLERGIES', 'agent → reaction', [
      'NKDA', 'Penicillin | rash; angioedema / anaphylaxis; reaction unknown', 'Sulfa | rash; angioedema / anaphylaxis; reaction unknown', 'codeine-or-other-opioid@@Codeine / other opioid | nausea; itching; rash; reaction unknown', 'nsaid-or-aspirin@@NSAID / aspirin | wheeze; rash; swelling', 'Latex', 'Adhesive / Tegaderm', 'Nickel', 'iodine-or-contrast@@Iodinated contrast', 'Other allergy'], { sep: ': ' }),
    B('airway', 'patient', 'Airway', 'AIRWAY', 'Mallampati · TMD · mouth opening · neck ROM · teeth · prior grade', [
      'easy-mask@@Easy mask ventilation', 'difficult-mask@@Difficult mask ventilation | OPA; two-hand; LMA rescue', 'Grade 1 | DL; VL', 'Grade 2a | DL; VL', 'Grade 2b | DL; VL', 'Grade 3 | DL; VL', 'prior-tube@@Prior airway device | 6.5 ETT; 7.0 ETT; 7.5 ETT; 8.0 ETT; LMA 4; LMA 5',
      'Limited neck ROM | extension; rotation; symptoms with extension', 'small-mouth-opening@@Limited mouth opening', 'Loose teeth | upper; lower', 'Dentures | upper; lower', 'beard@@Facial hair', 'Prior neck surgery or radiation', 'Neck mass or stridor', 'no-prior-anesthesia-record-found@@No prior anesthesia record', '+big-tonsils@@Tonsillar hypertrophy | 2+; 3+; 4+', '+teeth-grinding@@Bruxism', '+voice-or-vocal-cord-problem@@Dysphonia / vocal cord pathology']),
    B('cardiac', 'patient', 'Cardiac', 'CARDIAC', 'CAD · HF · valves · arrhythmia · HTN · device · EKG/echo · METs', [
      'HTN | controlled; on ACEi/ARB; on CCB; on beta blocker; on diuretic; non-adherent', 'HLD | on statin', 'CAD | medically managed; stent; prior CABG; prior MI', 'Heart failure | reduced EF; preserved EF', 'Aortic stenosis | mild; moderate; severe', 'Other valve disease | MR; MS; AR; TR', 'AFib | rate controlled; on DOAC; on warfarin; prior ablation',
      'pvcs-or-other-arrhythmia@@PVCs / other arrhythmia | symptomatic; prior ablation', 'Pacemaker / ICD | pacemaker; ICD; pacer dependent; interrogated within 6–12 months', 'Pulmonary HTN', 'pfo-or-shunt@@PFO / intracardiac shunt', 'Denies angina', '>4 METs | moderate, 4–10; excellent, over 10', '<4 METs', 'mets-unknown@@METs not documented', 'EKG | normal sinus; sinus brady; conduction delay; PVCs', 'Echo | normal EF; no significant valve disease; result: ____', 'autonomic-disorder@@Autonomic dysfunction | POTS; on clonidine', 'raynaud@@Raynaud phenomenon', 'Palpitations', '+chest-pain-work-up@@Chest pain, prior work-up | stress test normal; cath normal; EKG + troponin normal', '+Murmur | functional; no echo on file', '+high-bp-reading-no-diagnosis@@Elevated BP without HTN diagnosis', '+chemo-that-can-weaken-the-heart@@Cardiotoxic chemotherapy | doxorubicin; echo normal since', '+syncope-or-dizziness@@Syncope / presyncope']),
    B('pulm', 'patient', 'Pulm', 'PULM', 'OSA/STOP-BANG · asthma/COPD · home O2 · smoking', [
      'OSA | mild; moderate; severe; on CPAP; not using CPAP; CPAP use not documented; severity not documented', 'snores-no-sleep-study@@Snoring, no sleep study', 'Asthma | well controlled; poorly controlled; exercise-induced; albuterol only; daily ICS/LABA; prior intubation; severity not documented', 'COPD | daily inhalers; home O2', 'Recent URI | <2 weeks; 2–6 weeks; persistent cough', 'Smoker | current; former', 'vapes-nicotine@@Vaping (nicotine)', 'Home O2', 'Restrictive lung disease', 'No OSA, asthma or COPD', '+Never smoker', '+short-of-breath@@Dyspnea | exertional; when supine; ≥2-pillow orthopnea', '+Allergic rhinitis', '+born-early@@Prematurity']),
    B('gi', 'patient', 'GI', 'GI / ASPIRATION', 'GERD · GLP-1 (last dose) · full stomach', [
      'GERD | controlled on PPI; on H2 blocker; active symptoms; no meds', 'glp-1@@GLP-1 agonist | weekly; daily; dose escalation; GI symptoms', 'Gastroparesis', 'Hiatal hernia', 'Prior gastric or bariatric surgery', 'Full stomach', 'Liver disease | cirrhosis; varices; ascites; hepatitis B; hepatitis C; labs normal', 'Denies GERD', '+Esophagitis', '+trouble-swallowing@@Dysphagia', '+abdominal-pain-nausea-or-diarrhea@@Active GI symptoms']),
    B('endo', 'patient', 'Endo', 'RENAL · ENDO · HEME', 'Cr/K · DM/A1c · anticoagulant (last dose) · Hgb/plt', [
      'Type 2 DM | no meds; oral meds; metformin; insulin; SGLT2i', 'Type 1 DM | insulin pump; basal + mealtime insulin', 'Hypothyroid | on levothyroxine; TSH normal', 'Hyperthyroid', 'CKD | stage 3; stage 4; dialysis', 'chronic-steroids@@Systemic corticosteroids | current; within 3 months', 'Anticoagulant | DOAC; warfarin; heparin / LMWH', 'Antiplatelet | aspirin; clopidogrel', 'Bleeding disorder', 'Anemia | iron deficiency; heavy bleeding; on iron', 'low-platelets@@Thrombocytopenia | count not documented; <100k; <50k', 'Sickle cell trait', 'Sickle cell disease', 'Obesity', 'Pregnant', '+prior-blood-clot@@VTE / thrombophilia | DVT; PE; thrombophilia', '+keep-iv-cuff-sticks-off-one-arm@@Limb precautions | R arm; L arm; lymph node dissection; AV fistula', '+thyroid-nodule-or-goiter@@Thyroid nodule / goiter | TSH normal; compressive symptoms', '+Prediabetes', '+Hormone therapy | estrogen patch; estrogen pill; testosterone', '+low-white-count@@Leukopenia / neutropenia | mild; ANC <1,000', '+Immunosuppressed | biologic; chemo; transplant', '+HIV | on meds', '+G6PD deficiency', '+Gout', '+drain-in-place@@Surgical drain in place']),
    B('neuro', 'patient', 'Neuro', 'NEURO · MSK', 'stroke/TIA · seizure · baseline deficits · C-spine · positioning', [
      'Stroke / TIA | <3 months ago; residual deficit; no residual deficit', 'Seizures | on meds; last >1 year ago', 'C-spine disease | prior fusion; stenosis; radiculopathy', 'Low back pain | radiculopathy; prior fusion', 'baseline-weakness-or-numbness@@Baseline motor / sensory deficit', 'Chronic pain | on opioids; on buprenorphine; gabapentinoid', 'Neuromuscular disease | myasthenia; MS; muscular dystrophy', 'Neuropathy', 'Anxiety | benzodiazepine PRN; SSRI/SNRI', 'Depression | SSRI/SNRI; bupropion', 'PTSD', 'ADHD | on stimulant', 'TBI', 'Dementia', 'Migraine | triptan PRN', '+Cerebral aneurysm | treated; under surveillance', '+Narrow-angle glaucoma', '+retina-problem@@Retinal disease | possible intraocular gas', '+Arthritis | OA; rheumatoid; psoriatic', '+shoulder-or-joint-pain@@Joint pain / limited ROM', '+Bipolar', '+alcohol-or-drug-use@@Alcohol / substance use | daily; weekly; in recovery', '+brain-tumor@@Intracranial mass', '+bowel-or-bladder-symptoms@@Bowel / bladder dysfunction']),
    B('meds', 'patient', 'Meds', 'HOME MEDICATIONS', 'confirm on day of surgery · discrepancies', [
      'Confirm taken DOS | CCB; beta blocker; statin; PPI; levothyroxine; inhalers; gabapentinoid; clonidine; antidepressant; benzodiazepine; seizure meds; HIV meds', 'Confirm held | ACEi/ARB; diuretic; SGLT2i; GLP-1; stimulant; metformin; PDE5 inhibitor (Viagra / Cialis); supplements', 'Confirm last dose | insulin (dose + time); anticoagulant; antiplatelet; PDE5 inhibitor (Viagra / Cialis); opioid; steroid; NSAID; stimulant', '+does-not-take-meds-as-prescribed@@Medication non-adherence', '+Muscle relaxant', '+Lidocaine patch', '+med-lists-disagree@@Medication list discrepancy'], { sep: ': ' }),
    B('prior', 'patient', 'Prior', 'PRIOR ANESTHESIA', 'airway grade · nausea · MH / pseudocholinesterase family history', [
      'ga-before-no-problems-reported@@Prior GA, no complications reported', 'PONV / motion sickness | severe', 'Malignant hyperthermia | personal; family', 'Pseudocholinesterase deficiency | personal; family', 'Emergence delirium', 'no-family-anesthesia-problems@@No family hx of anesthesia complications', 'no-prior-records-found@@Prior records not available', '+sedation-only-no-problems@@Prior sedation only, no complications', '+never-had-anesthesia@@No prior anesthesia', '+family-history-unknown-adopted@@Family hx unknown', '+family-history-of-blood-clots@@Family hx of VTE', '+records-disagree-ga-or-mac@@Prior records conflict (GA vs MAC)']),
    B('labs', 'patient', 'Labs', 'LABS · STUDIES', 'pertinent results', [
      'CBC normal', 'BMP normal', 'Hgb', 'Plt', 'Cr', 'K', 'Glucose', 'A1c', 'INR', '+WBC', '+Ca', 'none-in-chart@@None on file', 'no-cbc-in-notes@@No CBC on file', 'no-k-or-bmp-in-notes@@No BMP on file', 'ordered-no-result-seen@@Ordered, result pending'], { sep: ' ' }),

    B('v', 'plan', 'V', 'V · VASCULAR ACCESS', 'number and side of PIVs · A-line · T&S / T&C', ['1 PIV', '2 PIV | before tucking arms', 'Large-bore PIV | x2', 'A-line | before induction; after induction', 'Central line', 'T&S', 'T&C | 2 units', '+iv-after-mask-induction@@PIV after mask induction', '+keep-iv-cuff-off-one-arm@@Limb precautions (no IV / NIBP) | R; L', '+no-air-in-the-iv-lines@@De-air IV lines', '+Cell saver', '+strict-clean-technique@@Strict aseptic technique']),
    B('p', 'plan', 'P', 'P · PREMED + POSITION', 'midazolam · antibiotic · scheduled block · position', [
      '± midazolam | 1 mg; 1–2 mg; 2 mg', 'antibiotic-per-surgery@@Antibiotic per surgeon', 'Cefazolin | 2 g; 3 g', 'Vancomycin | start early, infuse over ≥60 min', 'Albuterol | 2–4 puffs', 'glucose-on-arrival@@POC glucose on arrival', 'Aprepitant | 40 mg PO', 'Scopolamine patch', 'Stress-dose steroid', 'platelet-count-before-start@@Confirm platelet count pre-op', 'k-before-start@@Confirm K pre-op', 'no-tegaderm@@Avoid Tegaderm', 'scheduled-block@@Regional block', '+SCDs on before induction', '+prone-eyes-face-free-belly-free-arms-pad@@Prone: eyes / face and abdomen free, arms padded', '+Arms tucked, padded', '+Arms out, under 90°', '+Shoulder roll', '+parent-present@@Parental presence', '+Midazolam PO (child) | 0.25 mg/kg; 0.5 mg/kg; max 20 mg', '+Metronidazole | 500 mg', '+Heparin SQ, per surgeon | 5,000 units', '+Tranexamic acid, per surgeon', '+neuro-exam-before-the-block@@Document neuro exam before block'], { sep: ' ' }),
    B('m', 'plan', 'M', 'M · MONITORS', 'beyond standard ASA monitors', ['Twitch monitor', '5-lead', 'A-line', 'BIS', 'Hourly glucose', 'Nerve monitoring | NIM; MEP/SSEP', 'TEE', 'defib-pads-on@@Defibrillator pads on', 'Defibrillator in room', 'cuff-pulse-ox-on-non-operative-arm@@NIBP + SpO2 on non-operative arm', 'twitch-on-the-hand-not-the-face@@TOF at ulnar nerve (face in field)', 'pulse-ox-on-ear-or-toe-if-fingers-are-co@@SpO2 on ear or toe if poor perfusion', 'Foley', '+temp-probe@@Temperature probe']),
    B('i', 'plan', 'I', 'I · INDUCTION', 'agents + doses · RSI?', [
      'RSI', 'ramp-head-up@@Ramped, head-up', 'Fentanyl # 0.5,1,1.5,2 mcg/kg r10', 'Lidocaine # 1,1.5 mg/kg r10', 'Propofol # 1,1.5,2,2.5 mg/kg r10', 'Etomidate # 0.2,0.3 mg/kg r2', 'Ketamine # 1,2 mg/kg r10', 'Rocuronium # 0.3,0.6,1,1.2 mg/kg r5 iw', 'Succinylcholine # 1,1.5 mg/kg r10 aw', 'Esmolol # 0.5 mg/kg r10', 'Mask induction', '+IV induction', '+Methadone, dose per attending'], { sep: ' ' }),
    B('a', 'plan', 'A', 'A · AIRWAY', 'ETT/LMA · size · DL/VL · backup · taping side', [
      'LMA | 3; 4; 5', 'ETT | 6.0; 6.5; 7.0; 7.5; 8.0', 'DL first, VL backup', 'VL first', 'neutral-neck@@Neutral neck position', 'opa-bougie-lma-in-reach@@OPA, bougie, LMA available', 'Oral RAE | 6.0; 6.5; 7.0; 7.5', 'Nasal RAE | 6.0; 6.5; 7.0; 7.5', 'decongest-lubricate-nose-magill-ready@@Nasal decongestant, lubricant, Magill forceps', 'NIM tube | 6.0; 7.0; 8.0', 'Double-lumen tube', 'Awake intubation', 'nasal-cannula-co2-lma-ready@@Natural airway, nasal cannula with EtCO2', 'recheck-tube-after-positioning@@Recheck ETT after positioning', '+soft-bite-blocks-both-sides@@Bilateral soft bite blocks', '+small-tube-mlt@@Microlaryngeal tube (MLT) | 5.0; 5.5; 6.0', '+OG tube', '+ETT + VL backup'], { sep: ' ' }),
    B('m2', 'plan', 'M', 'M · MAINTENANCE', 'volatile/TIVA · opioid · paralytic · fluids', [
      'sevo@@Sevoflurane', 'Desflurane', 'TIVA | propofol 100–150 mcg/kg/min; remifentanil 0.05–0.2 mcg/kg/min', '± remifentanil', 'Propofol sedation | 25–75 mcg/kg/min', 'Dexmedetomidine', 'low-opioid@@Opioid-sparing', 'Spontaneous ventilation', 'Deepen before stimulation', 'Full paralysis', 'no-more-paralytic@@No additional paralytic', 'phenylephrine-for-low-bp@@Phenylephrine for hypotension', 'normal-co2@@Normocapnia', 'keep-warm-hydrated@@Normothermia, euvolemia', 'FiO2 ≤30% near cautery', '+Isoflurane', '+No N2O', '+paralytic-by-twitches@@Redose paralytic by twitches', '+propofol-20-mcg-kg-min-for-nausea@@Propofol 20 mcg/kg/min (antiemetic)', '+voice-test-with-the-surgeon@@Intra-op voice assessment']),
    B('e', 'plan', 'E', 'E · EMERGENCE / EXTUBATION', 'awake/deep · reversal · PONV prophylaxis', [
      'Ondansetron | 4 mg', 'Dexamethasone | 4 mg; 8 mg; 10 mg', 'skip-dexamethasone-glucose@@Avoid dexamethasone (hyperglycemia)', 'Droperidol | 0.625 mg', 'Dexmedetomidine # 0.25,0.5,1 mcg/kg r4', 'nitrous@@Nitrous oxide for washout | 50%; 60%; 70%', 'Sugammadex by twitches | 2 mg/kg (≥2 twitches); 4 mg/kg (deep block); 16 mg/kg (immediate, after RSI dose)', 'Neostigmine + glycopyrrolate', 'lma-out-awake@@Awake LMA removal', 'awake-head-up@@Awake extubation, head-up', 'Smooth awake extubation', 'Deep extubation', 'throat-pack-out-suction-under-vision@@Remove throat pack, suction under direct vision', 'calm-wake-up-ptsd@@Low-stimulation emergence (PTSD)', 'stay-intubated@@Remain intubated', '+check-face-airway-swelling@@Assess facial / airway edema'], { sep: ' ' }),
    B('post', 'plan', 'Post-op', 'POST-OP', 'pain plan · dispo (PACU / floor / ICU)', [
      'Acetaminophen', 'Ketorolac per surgeon | 30 mg; 15 mg', 'ketorolac-only-if-platelets-ok@@Ketorolac if platelets adequate', 'Vision + neuro check in PACU', 'Pain: surgeon-dependent', 'Neck + neuro checks', 'Methadone given', 'home-meds-for-pain@@Resume home analgesics', 'osa-monitoring-in-pacu@@Extended SpO2 monitoring (OSA)', 'glucose-in-pacu@@POC glucose in PACU', 'Home', 'Floor', 'Home vs floor', 'Floor vs ICU', 'ICU', '+No ketorolac | on anticoagulant; already on an NSAID; kidney disease', '+ibuprofen-if-surgeon-ok@@Ibuprofen per surgeon', '+No codeine or tramadol', '+small-dose-hydromorphone@@Low-dose hydromorphone', '+must-void-before-home@@Void before discharge']),

    B('ifthen', 'end', 'Contingency plan', 'CONTINGENCY PLAN', 'issue → action', [
      'Laryngospasm => jaw thrust, CPAP, propofol, sux', 'Wheeze / bronchospasm => deepen, albuterol; severe → epi', 'low-bp@@Hypotension | vasopressin if refractory (ACEi/ARB) => phenylephrine', 'desats-on-induction@@Desaturation on induction => OPA, two-hand mask, then VL or LMA', 'hr-drops-with-stimulation@@Bradycardia with stimulation => stop stimulus, glycopyrrolate / atropine', 'Glucose >180 => insulin protocol', 'Glucose <70 => D50 25 mL, recheck 15 min',
      'more-pvcs@@Increasing PVCs => deepen, correct CO2 / K / Mg', 'Chest pain or ST change => confirm last PDE5 inhibitor; no nitroglycerin within 24 h of sildenafil or 48 h of tadalafil', 'Foley discomfort / bladder spasm => reassure, antispasmodic per Urology', 'EBL >1,500 mL => redose antibiotic, check Hgb', 'Neck hematoma => call surgeon, open wound at bedside, reintubate early', 'low-bp-sitting-up@@Hypotension in beach chair => lower head, vasopressor, reference BP to tragus', 'Malignant hyperthermia => stop volatile, call for help, dantrolene 2.5 mg/kg', 'Airway fire => remove ETT, stop gas flow, saline', 'platelets-low@@Thrombocytopenia => oral intubation, avoid ketorolac, surgeon to decide on proceeding', 'nosebleed-with-nasal-tube@@Epistaxis with nasal intubation => leave tube in place, suction, notify surgeon', 'vision-change-or-new-deficit@@New visual or neurologic deficit => notify surgeon immediately, consider fat embolism', 'high-bp-after-wake-up@@Emergence hypertension => treat pain, then consider missed clonidine or benzodiazepine', 'hr-drops-with-insufflation@@Bradycardia with insufflation => release pneumoperitoneum, glycopyrrolate / atropine', '+nerve-signal-drops@@Loss of MEP / SSEP signal => notify surgeon, raise MAP, check drugs, twitches, temp, Hgb', '+vision-loss-risk-prone@@Visual loss risk (prone) => head level or up, eyes free, avoid prolonged hypotension', '+tube-out-while-prone@@Accidental extubation while prone => LMA, call for help, turn supine', '+sudden-low-bp-spine-or-robot@@Sudden hypotension (spine / robotic) => suspect vascular injury: notify surgeon, blood available', '+neck-swelling-or-stridor-after-neck-surg@@Neck swelling / stridor after neck surgery => call surgeon, open wound, intubate early', '+stridor-after-extubation@@Post-extubation stridor => nebulized epinephrine, IV steroid, notify surgeon, smaller ETT ready', '+air-embolism@@Venous air embolism => notify surgeon, stop N2O, 100% O2, flood field; head down if not improving', '+Seizure => midazolam or propofol, secure airway, call for help', '+low-spo2-brown-blood-g6pd@@Suspected methemoglobinemia (G6PD) => low SpO2 with brown blood: call attending, no methylene blue', '+low-bp-on-a-stimulant@@Hypotension on chronic stimulant => phenylephrine first, ephedrine response may be blunted', '+high-bp-at-laryngoscopy@@Hypertension with laryngoscopy => deepen, esmolol', '+obstructing-in-pacu@@Airway obstruction in PACU => jaw thrust, CPAP, hold opioid', '+eye-pain-or-blurry-vision-in-pacu@@Eye pain or blurred vision in PACU => suspect angle closure: notify attending + ophthalmology', '+Unstable VT => synchronized cardioversion; pulseless → defibrillate, CPR'], { sep: ' → ', list: 1, side: 'R', head: 'CONTINGENCY PLAN' }),
    B('consid', 'end', 'Case considerations', 'ANESTHESIA CASE CONSIDERATIONS', 'procedure-specific · 2 to 4 lines', [
      'smooth-wake-up@@Smooth emergence => coughing or retching increases bleeding', 'light-mask-pressure-over-the-grafts-afte@@Minimize mask pressure over grafts after extubation', 'Fat embolism (rare) => new visual or neurologic deficit after emergence, notify surgeon', 'labs-per-surgery@@Labs per surgical team',
      'nasal-tube-gives-the-surgeon-the-whole-m@@Nasal intubation => improves oral access, avoid with recurrent epistaxis or coagulopathy', 'nosebleed-can-start-when-the-tube-comes-@@Epistaxis can occur at extubation as well as intubation', 'swallowed-blood@@Blood in stomach => emetogenic, suction before emergence',
      'Beach chair => cerebral pressure is below cuff pressure, reference to tragus', 'Interscalene block => ipsilateral phrenic paresis, caution with limited pulmonary reserve', 'nerve-monitor@@Nerve monitoring (NIM) => single small dose of paralytic only', 'Neck extension => ETT can migrate, recheck position',
      'gas-insufflation@@Pneumoperitoneum => vagal bradycardia, higher airway pressures', 'Trendelenburg => risk of right mainstem migration', 'Lithotomy => hypotension when legs are lowered', 'scope-is-short-but-very-stimulating@@Brief, highly stimulating procedure => adequate depth before instrumentation', '+mep-needs-muscle-twitches@@MEP monitoring => TIVA, single dose of paralytic, bite blocks', '+Prone => limited airway access, recheck ETT and lines after turning', '+Neck retraction => bradycardia, higher cuff pressure, airway edema', '+short-case@@Short duration => time the last paralytic dose', '+Robot docked => no table movement, limited patient access', '+Open thyroplasty => MAC for voice assessment: dexmedetomidine, EtCO2 cannula, avoid midazolam', '+injection-through-the-scope@@Endoscopic injection => GA, microlaryngeal tube, immobility', '+block-surgeon-local@@Block + surgeon infiltration => both count toward one maximum local anesthetic dose', '+exparel@@Liposomal bupivacaine (Exparel) => max 266 mg, give ≥20 min after lidocaine', '+age-65-or-older@@Age ≥65 => midazolam only if needed, monitor for delirium', '+Shared airway + cautery => FiO2 ≤30%, suction under direct vision'], { sep: ': ', list: 1, side: 'R', head: 'ANESTHESIA CASE CONSIDERATIONS' }),
    B('recheck', 'end', 'Recheck at bedside', 'CONFIRM AT BEDSIDE ON DAY OF SURGERY', 'items to verify', [
      'wheeze-last-albuterol@@Wheezing, last albuterol use', 'Recent URI', 'reflux-nausea-or-early-fullness-today@@Current reflux, nausea, early satiety', 'Last insulin dose and time', 'Last GLP-1 dose', 'Last anticoagulant dose', 'cpap-at-home@@Home CPAP use', 'last-viagra-cialis@@Last PDE5 inhibitor (Viagra / Cialis)', 'Palpitations, dizziness, syncope', 'baseline-numbness-or-weakness@@Baseline motor / sensory exam', 'Neck ROM, mouth opening', 'ponv-with-past-procedures@@Prior PONV', 'Height + weight DOS', 'Prior anesthesia record', 'hCG per policy', 'clonidine-pill-patch-or-both-last-dose@@Clonidine taken?', 'lightheaded-on-standing-baseline-bp-hr@@Orthostatic symptoms, baseline BP / HR', 'nosebleeds-bruising-bleeding-with-past-s@@Bleeding history', 'witnessed-apnea-daytime-sleepiness@@OSA severity / symptoms', 'Last NSAID dose', 'notes-disagree-on@@Discrepancy in notes', '+Family anesthesia history', '+NPO time', '+Loose teeth', '+trouble-breathing-lying-flat@@Orthopnea / dyspnea when supine', '+what-happened-with-the-allergy@@Allergy: type of reaction', '+steroid-now-or-recent@@Current or recent steroid use', '+bp-meds-taken-this-morning@@BP medications taken today', '+Last seizure', '+last-drink@@Last alcohol intake', '+beta-blocker-still-taking@@Beta blocker: current use', '+aspirin-or-nsaid-ever-trigger-asthma@@Aspirin / NSAID-sensitive asthma', '+hgb-back@@Hgb result', '+know-where-the-mh-cart-is@@MH cart location', '+Chart 2nd look'], { mark: '☐', list: 1, side: 'L', sep: ': ', head: 'RECHECK AT BEDSIDE' }),
    B('ask', 'end', 'Discuss before the case', 'DISCUSS BEFORE THE CASE', 'with the surgeon, the anesthesia team or at the team brief', [
      'rsi-or-standard-induction@@RSI vs standard induction', 'LMA vs ETT', 'Antibiotic choice', 'will-the-surgeon-inject-local@@Local infiltration by surgeon?', 'paralysis-ok-with-the-surgeon@@Neuromuscular blockade acceptable?', 'a-line@@Arterial line?', 'expected-blood-loss-t-s@@Expected EBL, T&S', 'Repeat EKG or labs', 'home-vs-floor@@Disposition: home vs floor', 'schedule-surgeon-note-and-consent-match@@Procedure matches consent and surgeon note?', 'nasal-or-oral-tube@@Nasal vs oral intubation', 'eyes-or-forehead-in-the-field-tape-bis@@Eyes / forehead in surgical field (tape, BIS)?', 'platelets-go-or-no-go@@Platelet threshold to proceed', 'k-before-start@@K result before induction?', 'local-total-dose-epi@@Local anesthetic: total dose, epinephrine', 'asa-class-in-the-note-right@@ASA physical status', 'how-are-these-cases-usually-done-here@@Usual institutional practice for this case', '+Nerve monitoring (NIM, MEP / SSEP, levels)', '+tiva-or-gas@@TIVA vs volatile', '+mac-or-ga@@MAC vs GA', '+mask-or-iv-induction@@Mask vs IV induction', '+awake-or-deep-extubation@@Awake vs deep extubation', '+which-procedure-which-side@@Procedure and laterality', '+position-lithotomy-or-prone@@Position: lithotomy vs prone', '+TXA, cell saver', '+transfusion-trigger@@Transfusion threshold', '+Methadone dose', '+ketorolac-ok@@Ketorolac acceptable?', '+floor-or-icu@@Disposition: floor vs ICU', '+block-or-surgeon-local-only@@Regional block vs surgeon infiltration', '+restart-anticoagulant-when@@Anticoagulant restart time', '+drop-cuff-pressure-after-retractors@@Reduce cuff pressure after retractor placement?', '+anything-in-the-esophagus@@Esophageal devices (temp probe, OG)?'], { mark: '☐', list: 1, side: 'B', head: 'DISCUSS BEFORE THE CASE' }),
    B('why', 'end', 'Rationale', 'RATIONALE', 'decision: reason', [
      'RSI => aspiration risk', 'LMA => short case, low aspiration risk', 'VL first => prior difficult view', 'TIVA => MH risk, severe prior PONV or MEP monitoring', 'Oral tube => platelets low or unknown', 'Awake extubation => OSA', 'low-opioid@@Opioid-sparing => OSA', 'no-paralytic@@No additional paralytic => nerve monitoring', '+No scopolamine => narrow-angle glaucoma', '+No N2O => shunt or closed air space', '+Methadone => prolonged analgesia, lower opioid requirement'], { sep: ': ', list: 1, side: 'R', day: 0, head: 'RATIONALE' }),
    B('goals', 'end', 'Learning objectives', 'LEARNING OBJECTIVES', '1 or 2 per case · personal copy only', [
      'smooth-lma-on-the-first-try@@First-pass LMA placement', 'vl-with-the-neck-kept-neutral@@VL with neutral neck alignment', 'know-laryngospasm-treatment-cold@@Recognize and treat laryngospasm', 'Prevent and treat bronchospasm', 'go-light-on-opioids-with-osa@@Opioid-sparing technique in OSA', 'explain-my-induction-choice-in-one-line@@Justify the induction technique', 'manage-insulin-glucose-while-npo@@Perioperative glucose management', 'nasal-tube-decongest-lubricate-magill@@Nasal intubation technique', 'which-weight-for-which-drug-in-obesity@@Dosing weights in obesity', 'why-clonidine-is-never-skipped@@Perioperative clonidine management', '+signal-drop-run-the-checklist-out-loud@@Response to loss of neuromonitoring signal', '+prone-flip-tube-lines-eyes@@Safe prone positioning', '+mask-induction-with-a-parent-there@@Pediatric mask induction', '+robot-check-the-tube-after-trendelenburg@@ETT management in steep Trendelenburg'], { mark: '•', list: 1, mine: 1, side: null, head: 'LEARNING OBJECTIVES' })
  ],
  room: [['Machine', 'auto check · backup O2 tank full + wrench · Ambu bag · leak test · CO2 absorbent · vaporizers full · scavenger'], ['Suction', 'Yankauer at head, within reach'], ['Monitors', 'standard ASA (right cuff size) ± A-line zeroed · BIS'], ['Airway', 'ETT · LMA · DL + VL · bougie · OPA/NPA · bite block · tape'], ['IV', 'fluids spiked · 2nd IV kit · extension · fluid warmer PRN'], ['Drugs', 'labeled · induction · NMB + reversal · antibiotic · pressors · epi, atropine, sux'], ['Special', 'Bair Hugger · twitch monitor · tube tree · positioning pads · transport O2 tank · MH cart']],
  starters: {},
  ref: [
    ['INDUCTION', ['Propofol 1.5–2.5 mg/kg | ↑ GABA-A @ 40 s · 5–10 min', '   elderly/frail 1–1.5', 'Etomidate 0.2–0.3 mg/kg | ↑ GABA-A @ <1 min · 3–5 min', 'Ketamine 1–2 mg/kg | NMDA antagonist @ 30 s · 5–10 min', 'Fentanyl 1–3 mcg/kg | μ agonist @ <1 min · 30–60 min', 'Lidocaine 1–1.5 mg/kg | Na channel blocker', 'Midazolam premed 1–2 mg | ↑ GABA-A @ <5 min · t½ 2 h']],
    ['NEUROMUSCULAR BLOCKERS', ['Succinylcholine 1–1.5 mg/kg | nicotinic agonist @ <1 min · 4–6 min', '   actual wt · laryngospasm 0.1–0.5 mg/kg', '   label 0.3–1.1 · IM 3–4 mg/kg, max 150 mg', 'Rocuronium 0.6 mg/kg | nicotinic blocker @ 1–2 min · 30 min', '   RSI 1–1.2 mg/kg* | @ 1 min · 67 min', 'Vecuronium 0.1 mg/kg | nicotinic blocker @ 3 min · 25–40 min', 'Cisatracurium 0.15–0.2 mg/kg | nicotinic blocker @ 2–3 min · 55 min', '*Obese: label uses actual wt, many use ideal']],
    ['REVERSAL', ['Sugammadex (actual wt) | encapsulates roc, vec @ 2–3 min · t½ 2 h', '   2 mg/kg ≥2 twitches', '   4 mg/kg deep (post-tetanic count 1–2)', '   16 mg/kg immediate (after RSI dose)', 'Neostigmine 0.03–0.07 mg/kg | blocks AChE @ peak 10 min · 1 h', '   max 5 mg · shallow block only (TOFr 0.4–0.9)', '   + glycopyrrolate 0.2 mg per mg | antimuscarinic', 'Goal: quantitative TOF ratio ≥0.9', 'Naloxone 40–100 mcg q2–3 min | μ antagonist @ 2 min · 30–90 min', '   label 100–200']],
    ['LOCAL ANESTHETIC MAXIMUMS', ['Lidocaine 4.5 mg/kg · 7 with epi | Na channel blocker @ <2 min · 0.5–1 h', '   max 300 mg · 500 with epi', 'Bupivacaine 2 mg/kg plain | Na channel blocker @ 5 min · 2–4 h', '   max 175 mg', 'Ropivacaine 3 mg/kg | Na channel blocker @ 2–10 min · 2–3 h', '   max 200 mg for infiltration', '   times are for infiltration; blocks last longer']],
    ['INFUSIONS · ANESTHETIC', ['Propofol TIVA 100–200 mcg/kg/min | ↑ GABA-A', '   sedation 25–75 mcg/kg/min (10 mg/mL)', 'Remifentanil GA 0.05–0.2 mcg/kg/min | μ agonist @ 1 min · 5–10 min', '   label range 0.05–2 · sedation 0.025–0.1', 'Dexmedetomidine 0.5–1 mcg/kg | α₂ agonist @ t½ 2 h', '   over 10 min, then 0.2–0.7 mcg/kg/h', '   (procedural up to 1)', 'Ketamine 0.1–0.3 mg/kg/h | NMDA antagonist', '   max 1', 'Lidocaine ≤1.5 mg/kg | Na channel blocker', '   over 10 min, then ≤1.5 mg/kg/h', '   ideal wt · max 24 h · not within 4 h of a block', 'Rocuronium 10–12 mcg/kg/min | nicotinic blocker', '   range 4–16', 'Cisatracurium 1–2 mcg/kg/min | nicotinic blocker', 'Fentanyl 0.5–2 mcg/kg/h | μ agonist']],
    ['CALCULATIONS', ['Ideal wt: men 50, women 45.5', '   + 2.3 kg per inch over 5 ft', 'Adjusted wt = ideal + 0.4 × (actual – ideal)', 'Maintenance 4-2-1 (40 + kg mL/h if >20 kg)', 'NPO deficit = maintenance × hours NPO', 'Blood volume: men 70, women 65 mL/kg', 'Allowable loss = blood vol × (Hct start –', '   Hct target) / Hct start', '1 unit pRBC raises Hgb ~1 g/dL']],
    ['PONV PROPHYLAXIS', ['Risk factors: female · nonsmoker ·', '   hx PONV/motion sickness · post-op opioids', 'Dexamethasone 4–8 mg at induction | steroid', '   10 mg is above the nausea range', 'Ondansetron 4 mg at end | 5-HT₃ antagonist @ t½ 4 h', 'Droperidol 0.625 mg at end | D₂ antagonist @ 3–10 min · 2–4 h', '   QT boxed warning', 'Scopolamine patch | antimuscarinic @ 2–4 h · 72 h', 'Aprepitant 40 mg PO | NK₁ antagonist @ t½ 9–13 h']],
    ['PRE-OP CHECK', ['Fasting: clear liquid 2 h · breast milk 4 h ·', '   formula, light meal 6 h · fatty meal 8 h', 'ASA I healthy · II mild · III severe ·', '   IV threat to life · V moribund · E emergency', 'METs <4 = poor (<1 flight of stairs)', 'STOP-BANG 0–2 low · 3–4 intermediate · ≥5 high', 'Apfel score 0–4: PONV risk ≈ 10/20/40/60/80%', 'Mallampati I pillars · II uvula · III base · IV palate']],
    ['INFUSIONS · VASOACTIVE', ['Phenylephrine 10–100 mcg/min | α₁ agonist', '   label start 10–35, max 200', 'Norepinephrine 2–20 mcg/min | α₁, α₂ > β₁ @ 1–2 min · 1–2 min', '   0.02–0.3 mcg/kg/min', 'Epinephrine 1–10 mcg/min | low dose β, high dose α', '   0.01–0.1 mcg/kg/min', 'Vasopressin 0.01–0.04 U/min | V₁ agonist @ peak 15 min · 20 min', 'Nicardipine 5 mg/h | Ca channel blocker @ 5–10 min · 0.5–4 h', '   +2.5 q5–15 min, max 15', 'Clevidipine 1–2 mg/h | Ca channel blocker @ 2–4 min · 5–15 min', '   double q90 s · usual max 16', '   (limited data to 32)', 'Esmolol 500 mcg/kg load | β₁ blocker @ 1–2 min · 10–20 min', '   then 50–300 mcg/kg/min']],
    ['PUSH-DOSE PRESSORS', ['Phenylephrine 40–100 mcg q1–2 min | α₁ agonist @ 1 min · 10–20 min', '   100 mcg/mL', 'Ephedrine 5–10 mg (5 mg/mL) | α, β + NE release @ 1 min · 10–60 min', '   max 50 mg total', 'Epinephrine 10–20 mcg (10 mcg/mL) | α, β agonist @ 1 min · 5–10 min', 'Vasopressin 0.5–1 U (on ACEi/ARB) | V₁ agonist', 'Glycopyrrolate 0.2 mg | antimuscarinic @ 1 min · 2–3 h', 'Atropine 1 mg (repeat to 3 mg) | antimuscarinic @ 1 min · 30 min', 'Dilutions: confirm against Pyxis']],
    ['PUSH DOSES · DURING THE CASE', ['Deepen: propofol 20–50 mg | ↑ GABA-A @ 40 s · 5–10 min', '   less if frail · peds 0.5–2 mg/kg', 'Fentanyl 25–50 mcg | μ agonist @ <1 min · 30–60 min', 'Hydromorphone 0.2–0.4 mg | μ agonist', 'Ketamine 0.1–0.3 mg/kg | NMDA antagonist', 'Lidocaine 1–1.5 mg/kg, cough | Na channel blocker', 'Rocuronium redose 0.1–0.2 mg/kg | @ lasts 12–24 min', 'Ketorolac 15–30 mg, if surgeon agrees | COX inhibitor', '   15 mg if ≥65, renal disease or <50 kg', 'Meperidine 12.5–25 mg, shivering | μ, κ agonist', 'Smooth wake-up:', '   dexmedetomidine 0.25–1 mcg/kg | α₂ agonist @ t½ 2 h', '   over 10 min near the end · watch HR, BP', '   N2O 50–70% as volatile washes out,', '   then 100% O2']],
    ['AIRWAY / VENTILATOR', ['Pre-O2 to end-tidal O2 ≥0.9', '   (3 min or 8 deep breaths)', 'ETT women 7.0, about 21 cm at teeth', 'ETT men 7.5–8.0, about 23 cm at teeth', '   confirm by exam; shorter patients need less', 'Tidal vol 6–8 mL/kg ideal wt · PEEP 5 to start']],
    ['PEDIATRIC AIRWAY', ['Cuffed ETT: age/4 + 3.5', 'Depth at lip ≈ 3 × ETT size']],
    ['INHALED ANESTHETICS (MAC at age 40)', ['Partition | MAC % | Blood:gas | Oil:gas | Vapor', 'Sevoflurane | 2 | 0.65 | 47–54 | 157', 'Desflurane | 6 | 0.42 | 19 | 669', 'Isoflurane | 1.2 | 1.4 | 91 | 238', 'N2O | 104 | 0.47 | 1.4 | gas', 'Low blood:gas = faster on and off', '   fastest: des, N2O, sevo, iso', 'High oil:gas = more potent, lower MAC', 'Volatiles | ↑ GABA-A, glycine, K2P', 'N2O | NMDA antagonist', 'MAC falls ~6% per decade of age', 'Vapor = vapor pressure, mmHg at 20 °C']],
    ['SHOULDER / BEACH CHAIR', ['Cerebral MAP ~0.75 mmHg lower per cm', '   above cuff → correct to tragus', 'Cuff + pulse ox on non-operative arm', 'Disconnect circuit when sitting up', 'Bezold-Jarisch → supine, pressor, epi', 'Interscalene → ipsilateral phrenic palsy']],
    ['EMERGENCIES', ['Malignant hyperthermia: stop volatile,', '   100% O2 ≥10 L/min, charcoal filters,', '   MH cart, dantrolene 2.5 mg/kg | RyR1 blocker', '   repeat to response, may need >10 mg/kg;', '   no response → reconsider diagnosis', '   MH hotline 800-644-9737', 'Anaphylaxis: stop trigger, 100% O2 ·', '   epi IV 10–20 mcg (moderate), 50–100 mcg', '   (life-threatening); no response → 50 or 200', '   no IV: epi 0.5 mg IM · fluids 500–1,000 mL', '   >3 boluses → epi infusion', 'Laryngospasm: jaw thrust + CPAP 100%,', '   propofol 0.5–1 mg/kg → succinylcholine', 'Bronchospasm: deepen, 100% O2,', '   albuterol, epi if severe', 'Local anesthetic toxicity: stop, airway,', '   lipid 20%: >70 kg 100 mL bolus, then', '   200–250 mL over 15–20 min;', '   <70 kg 1.5 mL/kg, then 0.25 mL/kg/min', '   epi ≤1 mcg/kg · no vasopressin']],
    ['PUSH DOSES · EMERGENCY', ['Arrest: epi 1 mg q3–5 min ·', '   amiodarone 300 mg, then 150 mg', 'Calcium chloride 0.5–1 g, slow | ↑ contractility', '   ≤100 mg/min unless in cardiac arrest', 'Flumazenil 0.2 mg q1 min, max 1 mg | GABA-A antagonist', 'Diphenhydramine 25–50 mg | H₁ antagonist', 'D50 25 mL for glucose <70']],
    ['ANTIBIOTIC BEFORE INCISION', ['Within 60 min of incision; vancomycin 120', 'Cefazolin 2 g · 3 g if ≥120 kg | @ redose 4 h', 'Cefoxitin 2 g | @ redose 2 h', 'Clindamycin 900 mg | @ redose 6 h', 'Vancomycin 15 mg/kg, over ≥60 min | @ no redose', '   follow local policy and the allergy history']],
    ['EXTUBATION (AWAKE)', ['Follows commands · TOF ratio ≥0.9', 'Tidal vol >5 mL/kg · regular RR · SpO2 OK', 'Hemodynamically stable · temp >35.5 °C']],
    ['CARDIAC INFUSIONS', ['Dobutamine 2–20 mcg/kg/min | β₁ > β₂ @ 1–2 min · t½ 2 min', 'Milrinone 0.375–0.75 mcg/kg/min | PDE3 inhibitor @ t½ 2.5 h (renal)', 'Nitroglycerin 5–200 mcg/min | NO donor, ↑ cGMP @ 2–5 min · 5–10 min']],
    ['BP / RATE CONTROL', ['Esmolol 0.5 mg/kg (10–20 mg) | β₁ blocker @ 1–2 min · 10–20 min', 'Labetalol 5–20 mg | α₁, β₁, β₂ blocker @ 2–5 min · 3–6 h', 'Metoprolol 1–5 mg | β₁ blocker @ peak 20 min · 5–8 h', 'Hydralazine 5–10 mg | direct arterial dilator @ 10–20 min · 1–4 h']],
    ['REFERENCES · reviewed Dec 30, 2026', ['Antibiotics: ASHP/IDSA 2013; fasting: ASA 2017, 2023; ventilation: BJA consensus 2019', 'Doses and infusions: FDA labels; reversal: ASA 2023; PONV: Fifth Consensus 2025; MH: MHAUS; local toxicity: ASRA 2020 dosing; local anesthetic caps: bupivacaine label, Univ. of Iowa', 'Anaphylaxis: ANZCA 2022, Resus Council UK; ketamine: ASRA/AAPM/ASA 2018; lidocaine infusion: Anaesthesia 2021', 'Mechanisms and times: FDA labels, OpenAnesthesia, StatPearls, JNC 7, published reviews; gases: FDA labels; N2O: Clinical Anesthesia 7e', 'Label dates and off-label uses: website, Dose sources. Attending and pharmacist review pending']]
  ]
};

/* Usual plans: they tick options. ~ adds a quick pick. Weight-based doses stay your choice */
window.STARTERS = {
  ett: { name: 'GA, ETT', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'dl-first-vl-backup'], m2: ['sevo'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'home'] } },
  face: { name: 'Facial / nasal surgery (GA, oral RAE)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-on-the-hand-not-the-face'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['oral-rae', 'dl-first-vl-backup'], m2: ['sevo'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'home'], ifthen: ['hr-drops-with-stimulation'], ask: ['eyes-or-forehead-in-the-field-tape-bis', 'local-total-dose-epi'], consid: ['smooth-wake-up'] } },
  oral: { name: 'Dental / maxillofacial (GA, nasal RAE)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['nasal-rae', 'decongest-lubricate-nose-magill-ready', 'vl-first'], m2: ['sevo', 'deepen-before-stimulation'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'throat-pack-out-suction-under-vision', 'smooth-awake-extubation'], post: ['acetaminophen', 'home'], ifthen: ['laryngospasm', 'nosebleed-with-nasal-tube'], ask: ['nasal-or-oral-tube', 'local-total-dose-epi'], goals: ['nasal-tube-decongest-lubricate-magill'], consid: ['nasal-tube-gives-the-surgeon-the-whole-m', 'nosebleed-can-start-when-the-tube-comes-', 'swallowed-blood'] } },
  cysto: { name: 'Cystoscopy / brief endoscopy (GA, LMA)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], i: ['fentanyl', 'lidocaine', 'propofol'], a: ['lma'], m2: ['sevo', 'spontaneous-ventilation', 'deepen-before-stimulation'], e: ['ondansetron~4 mg', 'dexamethasone', 'lma-out-awake'], post: ['acetaminophen', 'home'], ifthen: ['laryngospasm'] } },
  beach: { name: 'Shoulder, beach chair (GA, ETT)', c: { v: ['1-piv'], p: ['scheduled-block', 'antibiotic-per-surgery'], m: ['twitch-monitor', 'cuff-pulse-ox-on-non-operative-arm'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'recheck-tube-after-positioning'], m2: ['sevo', 'phenylephrine-for-low-bp'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'home'], ifthen: ['low-bp-sitting-up'], consid: ['beach-chair', 'interscalene-block'] } },
  thyroid: { name: 'Thyroid / parathyroid, nerve monitoring (GA, NIM ETT)', c: { v: ['2-piv'], p: [], m: ['twitch-monitor', 'nerve-monitoring~NIM'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['nim-tube', 'vl-first', 'recheck-tube-after-positioning'], m2: ['sevo', 'remifentanil', 'no-more-paralytic'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home-vs-floor'], ifthen: ['neck-hematoma'], ask: ['paralysis-ok-with-the-surgeon'], why: ['no-paralytic'], consid: ['nerve-monitor', 'neck-extension'] } },
  lap: { name: 'Laparoscopic (GA, ETT)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'recheck-tube-after-positioning'], m2: ['sevo', 'full-paralysis'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home'], ifthen: ['hr-drops-with-insufflation'], consid: ['trendelenburg'] } },
  lapadm: { name: 'Laparoscopic, admitted (GA, ETT)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'recheck-tube-after-positioning'], m2: ['sevo', 'full-paralysis'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'floor'], ifthen: ['hr-drops-with-insufflation'] } },
  adm: { name: 'Open surgery, admitted (GA, ETT)', c: { v: ['2-piv'], p: ['antibiotic-per-surgery'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'dl-first-vl-backup'], m2: ['sevo', 'full-paralysis'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'pain-surgeon-dependent', 'floor'] } },
  lma: { name: 'GA, LMA', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], i: ['fentanyl', 'lidocaine', 'propofol'], a: ['lma'], m2: ['sevo', 'spontaneous-ventilation'], e: ['ondansetron~4 mg', 'dexamethasone', 'lma-out-awake'], post: ['acetaminophen', 'home'], ifthen: ['laryngospasm'] } },
  mac: { name: 'MAC, natural airway', c: { v: ['1-piv'], a: ['nasal-cannula-co2-lma-ready'], m2: ['propofol-sedation'], post: ['home'], ifthen: ['obstructing-in-pacu'], ask: ['will-the-surgeon-inject-local'] } },
  spine: { name: 'Spine fusion, neuromonitoring (TIVA, ETT)', c: { v: ['large-bore-piv~x2', 'a-line~after induction', 't-s'], p: ['cefazolin', 'tranexamic-acid-per-surgeon', 'prone-eyes-face-free-belly-free-arms-pad'], m: ['twitch-monitor', 'bis', 'nerve-monitoring~MEP/SSEP', 'foley', 'temp-probe'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium', 'methadone-dose-per-attending'], a: ['ett', 'dl-first-vl-backup', 'soft-bite-blocks-both-sides', 'recheck-tube-after-positioning'], m2: ['tiva~propofol 100–150 mcg/kg/min;remifentanil 0.05–0.2 mcg/kg/min', 'no-more-paralytic', 'phenylephrine-for-low-bp', 'keep-warm-hydrated'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'check-face-airway-swelling', 'smooth-awake-extubation'], post: ['acetaminophen', 'pain-surgeon-dependent', 'floor-vs-icu'], ifthen: ['nerve-signal-drops', 'ebl-gt-1-500-ml', 'vision-loss-risk-prone', 'tube-out-while-prone'], recheck: ['baseline-numbness-or-weakness', 'last-anticoagulant-dose'], ask: ['nerve-monitoring-nim-mep-ssep-levels', 'txa-cell-saver', 'transfusion-trigger', 'methadone-dose', 'ketorolac-ok'], goals: ['signal-drop-run-the-checklist-out-loud'] } },
  disc: { name: 'Lumbar discectomy / laminectomy (GA, ETT)', c: { v: ['1-piv'], p: ['cefazolin', 'prone-eyes-face-free-belly-free-arms-pad'], m: ['twitch-monitor'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'dl-first-vl-backup', 'recheck-tube-after-positioning'], m2: ['sevo', 'paralytic-by-twitches', 'low-opioid'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'check-face-airway-swelling', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home-vs-floor'], ifthen: ['sudden-low-bp-spine-or-robot', 'tube-out-while-prone'], consid: ['short-case'], recheck: ['baseline-numbness-or-weakness', 'last-anticoagulant-dose'], ask: ['nerve-monitoring-nim-mep-ssep-levels', 'will-the-surgeon-inject-local', 'ketorolac-ok'], goals: ['prone-flip-tube-lines-eyes'] } },
  acdf: { name: 'ACDF, neuromonitoring (TIVA, ETT)', c: { v: ['2-piv~before tucking arms'], p: ['cefazolin', 'arms-tucked-padded'], m: ['twitch-monitor', 'bis', 'nerve-monitoring~MEP/SSEP'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'vl-first', 'neutral-neck', 'soft-bite-blocks-both-sides'], m2: ['tiva~propofol 100–150 mcg/kg/min;remifentanil 0.05–0.2 mcg/kg/min', 'no-more-paralytic', 'phenylephrine-for-low-bp'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'neck-neuro-checks', 'floor'], ifthen: ['neck-swelling-or-stridor-after-neck-surg', 'nerve-signal-drops'], consid: ['neck-retraction'], recheck: ['baseline-numbness-or-weakness', 'neck-rom-mouth-opening', 'last-anticoagulant-dose'], ask: ['nerve-monitoring-nim-mep-ssep-levels', 'drop-cuff-pressure-after-retractors', 'anything-in-the-esophagus'], goals: ['signal-drop-run-the-checklist-out-loud'] } },
  breast: { name: 'Breast surgery (GA, LMA)', c: { v: ['1-piv'], p: ['cefazolin', 'arms-out-under-90'], m: ['cuff-pulse-ox-on-non-operative-arm'], i: ['fentanyl', 'lidocaine', 'propofol'], a: ['lma', 'ett-vl-backup'], m2: ['sevo', 'spontaneous-ventilation'], e: ['ondansetron~4 mg', 'dexamethasone', 'lma-out-awake'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home'], ifthen: ['laryngospasm'], consid: ['block-surgeon-local'], ask: ['block-or-surgeon-local-only', 'lma-vs-ett', 'ketorolac-ok'] } },
  tonsil: { name: 'Pediatric tonsillectomy (GA, oral RAE)', c: { v: ['iv-after-mask-induction'], p: ['midazolam-po-child', 'parent-present', 'shoulder-roll'], m: ['twitch-monitor'], i: ['mask-induction', 'fentanyl', 'propofol', 'rocuronium'], a: ['oral-rae', 'dl-first-vl-backup'], m2: ['sevo', 'low-opioid', 'fio2-30-near-cautery', 'no-n2o'], e: ['ondansetron', 'dexamethasone', 'sugammadex-by-twitches', 'smooth-awake-extubation'], post: ['acetaminophen', 'ibuprofen-if-surgeon-ok', 'no-codeine-or-tramadol', 'home-vs-floor'], ifthen: ['laryngospasm', 'airway-fire'], consid: ['shared-airway-cautery'], recheck: ['recent-uri', 'nosebleeds-bruising-bleeding-with-past-s', 'family-anesthesia-history', 'loose-teeth', 'npo-time'], ask: ['mask-or-iv-induction', 'awake-or-deep-extubation', 'home-vs-floor'], goals: ['mask-induction-with-a-parent-there'] } },
  cords: { name: 'Laryngeal surgery (GA, MLT)', c: { v: ['1-piv'], p: [], m: ['twitch-monitor', 'bis'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['small-tube-mlt', 'vl-first'], m2: ['tiva~propofol 100–150 mcg/kg/min;remifentanil 0.05–0.2 mcg/kg/min', 'full-paralysis', 'fio2-30-near-cautery'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'home-vs-floor'], ifthen: ['stridor-after-extubation', 'laryngospasm'], consid: ['open-thyroplasty', 'injection-through-the-scope'], recheck: ['prior-anesthesia-record', 'family-anesthesia-history'], ask: ['which-procedure-which-side', 'mac-or-ga', 'ketorolac-ok'] } },
  anal: { name: 'Anorectal surgery (GA, LMA)', c: { v: ['1-piv'], p: ['antibiotic-per-surgery'], i: ['fentanyl', 'lidocaine', 'propofol'], a: ['lma', 'ett-vl-backup'], m2: ['sevo', 'deepen-before-stimulation'], e: ['ondansetron~4 mg', 'lma-out-awake'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'must-void-before-home', 'home'], ifthen: ['laryngospasm', 'hr-drops-with-stimulation'], consid: ['exparel'], ask: ['position-lithotomy-or-prone', 'will-the-surgeon-inject-local', 'ketorolac-ok'] } },
  robot: { name: 'Robotic pelvic surgery (GA, ETT)', c: { v: ['2-piv~before tucking arms', 't-s'], p: ['cefazolin', 'arms-tucked-padded'], m: ['twitch-monitor', 'bis', 'temp-probe'], i: ['fentanyl', 'lidocaine', 'propofol', 'rocuronium'], a: ['ett', 'dl-first-vl-backup', 'og-tube', 'recheck-tube-after-positioning'], m2: ['sevo', 'remifentanil', 'full-paralysis'], e: ['ondansetron~4 mg', 'dexamethasone', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation'], post: ['acetaminophen', 'ketorolac-per-surgeon', 'home-vs-floor'], ifthen: ['hr-drops-with-insufflation', 'ebl-gt-1-500-ml'], consid: ['trendelenburg', 'robot-docked'], recheck: ['hgb-back'], ask: ['transfusion-trigger'], goals: ['robot-check-the-tube-after-trendelenburg'] } }
};

/* Quick picks whose wording changed: saved plans are moved to the new wording when they open */
window.REPICK = {"15 mg (65+, kidney, under 50 kg)":"15 mg","no medication":"not on medication","skips meds":"non-adherent","under 2 weeks":"<2 weeks","2 to 6 weeks":"2–6 weeks","still coughing":"persistent cough","with activity":"exertional","lying flat":"when supine","sleeps on 2 or more pillows":"≥2-pillow orthopnea","CPAP nightly":"on CPAP","CPAP use not in any note":"CPAP use not documented","severity not in any note":"severity not documented","result not in notes":"result: ____","ever intubated":"prior intubation","not controlled":"poorly controlled","with exercise only":"exercise-induced","still increasing dose":"dose escalation","nausea or early fullness":"GI symptoms","node surgery":"lymph node dissection","fistula":"AV fistula","clotting disorder":"thrombophilia","ANC under 1,000":"ANC <1,000","no count in notes":"count not documented","under 100":"<100k","under 50":"<50k","now":"current","in past 3 months":"within 3 months","pressing on the airway":"compressive symptoms","under 3 months ago":"<3 months ago","no deficit":"no residual deficit","gas bubble possible":"possible intraocular gas","being watched":"under surveillance","last over 1 year ago":"last >1 year ago","Viagra / Cialis":"PDE5 inhibitor (Viagra / Cialis)","before arms are tucked":"before tucking arms","start early, needs about 1 h":"start early, infuse over ≥60 min","2 mg/kg if ≥2":"2 mg/kg (≥2 twitches)","4 mg/kg if deep":"4 mg/kg (deep block)","vasopressin if not responding (ACEi/ARB)":"vasopressin if refractory (ACEi/ARB)","checked in last 6 to 12 months":"interrogated within 6–12 months","no echo in chart":"no echo on file","swelling or anaphylaxis":"angioedema / anaphylaxis"};

/* What a ticked option points to: [option, then suggest these box:option] */
window.LINKS = [
  ['pulm:asthma', 'p:albuterol ifthen:wheeze-bronchospasm recheck:wheeze-last-albuterol m2:deepen-before-stimulation goals:prevent-and-treat-bronchospasm'],
  ['pulm:copd', 'p:albuterol ifthen:wheeze-bronchospasm recheck:wheeze-last-albuterol'],
  ['pulm:recent-uri', 'ifthen:laryngospasm ifthen:wheeze-bronchospasm recheck:recent-uri'],
  ['pulm:osa', 'm2:low-opioid e:awake-head-up post:osa-monitoring-in-pacu recheck:cpap-at-home why:low-opioid ifthen:obstructing-in-pacu goals:go-light-on-opioids-with-osa'],
  ['gi:gerd', 'recheck:reflux-nausea-or-early-fullness-today ask:rsi-or-standard-induction'],
  ['gi:glp-1', 'recheck:last-glp-1-dose recheck:reflux-nausea-or-early-fullness-today ask:rsi-or-standard-induction'], ['gi:glp-1:dose escalation', 'i:rsi'], ['gi:glp-1:GI symptoms', 'i:rsi'], ['gi:gerd:active symptoms', 'i:rsi'],
  ['gi:gastroparesis', 'i:rsi a:ett ask:rsi-or-standard-induction'], ['gi:full-stomach', 'i:rsi a:ett why:rsi'],
  ['endo:type-2-dm', 'p:glucose-on-arrival ifthen:glucose-gt-180 post:glucose-in-pacu'], ['endo:type-2-dm:insulin', 'm:hourly-glucose ifthen:glucose-lt-70 e:skip-dexamethasone-glucose meds:confirm-last-dose:insulin_(dose_+_time) goals:manage-insulin-glucose-while-npo'], ['endo:type-2-dm:metformin', 'meds:confirm-held:metformin'], ['endo:type-2-dm:SGLT2i', 'meds:confirm-held:SGLT2i'],
  ['endo:type-1-dm', 'p:glucose-on-arrival m:hourly-glucose ifthen:glucose-gt-180 ifthen:glucose-lt-70 post:glucose-in-pacu e:skip-dexamethasone-glucose meds:confirm-last-dose:insulin_(dose_+_time)'],
  ['endo:anticoagulant', 'meds:confirm-last-dose:anticoagulant post:no-ketorolac:on_anticoagulant ask:restart-anticoagulant-when'], ['endo:antiplatelet', 'meds:confirm-last-dose:antiplatelet'], ['endo:chronic-steroids', 'p:stress-dose-steroid p:glucose-on-arrival'], ['endo:obesity', 'i:ramp-head-up a:opa-bougie-lma-in-reach goals:which-weight-for-which-drug-in-obesity'],
  ['endo:low-platelets', 'p:platelet-count-before-start post:ketorolac-only-if-platelets-ok ifthen:platelets-low recheck:nosebleeds-bruising-bleeding-with-past-s why:oral-tube labs:no-cbc-in-notes'],
  ['endo:sickle-cell-trait', 'm2:keep-warm-hydrated'], ['endo:sickle-cell-disease', 'm2:keep-warm-hydrated'],
  ['pulm:snores-no-sleep-study', 'm2:low-opioid e:awake-head-up post:osa-monitoring-in-pacu recheck:witnessed-apnea-daytime-sleepiness'],
  ['cardiac:autonomic-disorder', 'm2:phenylephrine-for-low-bp ifthen:low-bp recheck:lightheaded-on-standing-baseline-bp-hr'], ['cardiac:autonomic-disorder:on clonidine', 'recheck:clonidine-pill-patch-or-both-last-dose ifthen:high-bp-after-wake-up goals:why-clonidine-is-never-skipped'],
  ['meds:confirm-taken-dos:clonidine', 'recheck:clonidine-pill-patch-or-both-last-dose ifthen:high-bp-after-wake-up goals:why-clonidine-is-never-skipped'], ['cardiac:raynaud', 'm:pulse-ox-on-ear-or-toe-if-fingers-are-co'], ['cardiac:palpitations', 'recheck:palpitations-dizziness-syncope'],
  ['allergy:penicillin', 'ask:antibiotic-choice'], ['allergy:adhesive-tegaderm', 'p:no-tegaderm'], ['allergy:penicillin:reaction unknown', 'recheck:what-happened-with-the-allergy'], ['allergy:sulfa:reaction unknown', 'recheck:what-happened-with-the-allergy'], ['allergy:codeine-or-other-opioid:reaction unknown', 'recheck:what-happened-with-the-allergy'],
  ['gi:gerd:controlled on PPI', 'meds:confirm-taken-dos:PPI'], ['pulm:asthma:daily ICS/LABA', 'meds:confirm-taken-dos:inhalers'], ['endo:hypothyroid:on levothyroxine', 'meds:confirm-taken-dos:levothyroxine'], ['neuro:adhd:on stimulant', 'meds:confirm-held:stimulant ifthen:low-bp-on-a-stimulant'], ['neuro:seizures:on meds', 'meds:confirm-taken-dos:seizure_meds'], ['neuro:seizures', 'ifthen:seizure recheck:last-seizure'], ['neuro:chronic-pain:on opioids', 'meds:confirm-last-dose:opioid'], ['neuro:chronic-pain:gabapentinoid', 'meds:confirm-taken-dos:gabapentinoid'], ['neuro:anxiety:benzodiazepine PRN', 'meds:confirm-taken-dos:benzodiazepine'], ['endo:hiv:on meds', 'meds:confirm-taken-dos:HIV_meds'], ['endo:chronic-steroids:within 3 months', 'recheck:steroid-now-or-recent'],
  ['endo:prior-blood-clot', 'p:scds-on-before-induction'], ['prior:family-history-of-blood-clots', 'p:scds-on-before-induction'], ['endo:keep-iv-cuff-sticks-off-one-arm', 'v:keep-iv-cuff-off-one-arm'], ['endo:low-white-count:ANC <1,000', 'v:strict-clean-technique'], ['endo:g6pd-deficiency', 'ifthen:low-spo2-brown-blood-g6pd'], ['neuro:narrow-angle-glaucoma', 'why:no-scopolamine ifthen:eye-pain-or-blurry-vision-in-pacu'], ['neuro:cerebral-aneurysm', 'i:esmolol ifthen:high-bp-at-laryngoscopy recheck:chart-2nd-look'], ['neuro:alcohol-or-drug-use:daily', 'recheck:last-drink'], ['neuro:retina-problem', 'm2:no-n2o'],
  ['cardiac:pfo-or-shunt', 'v:no-air-in-the-iv-lines m2:no-n2o ifthen:air-embolism why:no-n2o'], ['cardiac:chemo-that-can-weaken-the-heart', 'm2:phenylephrine-for-low-bp'], ['cardiac:pvcs-or-other-arrhythmia:prior ablation', 'm:defibrillator-in-room ifthen:unstable-vt'], ['cardiac:syncope-or-dizziness', 'recheck:palpitations-dizziness-syncope'], ['cardiac:ekg:sinus brady', 'recheck:palpitations-dizziness-syncope ifthen:hr-drops-with-stimulation'],
  ['pulm:short-of-breath', 'recheck:trouble-breathing-lying-flat'], ['airway:neck-mass-or-stridor', 'recheck:trouble-breathing-lying-flat a:vl-first ifthen:stridor-after-extubation'], ['airway:big-tonsils', 'a:opa-bougie-lma-in-reach'], ['airway:loose-teeth', 'recheck:loose-teeth'], ['airway:teeth-grinding', 'recheck:loose-teeth a:soft-bite-blocks-both-sides'], ['prior:family-history-unknown-adopted', 'recheck:know-where-the-mh-cart-is'], ['prior:records-disagree-ga-or-mac', 'recheck:prior-anesthesia-record'], ['meds:confirm-last-dose:PDE5 inhibitor (Viagra / Cialis)', 'ifthen:chest-pain-or-st-change'], ['meds:confirm-held:PDE5 inhibitor (Viagra / Cialis)', 'ifthen:chest-pain-or-st-change'],
  ['m:nerve-monitoring:MEP/SSEP', 'm2:tiva m2:no-more-paralytic a:soft-bite-blocks-both-sides ifthen:nerve-signal-drops'], ['p:arms-tucked-padded', 'v:2-piv:before_tucking_arms'], ['meds:confirm-last-dose:NSAID', 'recheck:last-nsaid-dose'],
  ['neuro:ptsd', 'e:calm-wake-up-ptsd'], ['labs:no-k-or-bmp-in-notes', 'consid:labs-per-surgery'],
  ['a:nasal-rae', 'a:decongest-lubricate-nose-magill-ready ifthen:nosebleed-with-nasal-tube ask:nasal-or-oral-tube'],
  ['cardiac:cad', 'm:5-lead ifthen:chest-pain-or-st-change recheck:last-viagra-cialis'], ['cardiac:pvcs-or-other-arrhythmia', 'm:5-lead ifthen:more-pvcs m2:normal-co2 recheck:palpitations-dizziness-syncope ask:repeat-ekg-or-labs'], ['cardiac:afib', 'm:5-lead'], ['cardiac:htn:on ACEi/ARB', 'm2:phenylephrine-for-low-bp ifthen:low-bp:vasopressin_if_refractory_(ACEi/ARB) meds:confirm-held:ACEi/ARB'], ['cardiac:htn:on CCB', 'meds:confirm-taken-dos:CCB'], ['cardiac:htn:on beta blocker', 'meds:confirm-taken-dos:beta_blocker'], ['cardiac:htn:on diuretic', 'meds:confirm-held:diuretic'], ['cardiac:htn:non-adherent', 'recheck:bp-meds-taken-this-morning'], ['cardiac:hld:on statin', 'meds:confirm-taken-dos:statin'], ['cardiac:aortic-stenosis', 'v:a-line m2:phenylephrine-for-low-bp ifthen:low-bp ask:a-line'], ['cardiac:heart-failure', 'v:a-line ask:a-line m2:phenylephrine-for-low-bp'], ['cardiac:pacemaker-icd', 'm:defib-pads-on'],
  ['airway:difficult-mask', 'a:opa-bougie-lma-in-reach i:ramp-head-up ifthen:desats-on-induction recheck:neck-rom-mouth-opening'], ['airway:grade-3', 'a:vl-first a:opa-bougie-lma-in-reach why:vl-first'], ['airway:limited-neck-rom', 'a:vl-first a:neutral-neck recheck:neck-rom-mouth-opening'],
  ['neuro:c-spine-disease', 'a:vl-first a:neutral-neck recheck:baseline-numbness-or-weakness goals:vl-with-the-neck-kept-neutral'], ['neuro:chronic-pain', 'post:home-meds-for-pain'],
  ['prior:ponv-motion-sickness', 'e:ondansetron e:dexamethasone p:aprepitant'], ['prior:ponv-motion-sickness:severe', 'm2:tiva why:tiva'], ['prior:malignant-hyperthermia', 'm2:tiva'],
  ['i:rocuronium', 'm:twitch-monitor e:sugammadex-by-twitches'], ['a:lma', 'e:lma-out-awake ifthen:laryngospasm why:lma goals:smooth-lma-on-the-first-try'], ['i:rsi', 'a:ett why:rsi'], ['a:nim-tube', 'm:nerve-monitoring m2:no-more-paralytic']
];

/* Contingency plans and case considerations: where each was checked. Empty source = reference pending */
window.CSRC = [
  ['Morgan & Mikhail, 7th ed., ch. 19', 'Laryngospasm, desaturation on induction, neck extension, preparing the nose before a nasal tube'],
  ['Morgan & Mikhail, 7th ed., ch. 24', 'Bronchospasm, pneumoperitoneum, bradycardia with insufflation, Trendelenburg'],
  ['Morgan & Mikhail, 7th ed., ch. 21', 'Increasing PVCs, hypertension with laryngoscopy'],
  ['Morgan & Mikhail, 7th ed., ch. 27', 'Venous air embolism, sudden hypotension during spine surgery'],
  ['Morgan & Mikhail, 7th ed., ch. 32', 'Lithotomy, cystoscopy with an LMA'],
  ['Morgan & Mikhail, 7th ed., ch. 35; ADA Standards of Care, 2026', 'Glucose above 180 or below 70'],
  ['Morgan & Mikhail, 7th ed., ch. 37', 'Smooth emergence, throat pack, FiO2 30% or less near cautery'],
  ['ASA older adult practice advisory, 2025; APSF brain health group, 2025; I-PROMOTE, JAMA Surg, 2024', 'Age 65 or older: midazolam only if needed'],
  ['Association of Anaesthetists and SOBA, 2015; Lemmens, Anesth Analg, 2006; Meyhoff, Anesth Analg, 2009; BMC Anesthesiol, 2021', 'Dosing weight in obesity'],
  ['ASA neuromuscular guideline, 2023; CMS quality measure 424', 'Extubation: train-of-four ratio and temperature'],
  ['Morgan & Mikhail, 7th ed., ch. 46', 'Interscalene block'],
  ['Morgan & Mikhail, 7th ed., ch. 56', 'Emergence hypertension, airway obstruction in PACU'],
  ['Morgan & Mikhail, 7th ed., ch. 2; APSF fire algorithm', 'Airway fire'],
  ['AHA advanced life support guideline, 2025', 'Unstable VT, arrest drugs'],
  ['FDA label: sildenafil; Kloner et al., J Am Coll Cardiol, 2003 (tadalafil)', 'Chest pain: PDE5 inhibitor before nitroglycerin'],
  ['DAS, BAETS and ENT UK thyroid hematoma guideline, 2022', 'Neck hematoma, neck swelling or stridor after neck surgery'],
  ['Vitale et al., neuromonitoring checklist, Spine Deform, 2014', 'Loss of MEP or SSEP signal'],
  ['Pluijms et al., Crit Care, 2015', 'Post-extubation stridor'],
  ['MHAUS recommendations', 'Malignant hyperthermia'],
  ['Abrishami et al., Can J Anesth, 2010', 'Accidental extubation while prone: LMA'],
  ['ASHP/IDSA surgical prophylaxis guideline, 2013', 'Antibiotic redose after 1,500 mL blood loss'],
  ['Lundstrøm et al., Cochrane Database Syst Rev, 2017', 'Plan review: tube planned without a paralytic (adults and adolescents)'],
  ['', 'Foley discomfort, epistaxis once a nasal tube is in, seizure']
];

/* Learning notes in our own words. read = Morgan & Mikhail chapter title (numbers change by edition) */
const MM = 'Morgan & Mikhail: ';
window.LEARN = {
  'pulm:osa': ['Opioids and sedatives worsen upper airway obstruction postoperatively. Use an opioid-sparing technique, ensure full reversal, extubate awake and recover head-up.', 'ASA sleep apnea guideline, 2014', MM + 'Ambulatory & Non–Operating Room Anesthesia'],
  'pulm:asthma': ['Bronchospasm is most often triggered by airway manipulation under light anesthesia. Deepen first. Propofol and ketamine are less irritating to the airway than desflurane.', 'Morgan & Mikhail, 7th ed., ch. 24', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'pulm:copd': ['Use a lower respiratory rate and a longer expiratory time (lower I:E ratio). Hypotension after intubation may reflect air trapping: disconnect the circuit and reassess.', 'Morgan & Mikhail, 7th ed., ch. 24; Can J Anesth, 2011 (air trapping, circuit disconnection)', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'pulm:recent-uri': ['Airway hyperreactivity can persist for about 6 weeks after a URI. Anticipate laryngospasm, bronchospasm and desaturation, particularly in children within 2 weeks.', 'Society for Pediatric Anesthesia, question of the week', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'gi:gerd': ['Assess current symptoms rather than the diagnosis alone. Active or supine reflux changes airway management more than GERD controlled on a PPI.', 'Morgan & Mikhail, 7th ed., ch. 18', MM + 'Preoperative Assessment'],
  'gi:glp-1': ['Gastric contents may be retained despite standard fasting. Risk is higher during dose escalation, at higher or weekly doses, and with GI symptoms. Options include a 24 h liquid diet, gastric ultrasound and RSI.', 'Multisociety GLP-1 guidance (ASA and others), 2024', MM + 'Preoperative Assessment'],
  'cardiac:cad': ['Tachycardia raises oxygen demand and shortens diastolic coronary filling. Blunt the response to laryngoscopy and maintain diastolic pressure.', 'Morgan & Mikhail, 7th ed., ch. 20, 21', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:heart-failure': ['Avoid abrupt decreases in contractility and volume overload. Use smaller, slower induction doses and allow for prolonged circulation time. Continuing an ACEi or ARB for reduced EF is reasonable.', 'AHA/ACC perioperative guideline, 2024', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:aortic-stenosis': ['Maintain sinus rhythm, a normal to slow rate, and SVR. Treat hypotension early with phenylephrine to preserve coronary perfusion.', 'OpenAnesthesia; MGH Clinical Anesthesia Procedures', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:afib': ['Establish rate control, the anticoagulant and the time of the last dose. Timing determines whether neuraxial or deep block techniques are appropriate.', 'Morgan & Mikhail, 7th ed., ch. 21; ASRA antithrombotic guideline, 5th ed., 2025', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:pvcs-or-other-arrhythmia': ['For new or increasing PVCs, evaluate anesthetic depth, oxygenation, CO2, potassium, magnesium and ischemia before antiarrhythmic therapy.', 'Morgan & Mikhail, 7th ed., ch. 19, 21', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:pacemaker-icd': ['Identify the device, indication, pacing dependence and last interrogation. A magnet usually produces asynchronous pacing in a pacemaker, but in an ICD it usually only suspends shocks. Some leadless pacemakers do not respond to a magnet.', 'AHA/ACC guideline, 2024; HRS; APSF', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'cardiac:htn': ['ACEi and ARB therapy increases the risk of hypotension after induction. When used only for controlled hypertension, holding 24 h before surgery may be beneficial. Consider vasopressin for hypotension refractory to phenylephrine and ephedrine.', 'AHA/ACC perioperative guideline, 2024', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'endo:type-2-dm': ['Autonomic neuropathy may cause gastroparesis and hemodynamic lability. Target glucose 100 to 180 mg/dL; dexamethasone raises it. SGLT2 inhibitors should be stopped 3 to 4 days before surgery.', 'ADA Standards of Care, 2026; AHA/ACC guideline, 2024', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:type-1-dm': ['Do not discontinue basal insulin completely: ketoacidosis can develop while fasting. Check glucose hourly and target 100 to 180 mg/dL.', 'ADA Standards of Care, 2026 (glucose range)', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:hypothyroid': ['Treated or mild disease should not delay surgery. Severe untreated disease is associated with low cardiac output, delayed gastric emptying, hypothermia and delayed emergence.', 'Morgan & Mikhail, 7th ed., ch. 35; NYSORA (gastric emptying)', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'endo:ckd': ['Check potassium before succinylcholine. Avoid morphine and meperidine because of active metabolite accumulation. Cisatracurium elimination is independent of renal function.', 'FDA labels: morphine, meperidine, cisatracurium', MM + 'Anesthesia for Patients with Kidney Disease'],
  'endo:chronic-steroids': ['Hypotension refractory to fluids and vasopressors may indicate adrenal insufficiency. Consider stress-dose steroids based on duration of therapy and surgical stress.', 'Morgan & Mikhail, 7th ed., ch. 35', MM + 'Anesthesia for Patients with Endocrine Disease'],
  'neuro:stroke-tia': ['Elective surgery is generally delayed at least 3 months after stroke. Document the baseline neurologic examination so that new deficits can be identified.', 'AHA/ACC perioperative guideline, 2024', MM + 'Anesthesia for Patients with Neurological & Psychiatric Diseases'],
  'neuro:seizures': ['Continue antiepileptic therapy on the day of surgery. Chronic phenytoin or carbamazepine shortens the duration of rocuronium, so monitor TOF.', 'FDA label: rocuronium', MM + 'Anesthesia for Patients with Neurological & Psychiatric Diseases'],
  'neuro:c-spine-disease': ['Keep the neck neutral, with in-line stabilization if instability is suspected. Video laryngoscopy requires less cervical motion. Document baseline deficits before induction.', 'Morgan & Mikhail, 7th ed., ch. 19', MM + 'Airway Management'],
  'neuro:chronic-pain': ['Continue baseline opioids and buprenorphine, and add non-opioid analgesics. Discontinuing buprenorphine complicates postoperative analgesia.', 'ASRA multisociety panel, 2021', MM + 'Chronic Pain Management'],
  'neuro:neuromuscular-disease': ['Myasthenia gravis: resistance to succinylcholine and marked sensitivity to rocuronium. Muscular dystrophy: avoid succinylcholine and volatile agents.', 'FDA labels: rocuronium, succinylcholine', MM + 'Anesthesia for Patients with Neuromuscular Disease'],
  'airway:difficult-mask': ['Define the rescue sequence before induction: ramping, oral airway, two-hand technique, supraglottic airway. State the trigger for moving to the next step.', 'Morgan & Mikhail, 7th ed., ch. 19; ASA difficult airway guideline, 2022', MM + 'Airway Management'],
  'airway:grade-3': ['Optimize the first attempt. Have video laryngoscopy, a bougie and a supraglottic airway immediately available, and limit the number of attempts.', 'Morgan & Mikhail, 7th ed., ch. 19; ASA difficult airway guideline, 2022', MM + 'Airway Management'],
  'prior:ponv-motion-sickness': ['Risk factors: female sex, nonsmoker, prior PONV or motion sickness, postoperative opioids. Any risk: two prophylactic agents. Three or more factors: also lower the baseline risk, because data on three or more agents are limited. Propofol TIVA lowers risk about as much as adding ondansetron to a volatile, so prophylaxis with a volatile technique is a reasonable default.', 'Fifth Consensus Guidelines for PONV, 2025', MM + 'Postanesthesia Care'],
  'prior:malignant-hyperthermia': ['Avoid volatile agents and succinylcholine. Flush the machine or use activated charcoal filters, use TIVA, and confirm the location of dantrolene.', 'MHAUS recommendations', MM + 'Thermoregulation, Hypothermia, & Malignant Hyperthermia'],
  'prior:pseudocholinesterase-deficiency': ['Succinylcholine may cause paralysis lasting hours. Use rocuronium with sugammadex available. If succinylcholine was given, maintain sedation and ventilation until TOF recovers.', 'Morgan & Mikhail, 7th ed., ch. 11', MM + 'Neuromuscular Blocking Agents'],
  'cardiac:autonomic-disorder': ['Blood pressure may be labile: hypotension after induction, hypertension with stimulation. Clonidine should not be interrupted, as abrupt withdrawal can cause severe rebound hypertension.', 'OpenAnesthesia', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'endo:low-platelets': ['Obtain a current platelet count. Evidence for the traditional 50,000 threshold in dental procedures is limited, so the decision is individualized with the surgeon. Reconsider nasal intubation and ketorolac.', 'World Workshop on Oral Medicine VII, 2019', MM + 'Preoperative Assessment'],
  'endo:sickle-cell-trait': ['Sickle cell trait is usually uncomplicated perioperatively. Maintain oxygenation, normothermia, hydration and normal pH.', 'BJA Education, 2018', MM + 'Fluid Management & Blood Component Therapy'],
  'pulm:snores-no-sleep-study': ['Complete a STOP-BANG assessment. Manage patients at intermediate or high risk as presumed OSA.', 'Morgan & Mikhail, 7th ed., ch. 44 (STOP-Bang)', MM + 'Ambulatory & Non–Operating Room Anesthesia'],
  'allergy:penicillin': ['Cefazolin does not share a side chain with penicillin, and cross-reactivity is rare. Clarify the type of reaction and confirm the antibiotic choice with the team.', 'AAAAI/ACAAI drug allergy practice parameter, 2022', MM + 'Preoperative Assessment'],
  'starter:oral': ['The airway is shared with the surgical team. Agree in advance on the tube, throat pack and responsibility for its removal. Suction under direct vision before extubation.', 'Morgan & Mikhail, 7th ed., ch. 37', MM + 'Anesthesia for Otolaryngology–Head & Neck Surgery'],
  'starter:face': ['Eye protection, tape and BIS may encroach on the surgical field, so confirm placement before draping. After periorbital fat or filler injection, assess vision and strength in PACU: arterial embolism is rare but can cause blindness.', 'Arterial embolism after facial fat grafting, systematic review, 2023', MM + 'Anesthesia for Otolaryngology–Head & Neck Surgery'],
  'starter:beach': ['In the sitting position, cerebral perfusion pressure is lower than brachial cuff pressure by about 0.75 mmHg per cm of height difference. Reference blood pressure to the tragus.', 'APSF', MM + 'Anesthesia for Orthopedic Surgery'],
  'starter:thyroid': ['Nerve monitoring requires intact neuromuscular transmission, so limit rocuronium to a single small dose. Recheck ETT position after neck extension. For an expanding neck hematoma, open the wound first.', 'DAS, BAETS and ENT UK thyroid hematoma guideline, 2022; nerve monitoring and rocuronium dose study, 2019 (PMID 31105118)', MM + 'Anesthesia for Otolaryngology–Head & Neck Surgery'],
  'starter:lap': ['Peritoneal stretch during insufflation can cause abrupt bradycardia: request release of pneumoperitoneum, then give glycopyrrolate or atropine. Recheck ETT depth after Trendelenburg because of mainstem migration.', 'Morgan & Mikhail, 7th ed., ch. 24', MM + 'Anesthesia for Patients with Respiratory Disease'],
  'starter:spine': ['MEP monitoring requires intact neuromuscular transmission, so give a single dose of paralytic. For signal loss: notify the surgeon, raise MAP, then review drugs, temperature and hemoglobin. Prolonged prone surgery with significant blood loss carries a risk of visual loss, so keep the head level with or above the heart.', 'ASA practice advisory on visual loss, 2019; OpenAnesthesia (evoked potentials)', MM + 'Anesthesia for Neurosurgery'],
  'starter:disc': ['The great vessels lie immediately anterior to the disc. Abrupt hypotension without visible bleeding suggests vascular injury. Procedures may end quickly, so time the last dose of paralytic.', 'Morgan & Mikhail, 7th ed., ch. 27 (timing of paralytic: reference pending)', MM + 'Anesthesia for Neurosurgery'],
  'starter:acdf': ['Retraction increases cuff pressure and may contribute to recurrent laryngeal nerve injury, so discuss reducing cuff pressure once retractors are placed. Postoperative neck swelling is an airway emergency: open the wound early.', 'Garg, 2010 (cuff pressure); Debkowska et al. (airway swelling and hematoma)', MM + 'Anesthesia for Neurosurgery'],
  'starter:tonsil': ['Children with sleep-disordered breathing have increased opioid sensitivity, so use reduced doses. Codeine and tramadol are contraindicated under age 18 after tonsillectomy. Suction under direct vision before extubation.', 'FDA safety communication, 2017; AAO-HNS tonsillectomy guideline, 2019; SPA case guide', MM + 'Pediatric Anesthesia'],
  'starter:cords': ['Confirm the procedure. Open thyroplasty requires a cooperative patient for voice assessment. Endoscopic injection requires a microlaryngeal tube and immobility.', 'Morgan & Mikhail, 7th ed., ch. 37; medialization laryngoplasty series, J Voice, 2020', MM + 'Anesthesia for Otolaryngology–Head & Neck Surgery'],
  'starter:robot': ['Once the robot is docked, the table cannot be moved and patient access is limited. Secure lines, ETT and padding beforehand, and maintain full paralysis until undocking.', 'Outpatient robotic surgery review, Adv Anesth, 2022', MM + 'Anesthesia for Genitourinary Surgery'],
  'starter:breast': ['Regional block and surgeon infiltration count toward one maximum local anesthetic dose. Confirm the combined total before injection.', 'ASRA local anesthetic toxicity guidance', MM + 'Local Anesthetics'],
  'neuro:narrow-angle-glaucoma': ['Transdermal scopolamine is contraindicated in angle-closure glaucoma. Postoperative eye pain, halos or blurred vision requires urgent evaluation.', 'FDA label: scopolamine', MM + 'Anesthesia for Ophthalmic Surgery'],
  'endo:g6pd-deficiency': ['Methylene blue, the usual treatment for methemoglobinemia, is contraindicated because of the risk of hemolysis. Suspect methemoglobinemia when low SpO2 does not respond to oxygen and blood appears brown.', 'FDA label: methylene blue', MM + 'Fluid Management & Blood Component Therapy'],
  'cardiac:pfo-or-shunt': ['Venous air can cross to the systemic circulation. De-air all lines, avoid nitrous oxide, and avoid coughing and elevated airway pressures. A known PFO is associated with a higher risk of ischemic stroke in the 30 days after surgery.', 'Morgan & Mikhail, 7th ed., ch. 8, 21; Ng et al., JAMA, 2018 (stroke risk) (coughing: reference pending)', MM + 'Anesthesia for Patients with Cardiovascular Disease'],
  'neuro:adhd': ['Chronic stimulant use may deplete the catecholamine stores that ephedrine depends on. Evidence at prescribed doses is limited; a small series reported stable anesthetics. Phenylephrine is the more reliable first-line vasopressor.', 'Morgan & Mikhail, 7th ed., ch. 28 (stimulant misuse); Anesth Analg, 2006 (8 patients on prescribed amphetamines)', MM + 'Adrenergic Agonists & Antagonists'],
  'starter:cysto': ['Brief but highly stimulating. Ensure adequate depth before instrumentation to prevent movement and laryngospasm.', '', MM + 'Anesthesia for Genitourinary Surgery']
};

/* Made-up example day */
const P = (...ids) => Object.fromEntries(ids.map(x => { const [id, k, d] = x.split('~'); return [id, { k: k ? k.split(';') : [], ...(d ? { d } : {}) }]; }));
window.EXAMPLE = {
  f: { room: '7', staff: 'Rivera', senior: 'Okafor', intern: 'Lane', goal: 'Concise patient presentation with plan and primary concern' },
  cases: [
    { f: { proc: 'Shoulder arthroscopy, rotator cuff repair', cat: 'Ortho, shoulder and elbow', side: 'R', start: '07:30', age: '58', sex: 'M', wt: '104', ht: '178', pos: 'Beach chair', surg: 'Haddad', asa: 'III · >4', block: 'Interscalene' }, st: 'beach',
      v: { airway: { c: P('easy-mask', 'grade-2a~DL', 'prior-tube~7.5 ETT') }, cardiac: { c: P('htn~on ACEi/ARB', 'gt-4-mets') }, pulm: { c: P('osa~moderate;not using CPAP') }, gi: { c: P('denies-gerd') }, endo: { c: P('type-2-dm~oral meds') }, neuro: { c: P('c-spine-disease~~full ROM') }, medlist: { t: 'Lisinopril|Confirm held\nMetformin|Confirm held\nAtorvastatin|Confirm taken', c: {} }, prior: { c: P('ga-before-no-problems-reported') }, allergy: { c: P('nkda') }, labs: { c: P('bmp-normal', 'a1c~~7.1') },
        big: { t: 'R rotator cuff tear · HTN on ACEi · moderate OSA, not using CPAP · type 2 DM on oral meds · NKDA' },
        v: { c: P('1-piv') }, p: { c: P('midazolam~1 mg', 'scheduled-block~~R interscalene', 'cefazolin~2 g') }, m: { c: P('twitch-monitor', 'cuff-pulse-ox-on-non-operative-arm') }, i: { c: P('ramp-head-up', 'fentanyl~1', 'lidocaine~1', 'propofol~1.5;2', 'rocuronium~0.6') }, a: { c: P('ett~7.5', 'dl-first-vl-backup') }, m2: { c: P('sevo', 'low-opioid', 'phenylephrine-for-low-bp') }, e: { c: P('ondansetron~4 mg', 'dexamethasone~4 mg', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'awake-head-up') }, post: { c: P('acetaminophen', 'osa-monitoring-in-pacu', 'home-vs-floor') },
        ifthen: { c: P('low-bp-sitting-up', 'low-bp~vasopressin if refractory (ACEi/ARB)', 'glucose-gt-180') }, recheck: { c: P('cpap-at-home', 'baseline-numbness-or-weakness') }, ask: { c: P('home-vs-floor') }, why: { c: P('low-opioid', 'awake-extubation') }, goals: { t: 'Reference blood pressure to the tragus in beach chair' } } },
    { f: { proc: 'Laparoscopic cholecystectomy', cat: 'General surgery', start: '10:15', age: '34', sex: 'F', wt: '71', ht: '165', pos: 'Supine', surg: 'Marsh', asa: 'II · >4' }, st: 'lap',
      v: { airway: { c: P('no-prior-anesthesia-record-found') }, cardiac: { c: P('gt-4-mets') }, pulm: { c: P('asthma~well controlled;albuterol only') }, gi: { c: P('gerd~active symptoms') }, neuro: { c: P('migraine', 'anxiety') }, prior: { c: P('ponv-motion-sickness') }, medlist: { t: 'Albuterol PRN|Confirm taken\nSertraline|Confirm taken', c: {} }, labs: { c: P('cbc-normal') }, allergy: { c: P('sulfa~rash') },
        big: { t: 'Gallstones with reflux symptoms · well controlled asthma · motion sickness · sulfa allergy' },
        v: { c: P('1-piv') }, p: { c: P('albuterol~2–4 puffs', 'aprepitant~40 mg PO', 'midazolam~2 mg') }, m: { c: P('twitch-monitor') }, i: { c: P('rsi', 'fentanyl~1', 'lidocaine~1', 'propofol~2;2.5', 'rocuronium~1.2') }, a: { c: P('ett~7.0', 'vl-first') }, m2: { c: P('sevo', 'full-paralysis') }, e: { c: P('ondansetron~4 mg', 'dexamethasone~8 mg', 'sugammadex-by-twitches~2 mg/kg (≥2 twitches)', 'smooth-awake-extubation') }, post: { c: P('acetaminophen', 'ketorolac-per-surgeon', 'home') },
        ifthen: { c: P('wheeze-bronchospasm', 'hr-drops-with-stimulation') }, recheck: { c: P('wheeze-last-albuterol', 'reflux-nausea-or-early-fullness-today') }, ask: { c: P('rsi-or-standard-induction') }, why: { c: P('rsi') }, goals: { c: P('explain-my-induction-choice-in-one-line') } } }
  ]
};
window.MAPDATA = { slug, chip };
}
window.LEARN['starter:lapadm'] = window.LEARN['starter:lap'];

/* Regional and neuraxial techniques by region. A star marks techniques with no side */
window.BLOCKS = {
  'Upper limb': 'Interscalene|Superior trunk|Supraclavicular|Infraclavicular|Axillary|Suprascapular|Forearm nerve blocks|Wrist block|Digital block|Bier block (IV regional)',
  'Lower limb': 'Adductor canal|Femoral|IPACK|Fascia iliaca|PENG|Lumbar plexus|Popliteal sciatic|Proximal sciatic|Saphenous|Ankle block|Lateral femoral cutaneous|Obturator',
  'Chest and abdomen': 'TAP|Subcostal TAP|Rectus sheath|Quadratus lumborum|Ilioinguinal / iliohypogastric|Erector spinae (ESP)|Paravertebral|PECS I / II|Serratus anterior|Intercostal|Parasternal|Pudendal|Penile*',
  'Head and neck': 'Superficial cervical plexus|Scalp*|Peribulbar|Retrobulbar|Sub-Tenon|Airway blocks*',
  'Neuraxial': 'Spinal*|Epidural*|Combined spinal-epidural*|Caudal*'
};
/* Usual choices for an operation, offered first. The first match wins */
window.BLOCKFOR = [
  [/shoulder|rotator|clavicle|humer(al|us)|biceps teno|bankart|latarjet/i, 'Interscalene|Superior trunk|Supraclavicular|Suprascapular'], [/elbow|olecranon|forearm|radius|ulna/i, 'Supraclavicular|Infraclavicular|Axillary'], [/carpal|wrist|hand|finger|thumb|trigger|dupuytren|scaph/i, 'Axillary|Supraclavicular|Wrist block|Bier block (IV regional)'], [/fistula|dialysis access|AV graft/i, 'Supraclavicular|Axillary'],
  [/total knee|knee arthroplasty|TKA/i, 'Adductor canal|IPACK|Spinal|Femoral'], [/ACL|MPFL|patell|quadriceps|knee|tibial plateau/i, 'Adductor canal|Femoral|IPACK'], [/hip|acetab|femur|femoral neck|intertroch/i, 'PENG|Fascia iliaca|Spinal|Lumbar plexus'], [/below-knee|transtibial/i, 'Popliteal sciatic|Saphenous|Spinal'], [/above-knee/i, 'Femoral|Proximal sciatic|Spinal'], [/ankle|achilles|foot|bunion|hammer|metatars|calcan|lisfranc|toe|hindfoot|pilon|fibula|tibia/i, 'Popliteal sciatic|Saphenous|Ankle block'],
  [/cesarean|c-section/i, 'Spinal|Combined spinal-epidural|Epidural|Quadratus lumborum|TAP'], [/labor|vaginal delivery/i, 'Epidural|Combined spinal-epidural'], [/breast|mastectomy|lumpectomy|axillary node/i, 'PECS I / II|Paravertebral|Erector spinae (ESP)|Serratus anterior'], [/thorac(ic|otomy)|VATS|lobectomy, lung|lobectomy|esophagectomy|rib/i, 'Erector spinae (ESP)|Paravertebral|Epidural|Serratus anterior|Intercostal'], [/CABG|sternotomy|valve replacement/i, 'Parasternal|Erector spinae (ESP)'],
  [/inguinal|orchi|hydrocele|varicocele/i, 'Ilioinguinal / iliohypogastric|TAP|Spinal'], [/umbilical|ventral|epigastric hernia/i, 'Rectus sheath|TAP'], [/circumcision|hypospadias/i, 'Penile|Caudal'], [/laparotomy|whipple|cystectomy|open .*(colectomy|nephrectomy)|liver|hepatectomy/i, 'Epidural|TAP|Erector spinae (ESP)|Quadratus lumborum'], [/laparoscop|robotic|appendectomy|colectomy|cholecyst|hysterectomy|nephrectomy|prostatectomy/i, 'TAP|Subcostal TAP|Quadratus lumborum'],
  [/carotid|thyroid|parathyroid/i, 'Superficial cervical plexus'], [/craniotomy|deep brain/i, 'Scalp'], [/cataract|vitrect|retina|glaucoma|cornea/i, 'Peribulbar|Sub-Tenon'], [/spine|lamin|fusion|discectomy|scoliosis/i, 'Erector spinae (ESP)'], [/TURP|TURBT|cystoscopy|hemorrhoid|perineal/i, 'Spinal']
];

/* One line that always shows under the dose choices */
window.DOSENOTE = { 'e:dexamethasone': 'Usual nausea dose: 4 to 8 mg. 10 mg is above that range. Fifth Consensus, 2025.' };
/* Short explanations behind the i button beside each field */
window.HELP = {
 "df:date": "Date of surgery. Used to sort your days and to erase patient details 3 days after the case. It is not printed unless you turn that on.",
 "df:room": "Operating room or anesthetizing location, such as 8, MRI or Endo.",
 "df:staff": "The anesthesiologist supervising you today. Last name is enough. The surgeon has a separate field.",
 "df:senior": "The senior anesthesia resident or fellow you are paired with, if any.",
 "df:intern": "You. It carries over to your next day.",
 "day:surg": "The operating surgeon. With more than one case, enter it for each case below.",
 "df:goal": "One skill or topic you want to work on today, to tell your attending in the morning. Examples: first awake fiberoptic, titrate remifentanil, interscalene block. Prints on your full version only, not on the copy you share.",
 "ncase": "How many cases you have in this room today. Pick a number and a short entry for each appears below. You can add more later.",
 "cf:proc": "The operation, by name or abbreviation. Picking one from the list fills in the service, usual position and a starting plan you can edit.",
 "cf:cat": "The surgical specialty. Filled in when you pick a procedure. It sorts your case library.",
 "side": "Side of the operation, as on the consent. Prints in front of the procedure.",
 "cf:lvl": "Spinal level or exact site, such as L4–L5 or left index finger.",
 "cf:age": "Age in years. For infants, write months or weeks, such as 8 mo. Under 18, dose amounts are off until an attending has reviewed them.",
 "sex": "Used for ideal body weight, nausea risk and blood volume. More has gender options, which print in words.",
 "cf:asar": "Optional. The condition that sets the class, such as BMI 42 with OSA on CPAP. Prints in the patient summary.",
 "cf:gi": "Optional. Prints in words in place of M or F. Dose math still uses the M or F above.",
 "cf:wt": "Most recent weight. All weight-based doses use it. Tap kg to switch to lb.",
 "cf:ht": "Used for BMI and ideal body weight. Write cm, or feet and inches such as 5'10.",
 "asa": "ASA physical status, with adult examples from the ASA (2020):\nI  Healthy, non-smoker, little or no alcohol.\nII  Mild disease, no real limits: smoker, BMI 30 to 40, pregnancy, well-controlled diabetes or hypertension.\nIII  Severe disease with real limits: BMI 40 or more, COPD, poorly controlled diabetes or hypertension, pacemaker, regular dialysis, MI, stroke, TIA or stent more than 3 months ago.\nIV  Constant threat to life: MI, stroke, TIA or stent within 3 months, ongoing ischemia, severe valve disease, severely low EF, sepsis, shock.\nV  Not expected to survive without the operation: ruptured aneurysm, massive trauma.\nE  Add for an emergency, when delay raises the risk to life or limb.",
 "cf:pos": "Position during surgery. It changes the suggestions, such as eye and face checks when prone.",
 "cf:start": "Scheduled start. The first case starts at 7:30 AM until you change it. Cases sort by this time.",
 "cf:surg": "The operating surgeon, not the anesthesiologist.",
 "cf:wtn": "Month the weight and height were charted, so you know if they are out of date. The list shows month and year. It prints as time passed, such as 2 months ago, because an exact chart date is a patient identifier.",
 "flags": "The history that changes the plan the most, so you check for it first. Anything you tap here is also filled in under Assessment.",
 "allergy-q": "Tap each allergy, then its reaction. Not listed? Use Other allergy and type it.",
 "cf:asa": "ASA class, with functional capacity (METs) if you like. Fewer than 4 METs means unable to climb a flight of stairs.",
 "cf:npo": "Last solids and clear liquids, such as solids 2100, clears 0500.",
 "cf:hgb": "Hemoglobin and platelets, such as 12.8 / 210.",
 "cf:cr": "Creatinine and potassium, such as 0.9 / 4.1.",
  "mets": "Functional capacity in metabolic equivalents (METs):\n1  Eating, dressing, sitting.\n2 to 3  Slow walk on level ground, light housework.\n4  One flight of stairs, a hill, or brisk walking at 4 mph.\n5 to 10  Two flights without stopping, heavy housework, golf without a cart, doubles tennis.\nOver 10  Running, singles tennis, swimming laps, skiing.\nUnder 4 is poor. The 2024 AHA/ACC guideline prefers a scored questionnaire (DASI); 34 or less means higher risk.",
 "ivs": "Where you would like the peripheral IV. Leave Either if it does not matter. Non-op is the side opposite the operation. It is checked against limb precautions and the operative side.",
 "aw3": "Your first choice and two backups. They fill in from the airway you pick below. Change any of them.",
 "labw": "Sets one date for every result picked here. To date one result differently, use the menu beside it. Dates print as time passed, such as 2 weeks ago, because an exact chart date is a patient identifier.",
 "cern": "Your note as plain text, ready to paste. Pick the format your hospital uses, or add it once and it is kept on this device. Copy on the same computer you chart on. Blanks are marked so you can jump to them.",
 "cf:risk": "Choose only after the conversation has happened. It prints in the note exactly as chosen.",
 "chip:post:ketorolac-per-surgeon": "Use 15 mg for age 65 or older, kidney disease, or weight under 50 kg. Otherwise 30 mg IV. Avoid with bleeding risk or advanced kidney disease.\nSource: FDA label.",
 "chip:e:dexamethasone": "Nausea: 4 to 8 mg at induction. 4 to 5 mg worked about as well as 8 to 10 mg in a 60-trial meta-analysis (Anesth Analg, 2013), and 8 mg is favored when you also want pain relief.\nPoorly controlled diabetes: 4 mg, or skip it. Glucose rises, mostly at 8 mg with a high A1c.\n10 mg is above the nausea range. With an interscalene block it lasted no longer than 4 mg (Can J Anesth, 2016, 69 patients).\nChildren: 0.15 mg/kg.\nSources: Fifth Consensus, 2025; Anesth Analg, 2013; PADDAG, 2021; Can J Anesth, 2016.",
 "chip:e:ondansetron": "4 mg near the end of surgery. Pair it with a drug from another class, such as dexamethasone. Prolongs QT.\nSources: Fifth Consensus, 2025; FDA label.",
 "chip:e:droperidol": "0.625 mg near the end of surgery. The FDA label has a boxed QT warning, written for larger doses. At this dose the QT effect is similar to ondansetron.\nSources: Fifth Consensus, 2025; FDA label.",
 "chip:e:sugammadex-by-twitches": "Go by the twitch monitor: 2 mg/kg with 2 or more twitches, 4 mg/kg with a deep block, 16 mg/kg only right after an RSI dose. Use actual weight, also in obesity. Confirm a ratio of 0.9 or more before extubation.\nSources: FDA label; ASA guideline, 2023; BMC Anesthesiol, 2021.",
 "chip:e:neostigmine-glycopyrrolate": "Only for a shallow block (ratio 0.4 to 0.9). It is slower and less reliable than sugammadex for deeper block. Confirm a ratio of 0.9 or more.\nSource: ASA guideline, 2023.",
 "chip:p:midazolam": "Not selected for you. Routine sedative premedication did not improve patient satisfaction (I-PROMOTE, JAMA Surg, 2024, ages 65 to 80, by mouth). Reasonable for real anxiety.\nAge 65 or older: a single dose does not have to be avoided, but weigh the need.\nSources: I-PROMOTE, JAMA Surg, 2024; ASA advisory and APSF, 2025.",
 "chip:p:cefazolin": "2 g, or 3 g at 120 kg or more, within 60 minutes before incision. Repeat every 4 hours. It does not share a side chain with penicillin, so cross-reaction is rare.\nSources: ASHP/IDSA, 2013; AAAAI, 2022.",
 "chip:i:rocuronium": "0.6 mg/kg for a routine tube. 1 to 1.2 mg/kg for RSI. 0.3 mg/kg when nerve monitoring needs early recovery.\nObesity: ideal weight gives a shorter block with similar intubating conditions. The FDA label uses actual weight.\nSources: FDA label; Meyhoff, Anesth Analg, 2009; Kaohsiung J Med Sci, 2020.",
 "chip:i:succinylcholine": "1 to 1.5 mg/kg by actual weight, also in obesity. The FDA label range is 0.3 to 1.1 mg/kg.\nAvoid with malignant hyperthermia risk, high potassium, muscular dystrophy or pseudocholinesterase deficiency.\nSources: FDA label; Lemmens, Anesth Analg, 2006.",
 "chip:i:propofol": "Healthy adult: 1.5 to 2.5 mg/kg. Age over 65, frail or ASA III to IV: 1 to 1.5 mg/kg.\nObesity: dose by lean or adjusted weight, then give more to effect.\nSources: FDA label; Association of Anaesthetists, 2015.",
 "chip:i:rsi": "For a real aspiration risk: full stomach, bowel obstruction, active reflux, or a GLP-1 drug with a recent dose increase or stomach symptoms.\nSource: multisociety GLP-1 guidance, 2024.",
 "chip:m2:tiva": "Clear reasons: malignant hyperthermia risk, motor evoked potentials, or severe past nausea. For nausea alone, TIVA is about equal to a volatile plus ondansetron.\nSources: Fifth Consensus, 2025; MHAUS.",
 "chip:e:dexmedetomidine": "For a smooth or pediatric wake-up. Give IV over about 10 minutes near the end of surgery, not as a fast push. A fast push causes bradycardia and a brief rise in BP. In 216 adults, 1 mcg/kg controlled coughing best and every dose lowered BP.\nSource: Aouad, Anesth Analg, 2019.",
 "chip:e:nitrous": "Inhaled. Run it while the volatile washes out, then switch to 100% oxygen before extubation. Avoid with pneumothorax, bowel obstruction, middle ear surgery or gas in the eye. Adds nausea risk. \nAgitation in children, two small trials: less when it ran during the washout (20 children; J Anesth, 2005), no difference when it ran during the case (80 children; Korean J Anesthesiol, 2014).",
 "rb": "Whether a nerve block, spinal or epidural is planned. Discuss puts it on your list to discuss before the case instead of in the plan.",
 "bk:n": "The block you plan to do. Common choices for this operation come first. Choose Other to type your own.",
 "bks": "Side of the block. It starts as the side of the operation. Confirm it at the block time-out.",
 "bkt": "Single shot is one injection. Catheter is a continuous infusion after surgery.",
 "bk:x": "Local anesthetic, concentration and volume, or who is placing it. Example: ropivacaine 0.5% 20 mL, by the regional team.",
 "box:allergy": "Drug and reaction. Tap NKDA if there are none. Separate a true allergy from a side effect.",
 "exam": "Copy the exam from a past anesthesia record or pre-op visit, or enter your own on the day. Pick only what you have. FB on the sheet means fingerbreadths.",
 "box:airway": "What predicts mask ventilation and intubation: Mallampati, thyromental distance, mouth opening, neck motion, teeth, beard, and how past intubations went.",
 "box:cardiac": "Conditions, how well controlled they are, exercise tolerance, and the latest EKG or echo that changes your plan.",
 "box:pulm": "Sleep apnea and CPAP use, asthma or COPD control, home oxygen, smoking, and any recent cold.",
 "box:gi": "Anything that raises aspiration risk: reflux, GLP-1 drugs, gastroparesis, full stomach.",
 "box:endo": "Kidney, diabetes, thyroid, steroid use, bleeding and blood thinners.",
 "box:neuro": "Stroke, seizures, neck disease, chronic pain, and any weakness or numbness to document before a block or positioning.",
 "box:meds": "What to confirm was taken, held, or last dosed on the day of surgery. The full home list does not need to be here.",
 "box:prior": "Past anesthetics: airway grade, nausea, awareness, and family history of malignant hyperthermia or pseudocholinesterase deficiency.",
 "box:labs": "Only results that affect the plan, with the date if they are old.",
 "box:v": "Vascular access. IV number and size, arterial or central line, type and screen.",
 "box:p": "Premedication, position and anything to finish before induction, such as antibiotics or a block.",
 "box:m": "Monitors beyond the ASA standard set, such as twitch monitor, BIS or arterial line.",
 "box:i": "Induction drugs and doses, and whether you need rapid sequence.",
 "box:a": "First airway plan and the backup: device, size, blade or video.",
 "box:m2": "Maintenance. Volatile or TIVA, opioid plan, paralysis, blood pressure support.",
 "box:e": "Emergence. Nausea prevention, reversal, and awake or deep extubation.",
 "box:post": "Pain plan after surgery and where the patient goes.",
 "box:ifthen": "The one or two problems most likely in this case and your first move for each.",
 "box:consid": "What makes this operation or patient different. Two to four short lines.",
 "box:recheck": "Questions to ask or findings to confirm at the bedside on the day of surgery.",
 "box:ask": "Decisions to settle with the surgeon, the anesthesia team or at the team brief before the case starts.",
 "box:why": "Why you chose this plan, in a line. Useful for teaching and when the plan is questioned.",
 "box:goals": "One or two things to learn from this case. Prints on your full version only.",
 "fmt": "Day Sheet puts up to three cases on one page that folds to pocket size. Case Plan is one full page per case.",
 "pv": "Full version is yours: it adds the Quick Reference, room setup and your learning goals. Plan only is the clean copy to share with the team."
};

/* ---------- Version 6.5: allergies, red flags, positions and intra-op charting options ---------- */
{ const bx = id => window.SHARED_DEFAULT.boxes.find(b => b.id === id), ADD = (id, l) => { const b = bx(id); for (const x of l.trim().split('\n')) { const k = window.CHIP(x.trim()); if (!b.chips.some(q => q.id === k.id)) b.chips.push(k); } }, OPT = (id, c, o) => { const k = bx(id).chips.find(q => q.id === c); k.o = [...new Set([...k.o, ...o.split(';').map(q => q.trim())])]; };
  { const b = bx('allergy'), other = b.chips.find(k => k.id === 'other-allergy'); b.chips = b.chips.filter(k => k !== other);
  ADD('allergy', `Cephalosporin
clindamycin@@Clindamycin
Vancomycin | infusion reaction (flushing); rash; hives; angioedema / anaphylaxis
macrolide@@Macrolide (azithromycin, erythromycin)
fluoroquinolone@@Fluoroquinolone (ciprofloxacin, levofloxacin)
+tetracycline@@Tetracycline (doxycycline)
+Metronidazole
+Nitrofurantoin
Morphine | itching; hives; nausea; angioedema / anaphylaxis
oxycodone-or-hydrocodone@@Oxycodone / hydrocodone | itching; nausea; rash
+Acetaminophen
+Tramadol
local-anesthetic@@Local anesthetic | lidocaine; ester type; palpitations with epinephrine; hives; angioedema / anaphylaxis
neuromuscular-blocker@@Neuromuscular blocker | rocuronium; succinylcholine; angioedema / anaphylaxis
+Propofol
+sugammadex-allergy@@Sugammadex
+Midazolam
chlorhexidine@@Chlorhexidine | hives; skin irritation; angioedema / anaphylaxis
povidone-iodine@@Povidone-iodine (Betadine)
+Gadolinium contrast
+heparin-hit@@Heparin | HIT; low platelets; rash
+Protamine
+blood-product@@Blood product | hives; fever; angioedema / anaphylaxis
+ace-inhibitor@@ACE inhibitor | cough; angioedema
+statin@@Statin | muscle pain
+Ondansetron | headache; QT prolongation; rash
metoclopramide-or-prochlorperazine@@Metoclopramide / prochlorperazine | dystonia; restlessness
+Promethazine
+antiseizure-drug@@Antiseizure drug | rash; severe skin reaction (SJS)
+Corticosteroid
+Insulin
egg@@Egg
soy@@Soy
peanut-or-tree-nut@@Peanut / tree nut
shellfish-or-fish@@Shellfish / fish
+Milk
+Gluten or wheat
+alpha-gal@@Red meat (alpha-gal)
+gelatin@@Gelatin
+latex-cross-foods@@Banana, avocado, kiwi (latex cross-reaction)
+bee-or-wasp@@Bee / wasp sting
+pollen-dust-pets@@Pollen, dust, pets | seasonal; hives; wheeze
+Suture or skin glue`); b.chips.push(other); ADD('allergy', `other-allergy-2@@Another allergy
+other-allergy-3@@Third other allergy`); }
  ADD('airway', `known-difficult-airway@@Known difficult airway | mask; DL; VL; awake fiberoptic; airway letter`);
  ADD('cardiac', `recent-mi-or-stent@@Recent MI or stent | MI <60 days; stent <6 months; on dual antiplatelet`);
  ADD('endo', `isolation@@Isolation precautions | MRSA; C. diff; TB / airborne; COVID / flu
+adrenal-insufficiency@@Adrenal insufficiency`);
  ADD('prior', `difficult-iv@@Difficult IV access | ultrasound; prior central line
declines-blood@@Declines blood products | albumin OK; cell saver OK
code-status-limits@@DNR or code status limits | suspended for surgery; limited; to discuss
+awareness@@Awareness under anesthesia
+delayed-emergence@@Delayed emergence
+prior-icu-or-intubated@@Prior unplanned ICU or prolonged intubation`);
  const PIV = '20 g; 18 g; 22 g; 16 g; L hand; R hand; L forearm; R forearm; L AC; R AC; ultrasound';
  OPT('v', '1-piv', PIV); OPT('v', '2-piv', '18 g; 20 g; 16 g; ultrasound'); OPT('v', 'large-bore-piv', '16 g; 14 g; 18 g; RIC line'); OPT('v', 'a-line', 'L radial; R radial; brachial; femoral; ultrasound'); OPT('v', 'central-line', 'R IJ; L IJ; subclavian; femoral; triple lumen; introducer (MAC / Cordis); dialysis catheter');
  ADD('v', `+iv-in-place@@IV already in place | working; saline lock; replace if poor flow
+Port accessed
+PICC in place
+PA catheter
+Intraosseous access
+Fluid warmer
+Rapid infuser in room
+blood-tubing@@Blood tubing primed`);
  ADD('p', `+Axillary roll
+Bean bag
+Chest rolls
+Jackson table
+Wilson frame
+Head pins (Mayfield)
+prone-pillow@@Prone pillow with mirror
+Gel headrest or donut
+eyes-taped@@Eyes taped + goggles
+Pressure points padded
+Heels floated, pillow under knees
+Safety strap
+Stirrups | candy cane; yellow fin; boot
+fracture-table@@Fracture / Hana table
+Left uterine displacement
+table-turned@@Table turned | 90°; 180°
+Forced-air warmer | upper body; lower body; underbody
+Clindamycin | 900 mg
+Ceftriaxone | 1 g; 2 g
+Cefoxitin | 2 g
+Ertapenem | 1 g
+ampicillin-sulbactam@@Ampicillin-sulbactam | 3 g
+gentamicin@@Gentamicin | 5 mg/kg
+acetaminophen-preop@@Acetaminophen pre-op | 1 g PO; 1 g IV
+Celecoxib | 200 mg; 400 mg
+Gabapentin | 300 mg
+Famotidine | 20 mg IV
+Metoclopramide | 10 mg IV
+sodium-citrate@@Sodium citrate | 30 mL PO
+glycopyrrolate-premed@@Glycopyrrolate | 0.2 mg
+Dexmedetomidine IN (child)
+Site and side marked, time-out done before block`);
  OPT('m', 'twitch-monitor', 'ulnar nerve; facial nerve; posterior tibial nerve; quantitative'); OPT('m', 'a-line', 'L radial; R radial; femoral'); OPT('m', 'temp-probe', 'esophageal; nasopharyngeal; bladder; axillary; skin'); OPT('m', 'nerve-monitoring', 'EMG; facial nerve; BAER; EEG');
  ADD('m', `+standard-asa@@Standard ASA monitors
+nibp-site@@NIBP | L arm; R arm; leg; forearm; every 3 min; every 1 min for induction
+processed-eeg@@Processed EEG (SedLine)
+TEE
+Precordial Doppler
+Cerebral oximetry (NIRS)
+CVP
+pa-catheter-monitor@@PA catheter + cardiac output
+Pulse pressure variation
+ICP monitor
+Fetal heart monitoring
+ABG | baseline; hourly; after blood loss
+TEG or ROTEM
+ACT
+Hourly urine output
+Capnography on nasal cannula`);
  ADD('i', `+preoxygenate@@Preoxygenate | end-tidal O2 ≥0.9; head up; CPAP
+Modified RSI
+Cricoid pressure
+apneic-oxygenation@@Apneic oxygenation | nasal cannula; high flow
+Combined inhaled + IV induction
+Awake or sedated induction
+Vecuronium # 0.1 mg/kg r1 iw
+Cisatracurium # 0.15,0.2 mg/kg r1 iw
+Methohexital # 0.75,1 mg/kg r5
+Midazolam | 1 mg; 2 mg
+Hydromorphone | 0.2 mg; 0.5 mg; 1 mg
+dexmedetomidine-load@@Dexmedetomidine load | 0.5 mcg/kg over 10 min; 1 mcg/kg over 10 min
+Remifentanil for intubation
+phenylephrine-bolus@@Phenylephrine | 50 mcg; 100 mcg
+ephedrine-bolus@@Ephedrine | 5 mg; 10 mg
+Glycopyrrolate | 0.2 mg`);
  OPT('a', 'lma', '2; 2.5; i-gel; Supreme; ProSeal; flexible; intubating'); OPT('a', 'ett', '8.5; 5.0; 5.5; cuffed; uncuffed'); OPT('a', 'double-lumen-tube', 'left; right; 35 Fr; 37 Fr; 39 Fr; 41 Fr');
  ADD('a', `+Mask only | OPA; NPA; two-hand; head strap
+OPA | 80 mm; 90 mm; 100 mm
+NPA | 28 Fr; 30 Fr; 32 Fr
+blade@@Blade | Mac 3; Mac 4; Miller 2; Miller 3; Miller 1
+vl-device@@Video laryngoscope | GlideScope; McGrath; C-MAC; hyperangulated
+flexible-scope@@Flexible scope intubation | oral; nasal; through LMA; awake; asleep
+Stylet
+Bougie
+reinforced-ett@@Reinforced ETT | 6.5; 7.0; 7.5; 8.0
+laser-ett@@Laser ETT | 5.0; 6.0
+bronchial-blocker@@Bronchial blocker | left; right; through 8.0 ETT
+small-cuffed-ett@@Pediatric cuffed ETT | 3.0; 3.5; 4.0; 4.5; 5.0; 5.5; 6.0
+secure-at@@Secure at lip | 20 cm; 21 cm; 22 cm; 23 cm; 24 cm
+tape-side@@Tape ETT | left; right; midline
+Throat pack
+existing-trach@@Existing tracheostomy | cuffed; uncuffed; change to cuffed
+face-mask-o2@@Face mask oxygen with EtCO2
+High-flow nasal oxygen
+Jet ventilation
+Shared airway with surgeon
+difficult-airway-cart@@Difficult airway cart in room`);
  ADD('m2', `+n2o@@N2O | 50%; 70%
+air-o2@@Air + O2 | FiO2 30%; FiO2 40%; FiO2 50%; FiO2 100%
+mac-goal@@Volatile target | 0.5 MAC; 0.7 MAC; 1.0 MAC
+volume-control@@Volume control | 6–8 mL/kg ideal weight; PEEP 5
+Pressure control
+pc-vg@@Pressure control, volume guaranteed
+Pressure support
+one-lung-ventilation@@One-lung ventilation | 4–6 mL/kg ideal weight; PEEP 5
+Recruitment maneuvers
+map-goal@@MAP goal | ≥65; ≥75; ≥85; within 20% of baseline
+Fentanyl boluses
+morphine-intraop@@Morphine
+hydromorphone-intraop@@Hydromorphone | 0.2–0.5 mg
+sufentanil@@Sufentanil infusion
+ketamine-infusion@@Ketamine infusion | 0.1–0.3 mg/kg/h
+lidocaine-infusion@@Lidocaine infusion | ≤1.5 mg/kg/h, ideal weight
+Magnesium
+phenylephrine-infusion@@Phenylephrine infusion
+norepinephrine-infusion@@Norepinephrine infusion
+Vasopressin
+Epinephrine infusion
+Nicardipine infusion
+Clevidipine infusion
+esmolol-intraop@@Esmolol
+Nitroglycerin infusion
+paralytic-infusion@@Paralytic infusion | rocuronium; cisatracurium
+LR
+Normal saline
+Plasma-Lyte
+albumin@@Albumin 5% | 250 mL; 500 mL
+blood-products@@Blood products | PRBC; FFP; platelets; cryo
+Restrictive fluids
+redose-antibiotic@@Redose antibiotic | cefazolin every 4 h; after 1,500 mL blood loss
+Heparin per surgeon
+Oxytocin per OB
+tourniquet@@Tourniquet time tracked`);
  ADD('e', `+tof-before-extubation@@TOF ratio ≥0.9 before extubation
+Lidocaine IV for cough
+Suction stomach and pharynx
+Cuff leak check
+extubate-to@@Extubate to | face mask; CPAP; high-flow nasal oxygen
+Extubate over exchange catheter
+Transport with O2 and monitor
+metoclopramide-end@@Metoclopramide | 10 mg
+haloperidol@@Haloperidol | 1 mg
+Labetalol or esmolol ready
+Bite block
+NPA for emergence`);
  ADD('post', `+PACU
+step-down@@Step-down
+pca@@PCA | hydromorphone; morphine
+Epidural infusion
+Nerve catheter infusion
+fentanyl-pacu@@Fentanyl in PACU | 25–50 mcg
+hydromorphone-pacu@@Hydromorphone in PACU | 0.2–0.4 mg
+oxycodone@@Oxycodone PO | 5 mg; 10 mg
+meperidine@@Meperidine for shivering | 12.5 mg
+Rescue antiemetic, different class
+CPAP in PACU
+Stay intubated to ICU
+cxr@@Chest X-ray
+Repeat labs | Hgb; ABG; BMP; coags`);
  window.LINKS.push(['prior:emergence-delirium', 'e:dexmedetomidine'], ['consid:smooth-wake-up', 'e:dexmedetomidine e:smooth-awake-extubation'], ['airway:known-difficult-airway', 'a:difficult-airway-cart a:vl-first'], ['prior:declines-blood', 'ask:transfusion-trigger v:cell-saver'], ['cardiac:recent-mi-or-stent', 'm:5-lead m:a-line ask:repeat-ekg-or-labs']);
}
/* Reactions offered for any allergy without its own list */
window.REACT = ['angioedema / anaphylaxis', 'hives', 'rash', 'itching', 'wheeze', 'low BP', 'GI upset', 'reaction unknown'];
/* Chart red flags, asked first. 1 = also printed on a Red flags line */
window.FLAGS = [['airway', 'known-difficult-airway', 1], ['prior', 'malignant-hyperthermia', 1], ['prior', 'pseudocholinesterase-deficiency', 1], ['gi', 'full-stomach', 1], ['gi', 'glp-1'], ['gi', 'gerd'], ['endo', 'anticoagulant', 1], ['endo', 'bleeding-disorder', 1], ['cardiac', 'recent-mi-or-stent', 1], ['cardiac', 'heart-failure'], ['cardiac', 'aortic-stenosis', 1], ['cardiac', 'pulmonary-htn', 1], ['cardiac', 'pacemaker-icd', 1], ['pulm', 'osa'], ['pulm', 'home-o2', 1], ['pulm', 'recent-uri'], ['endo', 'ckd'], ['endo', 'type-1-dm'], ['endo', 'chronic-steroids'], ['endo', 'pregnant', 1], ['neuro', 'neuromuscular-disease', 1], ['neuro', 'seizures'], ['neuro', 'stroke-tia'], ['neuro', 'c-spine-disease'], ['neuro', 'chronic-pain'], ['prior', 'ponv-motion-sickness'], ['prior', 'difficult-iv', 1], ['prior', 'declines-blood', 1], ['prior', 'code-status-limits', 1], ['endo', 'isolation', 1]];
window.POSNS = { 'Supine': 'Supine|Supine, arms out|Supine, arms tucked|Supine, one arm tucked|Supine, left tilt|Supine, head up|Supine, neck extended|Supine, bump under hip|Supine, split leg|Supine, frog leg|Supine, hand table|Supine, fracture / Hana table|Ramped', 'Tilted': 'Trendelenburg|Steep Trendelenburg|Reverse Trendelenburg', 'Lithotomy': 'Lithotomy|Low lithotomy|High lithotomy|Lithotomy, Trendelenburg|Lithotomy, arms tucked', 'Prone': 'Prone|Prone, chest rolls|Prone, Jackson table|Prone, Wilson frame|Prone, head pins|Prone, jackknife|Prone, knee-chest', 'Lateral': 'Lateral|Left lateral|Right lateral|Lateral, flexed table|Lateral, bean bag|Lateral, park bench|Semi-prone (Sims)', 'Sitting': 'Beach chair|Sitting|Sitting, head pins|Semi-Fowler|Dental or procedure chair|Stretcher, head up' };
window.NPOS = ['Since midnight', 'Solids >8 h, clears >2 h', 'Light meal >6 h', 'Solids <8 h', 'Clears within 2 h', 'Not NPO, emergency', 'On tube feeds, held', 'Confirm DOS'];

/* Pre-anesthesia physical exam. The first choice in each list is the reassuring one; the third item is a short name for the sheet */
window.EXAM = [['mp', 'Mallampati', 'Mallampati', ['I', 'II', 'III', 'IV', 'Unable to assess']], ['tmd', 'Thyromental distance', 'TMD', ['≥3 fingerbreadths', '2–3 fingerbreadths', '<2 fingerbreadths']], ['mo', 'Mouth opening', 'Mouth opening', ['≥3 fingerbreadths', '2–3 fingerbreadths', '<2 fingerbreadths']], ['rom', 'Neck range of motion', 'Neck ROM', ['Full', 'Limited extension', 'Limited flexion', 'Limited rotation', 'Limited in all directions', 'In a collar', 'Fused or fixed']], ['ulb', 'Upper lip bite', 'Lip bite class', ['I', 'II', 'III']], ['dent', 'Dentition', 'Dentition', ['Intact', 'Loose teeth', 'Missing teeth', 'Chipped or broken teeth', 'Poor dentition', 'Caps, crowns or veneers', 'Upper dentures', 'Lower dentures', 'Full dentures', 'Edentulous', 'Braces or retainer', 'Protruding incisors']], ['neck', 'Neck size', 'Neck', ['Normal', 'Thick, 16 to 17 in', 'Thick, over 17 in', 'Mass or goiter', 'Prior surgery or radiation']], ['jaw', 'Jaw and face', 'Jaw', ['Normal', 'Small or receding jaw', 'Large tongue', 'Limited jaw protrusion', 'Facial deformity']], ['heart', 'Heart', 'Heart', ['Regular rate and rhythm, no murmur', 'Irregular rhythm', 'Murmur', 'Tachycardic', 'Bradycardic', 'Paced']], ['lung', 'Lungs', 'Lungs', ['Clear bilaterally', 'Wheezes', 'Crackles', 'Rhonchi', 'Diminished', 'On oxygen']]];
window.AWP = { 'Laryngoscopy': ['DL', 'DL, Mac 3', 'DL, Mac 4', 'DL, Miller 2', 'DL + bougie', 'VL', 'VL, Mac blade', 'VL, hyperangulated + stylet', 'VL + bougie'], 'Supraglottic': ['LMA', 'LMA, second generation', 'Intubate through LMA'], 'Awake or flexible': ['Awake flexible scope', 'Awake VL', 'Asleep flexible scope'], 'Other': ['Natural airway, nasal cannula', 'Two-hand mask + OPA', 'Wake the patient', 'Front-of-neck access'], '': ['None'] };
window.EXAMSRC = ['Prior anesthesia record', 'Pre-op clinic visit', 'Day of surgery'];

/* What each feature outside the form does: title, then one text or a list of [button, explanation] */
window.TIPS = {
  wb: ['Which weight to dose by', [['Why it matters', 'Fat gets little of the first dose, so the scale weight overdoses most induction drugs.'], ['Ideal', 'What the height predicts. Rocuronium: similar intubating conditions, shorter block (Meyhoff, 2009).'], ['Adjusted', 'Ideal plus 40% of the extra. Propofol, fentanyl, lidocaine. UK guidance starts propofol lower, by lean weight. Give more to effect.'], ['Actual', 'The scale weight. Succinylcholine (Lemmens, 2006) and sugammadex (FDA label).'], ['Certainty', 'Association of Anaesthetists guideline, 2015, and the small trials named here.']]],
  lib: ['Case library', [['What it is', 'Every case you plan, kept in this browser on this device.'], ['Search', 'Type a procedure, condition, attending, age or weight. Example: hip 76 female 60 kg.'], ['What is kept', 'Procedure, attending, selected options, your notes, and a grouped description: 5-year age band, weight to the nearest 5 kg, sex, ASA and year.']]],
  xfer: ['Move or back up', [['Move to another device', 'Sends a library file to yourself. Open it on the other device to combine the two libraries.'], ['Save backup file', 'Saves the same file here, in case this browser is cleared.'], ['Add a library file', 'Loads a file made by either button. Nothing is replaced unless the file is newer.']]],
  reuse: ['Reuse plan', 'Copies the selected plan into a new case. The patient section starts blank, and doses are recalculated from the new weight.'],
  after: ['After the case', 'Write what worked, what to change and how the patient did. These notes appear the next time you plan a similar case. Leave out names, dates and anything that identifies the patient.'],
  like: ['Cases like this', 'Past cases with the same procedure, or the same service and starting plan. The closest age, weight, ASA and history come first. Open one to see your plan and notes.'],
  tpl: ['Templates', [['What a template is', 'The section names, options, room setup and Quick Reference you see. It holds no patient data.'], ['Customize fields and options', 'Rename, add or remove sections and options.'], ['Edit room setup', 'Change the checklist that prints on the Case Plan.'], ['Edit Quick Reference', 'Change the drug page on the back of your sheets.'], ['Make a copy', 'Start a second version, for example one for pediatrics.'], ['Standard template', 'Always stays here. Your changes go into your own copy.']]],
  pubtpl: ['Publish for everyone', 'Makes this template the one people see when they open this page. People with their own template keep it.'],
  sharetpl: ['Share this template', [['Copy a link', 'Send it to a colleague. Opening it adds your template to their list.'], ['Copy template code', 'The same template as text, for when a link does not work. They paste it under Import a template.'], ['Download offline copy', 'One file that opens without internet and already uses your template.']]],
  importtpl: ['Import a template', [['When to use it', 'A colleague sent you template code.'], ['How', '1. Copy the whole code. 2. Paste it here. 3. Select Add template.'], ['Result', 'It is added to your list and selected. Your own templates are not changed.']]],
  room: ['Room setup', 'One row per item: a short name, then what to check. Use the arrows to change the order.'],
  ref: ['Quick Reference', [['Drug and dose, or note', 'Prints in bold at the left.'], ['Mechanism', 'Optional. Prints at the right.'], ['Onset · duration', 'Optional. Prints beside the mechanism, for example 1 min · 30 min.'], ['Indent', 'Marks a line as a detail of the line above it.'], ['Restore the standard reference', 'Puts back the version supplied with this site.']]],
  more: ['More ways to use the sheets', [['Copy as text', 'Copies the plan as plain text for a message.'], ['Save as images', 'Saves each page as a picture.'], ['Blank sheets', 'Prints an empty template to fill in by hand.'], ['Include or hide empty fields', 'Shows or hides sections you left blank.']]],
  tools: ['Quick tools', [['Home medication guide', 'Paste home medications to see what is usually held or continued, with sources.'], ['Doses for this case', 'Amounts and pump rates worked out from the age and weight you entered.'], ['Quick Reference', 'Standard adult doses and key numbers. Not worked out for the patient.'], ['Calculators', 'Ideal weight, blood loss, fluids, pump rates and risk scores.'], ['Emergency cards', 'Crisis steps with doses for this patient\u2019s weight.']]],
  notefmt: ['Note formats', [['What it does', 'Fills your hospital\u2019s pre-op note from this plan, ready to paste into the chart.'], ['How to add yours', 'Paste a blank copy of your note. Known headings are matched for you.'], ['Curly brackets', 'A word in curly brackets, such as {allergies}, is replaced with the patient\u2019s entry.'], ['Format code', 'Text that carries the format to a colleague. They paste it under Load a code.']]]
};

window.TIPS.learn = ['Learning mode', [['What changes', 'No starting plan, position or suggestion is filled in. You write each section yourself.'], ['What to include', 'Questions to think through in that section. They do not give the answer.'], ['Show options', 'The usual list of choices, if you would rather select than type.'], ['Compare my answer', 'Shows what the tool recognized, what else is often considered and why, and clinical notes.'], ['Your sheets', 'Print the same way, with what you wrote.']]];
/* Learning mode: words that count as naming an option */
window.SAYS = { osa: 'sleep apnea', htn: 'hypertension|high blood pressure', gerd: 'reflux|heartburn', 'type-2-dm': 't2dm|dm2|type 2 diabetes|type 2 diabetic|type ii diabetes', 'type-1-dm': 't1dm|dm1|type 1 diabetes|type i diabetes', cad: 'coronary artery disease', afib: 'atrial fibrillation|a fib|af', 'heart-failure': 'chf|hfref|hfpef', asthma: 'reactive airway', copd: 'emphysema', 'glp-1': 'ozempic|semaglutide|wegovy|mounjaro|tirzepatide|liraglutide', 'ponv-motion-sickness': 'ponv|motion sickness', ett: 'endotracheal tube|oett|intubate', lma: 'laryngeal mask|igel|i gel', rsi: 'rapid sequence', sevo: 'sevoflurane', tiva: 'total iv anesthesia', '1-piv': 'one piv|one iv|1 iv|single iv|piv', '2-piv': 'two pivs|two ivs|2 ivs|2 pivs|second iv', ondansetron: 'zofran', dexamethasone: 'decadron', midazolam: 'versed', rocuronium: 'roc', lidocaine: 'lido', cefazolin: 'ancef', 'sugammadex-by-twitches': 'sugammadex', 'twitch-monitor': 'twitches|tof|train of four', 'awake-head-up': 'awake extubation|extubate awake', acetaminophen: 'tylenol', smoker: 'smokes|tobacco', nkda: 'no known drug allergies|nka' };
/* Learning mode: what to think through in each section. Questions only */
window.COACH = {
  allergy: ['What is the drug or material, and what exactly happened?', 'Is it a true allergy, an intolerance or an expected side effect?', 'Does it change your antibiotic, latex, adhesive or induction choices?'],
  airway: ['Which findings predict difficult mask ventilation? Which predict difficult laryngoscopy?', 'Mallampati, thyromental distance, mouth opening, neck motion, teeth, facial hair and neck size', 'What does the last airway record say: view, blade, number of attempts?', 'If plan A fails, what about this airway changes plan B?'],
  cardiac: ['Which conditions are present, and is each one stable or changing?', 'What can the patient do before stopping, and why do they stop?', 'What do the latest EKG and echo show, and when were they done?', 'Any device, stent or recent event that affects timing or drugs?', 'What blood pressure and heart rate would you accept in this patient?'],
  pulm: ['Any lung disease, and when was the last flare, steroid course or admission?', 'Sleep apnea: known, treated or suspected?', 'Smoking, vaping, home oxygen or a recent respiratory infection?', 'What would you hear on exam today, and what would make you delay?'],
  gi: ['When was the last solid food and the last clear liquid?', 'Is there reflux, and are symptoms active today?', 'Any drug or disease that slows stomach emptying?', 'Taken together, how does aspiration risk change your airway plan?'],
  endo: ['Kidney function and potassium: do they change any drug you plan to use?', 'Diabetes: type, control, treatment and glucose today', 'Thyroid disease or long-term steroids?', 'Any bleeding history, anemia or blood thinner, and when was the last dose?'],
  neuro: ['Any stroke, seizure or neuromuscular disease?', 'What weakness or numbness is there at baseline, and is it documented?', 'Can the neck move safely for laryngoscopy and positioning?', 'Chronic pain or long-term opioids: how will that change your pain plan?'],
  meds: ['List each drug and why the patient takes it', 'Which should be taken on the day of surgery, and which held?', 'For anything held or affecting bleeding, when was the last dose?', 'Do any of them interact with your anesthetic?'],
  prior: ['What anesthetics has the patient had, and how did they go?', 'Any difficult airway, nausea, slow wake-up or unplanned admission?', 'Any family history of malignant hyperthermia or prolonged paralysis?', 'Can you find the old record?'],
  labs: ['Which results would change what you do today?', 'How old are they, and has anything changed since?', 'Is anything missing that you need before starting?'],
  v: ['How much blood loss and fluid shift do you expect?', 'How many IVs, what size, and which side is free?', 'Will you be able to reach the IV after positioning and draping?', 'Do you need an arterial line, central access or blood available?'],
  p: ['What needs to be finished before you leave the holding area?', 'Is an anxiolytic helpful or risky for this patient?', 'Which antibiotic, what dose, and when?', 'What position will the surgeon need, and what could be injured by it?', 'Is a regional block planned, and before or after induction?'],
  m: ['What are the ASA standard monitors: oxygenation, ventilation, circulation and temperature?', 'What does this patient or operation need beyond them?', 'Do you need to see blood pressure beat to beat?', 'Will position or the surgical field block any monitor?'],
  i: ['Routine or rapid sequence, and why?', 'Which drugs, in what order, and what does each one do?', 'What dose per kilogram, using which weight?', 'What will the blood pressure do, and what will you have ready?'],
  a: ['What device and what size, and why not something simpler?', 'Direct or video laryngoscopy first?', 'What are plan B and plan C, and are they in the room?', 'How will you confirm placement and secure it for this position?'],
  m2: ['Volatile agent or TIVA, and why?', 'Does the surgeon need paralysis, or does monitoring forbid it?', 'How will you treat pain during the case?', 'What blood pressure, temperature and fluid targets will you use?'],
  e: ['How many risk factors for nausea are there, and what will you give and when?', 'How will you prove that paralysis is reversed?', 'Awake or deep extubation, and what makes that safe here?', 'What must be true before you remove the airway?'],
  post: ['How painful is this operation, and for how long?', 'Which non-opioid drugs are safe for this patient?', 'Where does the patient go, and what monitoring is needed there?', 'What would you tell the PACU nurse to call you for?'],
  ifthen: ['What are the two problems most likely in this case?', 'How would you recognize each one first?', 'What is your first move, and whom do you call?'],
  consid: ['What are the steps of the operation, and which one is most stressful for the patient?', 'What does the position or equipment do to breathing and blood pressure?', 'Is there a complication specific to this operation?'],
  recheck: ['What could have changed since the chart was written?', 'Which finding, if different today, would change your plan?', 'What do you need to see or hear for yourself?'],
  ask: ['Which decision are you least sure about?', 'What do you need the surgeon to confirm before induction?', 'What is your own answer before you ask?'],
  why: ['What was the main decision in this plan?', 'What was the alternative, and why not that one?', 'Which patient factor weighed most?'],
  goals: ['What one skill do you want to practice?', 'What one topic will you be able to explain afterward?', 'Who will you ask for feedback?']
};

/* Blank sheets: the few things in each section that must not be missed. Printed small and gray */
window.VPN = { v: 'access', p: 'premed', m: 'monitors', i: 'induction', a: 'airway', m2: 'maintenance', e: 'emergence' };
window.MUST = {
  allergy: 'drug and what happened, latex',
  airway: 'past difficult airway · mouth, neck, teeth · beard',
  cardiac: 'recent MI or stent · failure · bad valve · device · METs',
  pulm: 'sleep apnea, CPAP · wheeze · home O2 · recent cold',
  gi: 'full stomach · reflux today · GLP-1 last dose',
  endo: 'dialysis, K · glucose · steroids · blood thinner',
  neuro: 'stroke · seizure · unstable neck · weakness',
  meds: 'taken or held today · last blood thinner',
  prior: 'MH, self or family · difficult airway · PONV',
  labs: 'K, Cr · Hgb, plt · glucose · pregnancy · EKG, echo',
  v: 'number, size, side · A-line · blood ready',
  p: 'anxiolytic · antibiotic · block · position',
  m: 'beyond ASA standard: twitch, A-line, BIS, temp',
  i: 'RSI or routine · drugs, doses · pressor ready',
  a: 'device, size · plan A, B, C',
  m2: 'gas or TIVA · pain · paralysis · BP goal',
  e: 'reversal · nausea · awake or deep',
  post: 'pain plan · PACU, floor or ICU · what to watch',
  ifthen: 'most likely problem, and your first move',
  recheck: 'what may have changed since the chart',
  ask: 'surgeon, anesthesia team, team brief'
};

/* Options shown first in each section. The rest sit under More options, and still appear as suggestions when the case calls for them */
window.CORE = {
  allergy: 'nkda penicillin sulfa codeine-or-other-opioid nsaid-or-aspirin latex adhesive-tegaderm other-allergy',
  airway: 'easy-mask difficult-mask grade-1 grade-2a grade-2b grade-3 limited-neck-rom loose-teeth known-difficult-airway',
  cardiac: 'htn hld cad heart-failure afib aortic-stenosis pacemaker-icd recent-mi-or-stent ekg echo',
  endo: 'type-2-dm hypothyroid ckd obesity anticoagulant antiplatelet anemia chronic-steroids pregnant',
  neuro: 'stroke-tia seizures c-spine-disease low-back-pain baseline-weakness-or-numbness chronic-pain neuromuscular-disease anxiety depression',
  labs: 'cbc-normal bmp-normal hgb plt cr k glucose a1c inr none-in-chart',
  p: 'midazolam antibiotic-per-surgery cefazolin scheduled-block aprepitant scopolamine-patch',
  m: 'twitch-monitor 5-lead a-line bis foley',
  i: 'rsi ramp-head-up fentanyl lidocaine propofol etomidate ketamine rocuronium succinylcholine',
  a: 'lma ett dl-first-vl-backup vl-first opa-bougie-lma-in-reach nasal-cannula-co2-lma-ready',
  m2: 'sevo desflurane tiva remifentanil propofol-sedation dexmedetomidine low-opioid spontaneous-ventilation full-paralysis phenylephrine-for-low-bp',
  e: 'ondansetron dexamethasone sugammadex-by-twitches neostigmine-glycopyrrolate awake-head-up smooth-awake-extubation deep-extubation lma-out-awake stay-intubated',
  post: 'acetaminophen ketorolac-per-surgeon home-meds-for-pain home floor icu',
  ifthen: 'laryngospasm wheeze-bronchospasm low-bp desats-on-induction hr-drops-with-stimulation ebl-gt-1-500-ml',
  consid: 'smooth-wake-up gas-insufflation trendelenburg lithotomy beach-chair scope-is-short-but-very-stimulating',
  recheck: 'recent-uri reflux-nausea-or-early-fullness-today ponv-with-past-procedures baseline-numbness-or-weakness neck-rom-mouth-opening height-weight-dos last-anticoagulant-dose',
  ask: 'rsi-or-standard-induction lma-vs-ett antibiotic-choice a-line paralysis-ok-with-the-surgeon expected-blood-loss-t-s home-vs-floor'
};
window.CORE.flags = 'known-difficult-airway malignant-hyperthermia pseudocholinesterase-deficiency full-stomach glp-1 anticoagulant recent-mi-or-stent heart-failure osa pregnant difficult-iv';
window.TIPS.sect = ['Working through the sections', [['Nothing is required', 'Blank sections are skipped on the Day Sheet.'], ['\u2212 and +', 'Leave a section off your sheets, or bring it back.'], ['More options', 'Less common choices. They are also suggested when the case calls for them.'], ['A selected option', 'Tap its line to add a dose, detail or date.'], ['\u00b1', 'You are considering it and want to clarify.'], ['/', 'On two or more, prints them as either, decided on the day.']]];

/* An i is only for what the label cannot say: a scale people look up, a privacy reason, or something the tool does on its own */
{ const k = {"cf:wtn": "Pick the month it was charted. The sheet shows how old it is, such as 2 months ago, because exact chart dates can identify a patient.", "exam": "Use a past anesthesia record or your own exam. FB means fingerbreadths.", "flags": "These change the plan most, so they come first. Anything you tap is also added under Assessment.", "labw": "One date for every result here. To date one result differently, use its own line. Prints as time passed, such as 2 weeks ago, because exact dates can identify a patient.", "cern": "Plain text in your hospital’s format, ready to paste. Blanks are marked so you can jump to them. Your format is remembered on this device.", "cf:risk": "Choose this only after the conversation. It prints in the note word for word.", "rb": "Undecided? Choose Discuss. It goes on the Discuss before the case list, not in the plan.", "pv": "Full version adds the Quick Reference and your learning goals. Plan only is the copy to share."}; for (const x of Object.keys(window.HELP)) if (x in k) window.HELP[x] = k[x]; else if (!/^(chip:|asa$|mets$)/.test(x)) delete window.HELP[x]; for (const x of ['after', 'like', 'room', 'notefmt']) delete window.TIPS[x]; }

/* ---------- Dose sources: what each dose was checked against, and when. L on the label, D differs from it, O not on it, P no matched source yet ---------- */
window.DOSED = 'December 30, 2026';
window.DOSRC = [["Induction",[["Propofol","1.5–2.5 mg/kg; elderly or frail 1–1.5","D","FDA label: healthy adults 2–2.5; elderly, debilitated or ASA III–IV 1–1.5. The low end here reflects usual practice with opioid.","FDA label, rev. Sep 2026"],
["Etomidate","0.2–0.3 mg/kg","L","FDA label: 0.2–0.6, usual 0.3.","FDA label, rev. Dec 2026"],
["Ketamine","1–2 mg/kg","L","FDA label: 1–4.5.","FDA label, rev. Dec 2026"],
["Fentanyl","1–3 mcg/kg","L","FDA label: adults start at 50–100 mcg total; 2 mcg/kg is the low dose, 2–20 moderate.","FDA label, rev. Oct 2026"],
["Lidocaine IV","1–1.5 mg/kg","O","Used to blunt injection pain, cough and laryngoscopy.","Morgan & Mikhail, 7th ed.; BJA meta-analysis, 2020"],
["Midazolam premedication","1–2 mg","L","FDA label: as little as 1 mg, no more than 2.5 mg over at least 2 min, then reassess.","FDA label, rev. Aug 2026"]]],
["Neuromuscular block and reversal",[["Succinylcholine IV","1–1.5 mg/kg","D","FDA label: 0.3–1.1 for adults.","FDA label, rev. Dec 2025"],
["Succinylcholine IM","3–4 mg/kg, max 150 mg","L","","FDA label, rev. Dec 2025"],
["Succinylcholine for laryngospasm","0.1–0.5 mg/kg IV","P","Not on the FDA label.",""],
["Rocuronium","0.6 mg/kg; RSI 1–1.2","L","FDA label: 0.6; RSI 0.6–1.2 in adults.","FDA label, rev. Sep 2026"],
["Rocuronium redose","0.1–0.2 mg/kg","L","FDA label: median 12 to 24 min, with a wide range. Give after recovery begins.","FDA label, rev. Sep 2026"],["Rocuronium infusion","10–12 mcg/kg/min, range 4–16","L","","FDA label, rev. Sep 2026"],
["Vecuronium","0.1 mg/kg","L","FDA label: 0.08–0.1.","FDA label, rev. Aug 2026"],
["Cisatracurium","0.15–0.2 mg/kg; infusion 1–2 mcg/kg/min","L","","FDA label, rev. Jun 2026"],
["Sugammadex","2, 4 and 16 mg/kg, actual weight","L","16 mg/kg is for rocuronium only and has not been studied in children.","FDA label, rev. Aug 2026"],
["Neostigmine","0.03–0.07 mg/kg, max 5 mg","L","","FDA label, rev. Jul 2025; ASA guideline, 2023"],
["Glycopyrrolate with neostigmine","0.2 mg per 1 mg","L","","FDA label, rev. Oct 2026"],
["Naloxone","40–100 mcg every 2–3 min","D","FDA label: 100–200 mcg every 2–3 min. Morgan & Mikhail, 7th ed.: 40–80.","FDA label, rev. Jan 2026; Morgan & Mikhail, 7th ed."]]],
["Local anesthetic maximums",[["Lidocaine","4.5 mg/kg, max 300 mg; with epinephrine 7, max 500 mg","L","","FDA label, rev. Sep 2026"],
["Bupivacaine, plain","2 mg/kg, max 175 mg","O","The FDA label gives total doses (up to 175 mg plain), not a mg/kg limit. 2 mg/kg is the limit published most often.","FDA label (bupivacaine); Local Reg Anesth review, 2018; Anaesthesia, 2014"],
["Ropivacaine","3 mg/kg, max 200 mg for infiltration","O","The FDA label gives total doses, not a mg/kg limit.","FDA label, rev. Apr 2026; University of Iowa protocol; An Bras Dermatol review, 2020"]]],
["Anesthetic infusions",[["Propofol","TIVA 100–200; sedation 25–75 mcg/kg/min","L","","FDA label, rev. Sep 2026"],
["Remifentanil","0.05–0.2 mcg/kg/min; sedation 0.025–0.1","L","FDA label range under general anesthesia: 0.05–2.","FDA label, rev. Dec 2025"],
["Dexmedetomidine","0.5–1 mcg/kg over 10 min, then 0.2–0.7 mcg/kg/h","O","FDA label doses are for sedation, not general anesthesia.","FDA label, rev. Oct 2026"],
["Ketamine","0.1–0.3 mg/kg/h, max 1","O","","ASRA, AAPM and ASA consensus, 2018"],
["Lidocaine","up to 1.5 mg/kg over 10 min, then up to 1.5 mg/kg/h","O","","International consensus, Anaesthesia, 2021"],
["Fentanyl","0.5–2 mcg/kg/h","P","",""]]],
["Nausea and vomiting",[["Ondansetron","4 mg","L","","FDA label, rev. Nov 2026"],
["Dexamethasone","4–8 mg; 10 mg is an option","O","Fifth Consensus: 4–8 mg for nausea, with 8 mg favored for nausea and pain together. Can J Anesth, 2016 (69 patients): 10 mg did not outlast 4 mg for an interscalene block.","Fifth Consensus, 2025; De Oliveira et al., Anesth Analg, 2013; Can J Anesth, 2016"],
["Droperidol","0.625 mg","D","FDA label: up to 2.5 mg to start. QT boxed warning.","FDA label, rev. Mar 2023; Fifth Consensus, 2025"],
["Scopolamine patch","1 patch, 72 h","L","","FDA label, rev. Dec 2026"],
["Aprepitant","40 mg by mouth","L","","FDA label, rev. Dec 2026"]]],
["Blood pressure and heart rate",[["Phenylephrine push","40–100 mcg every 1–2 min","L","","FDA label, rev. Apr 2026"],
["Phenylephrine infusion","10–100 mcg/min","L","FDA label: start 10–35, max 200.","FDA label, rev. Apr 2026"],
["Ephedrine","5–10 mg, max 50 mg","L","","FDA label, rev. Feb 2026"],
["Norepinephrine","2–20 mcg/min","D","FDA label: start 8–12, usual maintenance 2–4.","FDA label, rev. Aug 2026"],
["Epinephrine infusion","1–10 mcg/min (0.01–0.1 mcg/kg/min)","D","FDA label for septic shock: 0.05–2 mcg/kg/min.","FDA label, rev. Jan 2026"],
["Epinephrine push","10–20 mcg","O","ANZCA anaphylaxis dose.","ANZCA, 2022"],
["Vasopressin infusion","0.01–0.04 units/min","L","FDA label: septic shock 0.01–0.07.","FDA label, rev. Dec 2025"],
["Vasopressin push","0.5–1 unit","P","Not on the FDA label.",""],
["Glycopyrrolate for bradycardia","0.2 mg","D","FDA label: 0.1 mg, repeated every 2–3 min.","FDA label, rev. Oct 2026"],
["Atropine","1 mg, repeat to 3 mg","O","Bradycardia algorithm dose.","AHA advanced life support, 2025"],
["Nicardipine","5 mg/h, up by 2.5, max 15","L","","FDA label, rev. Nov 2026"],
["Clevidipine","1–2 mg/h, double every 90 s, usual max 16","L","","FDA label, rev. Nov 2022"],
["Esmolol","500 mcg/kg, then 50–300 mcg/kg/min","L","FDA label: up to 200 for tachycardia, 250–300 for hypertension.","FDA label, rev. Jun 2023"],
["Labetalol","5–20 mg","D","FDA label: 20 mg to start. The 2025 AHA/ACC guideline lists 10–20 mg in pregnancy. The 5 mg step is common under anesthesia; no guideline source found.","FDA label, rev. Jul 2026; AHA/ACC hypertension guideline, 2025"],
["Metoprolol","1–5 mg","L","FDA label (heart attack): 5 mg, up to 3 doses. Smaller steps here.","FDA label, rev. May 2026"],
["Hydralazine","5–10 mg","D","FDA label: 20–40 mg. The 2025 AHA/ACC guideline lists 5 mg, then 5–10 mg, in pregnancy.","FDA label, rev. Sep 2025; AHA/ACC hypertension guideline, 2025"],
["Dobutamine","2–20 mcg/kg/min","L","","FDA label, rev. Sep 2023"],
["Milrinone","0.375–0.75 mcg/kg/min","L","","FDA label, rev. Nov 2026"],
["Nitroglycerin","5–200 mcg/min","P","The FDA label supports starting at 5. The upper end has no matched source yet.","FDA label, rev. Dec 2026"]]],
["Pain, shivering and wake-up",[["Fentanyl during the case","25–50 mcg","L","FDA label: 25–100 mcg as needed.","FDA label, rev. Oct 2026"],["Hydromorphone","0.2–0.4 mg","L","FDA label: 0.2–1 mg to start.","FDA label, rev. Jul 2026"],
["Acetaminophen IV","1,000 mg every 6 h; under 50 kg 15 mg/kg, max 750 mg","L","Max 4 g a day; under 50 kg 75 mg/kg a day.","FDA label, read Jan 2027"],["Ketorolac","30 mg; 15 mg if 65 or older, kidney disease or under 50 kg","L","FDA label: age 17 and up.","FDA label, rev. Nov 2026"],
["Ketamine","0.1–0.3 mg/kg","O","","ASRA, AAPM and ASA consensus, 2018"],
["Meperidine for shivering","12.5–25 mg","P","Not on the FDA label.",""],
["Dexmedetomidine for wake-up","0.25–1 mcg/kg over 10 min","O","The FDA label covers sedation, not wake-up.","Front Pharmacol, 2019 (children); Anesth Analg, 2019 (216 adults)"]]],
["Emergencies",[["Dantrolene","2.5 mg/kg, repeat to response","D","FDA label: at least 1 mg/kg, repeat to a total of 10.","FDA label, rev. Dec 2026; MHAUS"],
["Anaphylaxis: epinephrine IV","10–20 or 50–100 mcg","O","","ANZCA, 2022; Resuscitation Council UK"],
["Anaphylaxis: epinephrine IM","0.5 mg","L","FDA label: 0.3–0.5 mg.","FDA label, rev. Jan 2026"],
["Local anesthetic toxicity: lipid 20%","100 mL over 70 kg; 1.5 mL/kg under 70 kg","O","","ASRA, 2020 (read through secondary copies)"],
["Cardiac arrest: epinephrine, amiodarone","1 mg; 300 mg, then 150 mg","O","","AHA advanced life support, 2025"],
["Calcium chloride","0.5–1 g, up to 100 mg/min","L","FDA label: 200–1,000 mg.","FDA label, rev. Dec 2026"],
["Flumazenil","0.2 mg steps, max 1 mg","L","","FDA label, rev. Oct 2026"],
["Diphenhydramine","25–50 mg","L","FDA label: 10–50 mg.","FDA label, rev. May 2026"],
["Dextrose 50%","25 mL for glucose under 70","P","",""]]],
["Antibiotics",[["Cefazolin","2 g; 3 g at 120 kg or more","L","","FDA label, rev. Jul 2025; ASHP/IDSA, 2013"],
["Cefoxitin, clindamycin, vancomycin","2 g; 900 mg; 15 mg/kg over at least 60 min","O","ASHP/IDSA surgical prevention doses.","ASHP/IDSA, 2013"]]],
["Weight-based emergency box, under 18",[["Resuscitation doses and shocks","epinephrine 0.01 mg/kg; atropine 0.02 mg/kg, 0.1–0.5 mg; 2, then 4 J/kg","O","","AHA pediatric advanced life support, 2025"],
["Succinylcholine IM","4 mg/kg, max 150 mg","L","","FDA label, rev. Dec 2025"],
["Local anesthetic, dantrolene and lipid","same limits as above","O","","See the adult rows"]]]];
/* Fingerprints of earlier standard references, so a saved template with an old untouched copy gets the current doses */
window.OLDREF = [678465183, 673165072, 3966794629, 1330270664, 2924970513, 1381208893, 3616700183, 715008589];

/* Doses for the open case. Adult ranges are the ones on the Quick Reference and in DOSRC; change them together.
   [drug, low, high, unit, round to, flags, note]. Flags: iw ideal weight from BMI 35, ib ideal weight when obese, aw actual weight, cap N, h hourly rate unit */
window.CASED = [
  ['Induction', [
    ['Propofol', 1.5, 2.5, 'mg/kg', 10, { old: [1, 1.5] }, ''], ['Etomidate', .2, .3, 'mg/kg', 2, {}, ''], ['Ketamine', 1, 2, 'mg/kg', 10, {}, ''], ['Fentanyl', 1, 3, 'mcg/kg', 10, {}, ''], ['Lidocaine', 1, 1.5, 'mg/kg', 10, {}, '']]],
  ['Paralysis', [
    ['Rocuronium', .6, .6, 'mg/kg', 5, { iw: 1 }, ''], ['Rocuronium, RSI', 1, 1.2, 'mg/kg', 5, { iw: 1 }, ''], ['Rocuronium, redose', .1, .2, 'mg/kg', 5, { iw: 1 }, 'Guide by twitches'], ['Succinylcholine', 1, 1.5, 'mg/kg', 10, { aw: 1 }, ''], ['Vecuronium', .1, .1, 'mg/kg', 1, { iw: 1 }, ''], ['Cisatracurium', .15, .2, 'mg/kg', 1, { iw: 1 }, '']]],
  ['Analgesia', [
    ['Fentanyl, during the case', 25, 50, 'mcg', 0, {}, ''], ['Hydromorphone', .2, .4, 'mg', 0, {}, ''], ['Ketamine, analgesic', .1, .3, 'mg/kg', 5, {}, ''], ['Ketorolac', 0, 0, 'ket', 0, {}, 'Only if the surgeon agrees'], ['Acetaminophen IV', 15, 15, 'mg/kg', 10, { aw: 1, cap: 750, fx: [50, 1000] }, 'Every 6 h. Max 4 g a day, or 75 mg/kg a day under 50 kg']]],
  ['Maintenance infusions', [
    ['Propofol, TIVA', 100, 200, 'mcg/kg/min', 1, { c: 10 }, ''], ['Propofol, sedation', 25, 75, 'mcg/kg/min', 1, { c: 10 }, ''], ['Remifentanil, general anesthesia', .05, .2, 'mcg/kg/min', 1, { ib: 1, mcg: 1 }, ''], ['Dexmedetomidine', .2, .7, 'mcg/kg/h', 1, { c: 4, mcg: 1 }, 'After 0.5–1 mcg/kg over 10 min'], ['Ketamine infusion', .1, .3, 'mg/kg/h', 1, {}, ''], ['Lidocaine infusion', 0, 1.5, 'mg/kg/h', 1, { ib: 1 }, 'After up to 1.5 mg/kg over 10 min. Max 24 h; not within 4 h of a block'], ['Rocuronium infusion', 10, 12, 'mcg/kg/min', 1, { iw: 1 }, 'Guide by twitches']]],
  ['Reversal', [
    ['Sugammadex, 2 or more twitches', 2, 2, 'mg/kg', 10, { aw: 1 }, ''], ['Sugammadex, deep block', 4, 4, 'mg/kg', 10, { aw: 1 }, 'Post-tetanic count 1–2'], ['Sugammadex, immediate', 16, 16, 'mg/kg', 10, { aw: 1 }, 'After an RSI dose of rocuronium'], ['Neostigmine', .03, .07, 'mg/kg', .5, { aw: 1, cap: 5 }, 'Shallow block only'], ['Glycopyrrolate, with neostigmine', .006, .014, 'mg/kg', .1, { aw: 1, cap: 1 }, '0.2 mg for each 1 mg of neostigmine']]]
];

/* Ages 1 to 17, actual weight. Evidence and disagreements: claude/Pediatric dose review in the project. Not reviewed by an attending yet.
   [drug, from age, to age (not included), low, high, unit, cap per dose, flags, note, sources]
   Flags: s L label / D differs from label / O not on the label; c concentration; mcg amounts in mcg; k50 cap under 50 kg; fx [kg, fixed mg from that weight]; op opioid */
window.PEDV = 'January 1, 2027';
window.PEDD = [
  ['Premedication', [
    ['Midazolam by mouth', 1, 16, .25, .5, 'mg/kg', 20, { s: 'L' }, 'FDA label: usual dose 0.5 mg/kg. Perth Children\'s Hospital: 20 to 30 min before', 'FDA label (midazolam syrup); Morgan & Mikhail, 7th ed., ch. 42; Perth Children\'s Hospital']]],
  ['Induction', [
    ['Propofol', 1, 17, 2.5, 3, 'mg/kg', 0, { s: 'L' }, 'FDA label: 2.5 to 3.5 for ASA I or II, less for ASA III or IV, not recommended for induction under 3 years. Use less with premedication or an opioid', 'FDA label (Pfizer, Sep 2026); Br J Anaesth, 1992; Anesthesiology, 1991; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Propofol', 17, 18, 2, 2.5, 'mg/kg', 0, { s: 'L' }, 'Adult range on the FDA label', 'FDA label (Pfizer, Sep 2026)'],
    ['Etomidate', 11, 18, .2, .3, 'mg/kg', 0, { s: 'L' }, 'Not well studied at 10 or under (Morgan & Mikhail, 7th ed., ch. 42)', 'FDA label (Dec 2026); Anesth Analg, 2005; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Ketamine', 1, 18, 1, 2, 'mg/kg', 0, { s: 'O' }, 'The FDA label does not establish use under 16', 'Morgan & Mikhail, 7th ed., ch. 42; FDA label (Dec 2026)'],
    ['Fentanyl', 1, 18, 1, 3, 'mcg/kg', 100, { op: 1, s: 'L' }, 'FDA label, ages 2 to 12: as low as 2 to 3 mcg/kg. FDA propofol label: serious bradycardia when given together', 'FDA label (Dec 2023); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Lidocaine', 1, 18, 1, 1.5, 'mg/kg', 0, { s: 'O' }, '', 'Anesth Analg meta-analysis, 2019; Morgan & Mikhail, 7th ed., ch. 42']]],
  ['Paralysis', [
    ['Rocuronium', 1, 18, .6, .6, 'mg/kg', 0, { s: 'L' }, 'FDA label: 0.45 may be used, depending on technique and age', 'FDA label (Oct 2026); Anaesthesia, 1997; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Rocuronium, RSI', 1, 18, .9, 1.2, 'mg/kg', 0, { s: 'D' }, 'The FDA label does not recommend RSI use under 18. Paediatr Anaesth, 2002 (120 children): 0.9 matched succinylcholine, 0.6 did not. Br J Anaesth, 1996 (100 children): both were acceptable', 'Paediatr Anaesth, 2002; Br J Anaesth, 1996; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Rocuronium, redose', 1, 18, .1, .15, 'mg/kg', 0, { s: 'L' }, 'FDA label: at the third twitch', 'FDA label (Oct 2026)'],
    ['Succinylcholine IV', 1, 18, 1, 2, 'mg/kg', 0, { s: 'L' }, 'FDA label: emergency airway only, 2 mg/kg in small children, 1 mg/kg in older children and adolescents. Boxed warning: hyperkalemic cardiac arrest. Have atropine ready', 'FDA label (Piramal, Oct 2025); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Succinylcholine IM', 1, 18, 3, 4, 'mg/kg', 150, { s: 'L' }, 'Only with no IV access', 'FDA label (Piramal, Oct 2025); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Vecuronium', 1, 18, .1, .1, 'mg/kg', 0, { s: 'L' }, '', 'FDA label (Aug 2026, ages 10 to 16); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Cisatracurium', 2, 13, .1, .15, 'mg/kg', 0, { s: 'L' }, 'FDA label: not for RSI', 'FDA label (read through Drugs.com); Morgan & Mikhail, 7th ed., ch. 42; J Clin Anesth, 2000']]],
  ['Analgesia', [
    ['Acetaminophen IV', 2, 13, 15, 15, 'mg/kg', 750, { s: 'L' }, 'FDA label: over 15 min, every 6 h, max 75 mg/kg a day from all routes. Morgan & Mikhail, 7th ed., ch. 42: max 60 mg/kg a day', 'FDA label (Feb 2022); Morgan & Mikhail, 7th ed., ch. 42; Children\'s Minnesota, 2025; Children\'s Hospital of Orange County, 2024'],
    ['Acetaminophen IV', 13, 18, 15, 15, 'mg/kg', 750, { fx: [50, 1000], s: 'L' }, 'FDA label: over 15 min, every 6 h, max 75 mg/kg a day under 50 kg, 4 g from 50 kg', 'FDA label (Feb 2022); Children\'s Minnesota, 2025; Children\'s Hospital of Orange County, 2024'],
    ['Ketorolac', 2, 17, .5, .5, 'mg/kg', 15, { s: 'O' }, 'Only if the surgeon agrees. Evidence in children is very low quality (Cochrane, 2018)', 'Children\'s Minnesota, 2025; Children\'s Hospital of Eastern Ontario; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Ketorolac', 17, 18, .5, .5, 'mg/kg', 15, { fx: [50, 30], s: 'L' }, 'Only if the surgeon agrees', 'FDA label (Nov 2026, age 17 and up)'],
    ['Fentanyl, during the case', 1, 18, .5, 1, 'mcg/kg', 50, { op: 1, s: 'O' }, 'Titrate', 'Children\'s Minnesota, 2025; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Morphine', 1, 18, .05, .1, 'mg/kg', 4, { op: 1, s: 'O' }, 'Anaesth Intensive Care, 2000: above 0.1 mg/kg, over half vomited after tonsillectomy', 'Children\'s Minnesota, 2025; Children\'s Hospital of Orange County, 2024; Morgan & Mikhail, 7th ed., ch. 42; Anaesth Intensive Care, 2000'],
    ['Hydromorphone', 1, 18, .01, .015, 'mg/kg', .5, { op: 1, s: 'O' }, 'Front Pediatr, 2022: 5 to 7 times as potent as morphine', 'Children\'s Minnesota, 2025; Children\'s Hospital of Orange County, 2024; Paediatr Anaesth, 2020']]],
  ['Maintenance infusions', [
    ['Propofol, first 30 min', 1, 17, 200, 300, 'mcg/kg/min', 0, { c: 10, s: 'L' }, 'Morgan & Mikhail, 7th ed., ch. 42: 60 to 250', 'FDA label (Pfizer, Sep 2026); Paediatr Anaesth, 1999; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Propofol, after 30 min', 1, 17, 125, 180, 'mcg/kg/min', 0, { c: 10, s: 'D' }, 'FDA label: 125 to 150, more in younger children. Paediatr Anaesth, 1999 (dosing model, ages 3 to 11): 183, then 167 after 1 h, then 150 after 2 h', 'FDA label (Pfizer, Sep 2026); Paediatr Anaesth, 1999'],
    ['Propofol, TIVA', 17, 18, 100, 200, 'mcg/kg/min', 0, { c: 10, s: 'L' }, 'Adult range on the FDA label', 'FDA label (Pfizer, Sep 2026)'],
    ['Remifentanil', 1, 18, .05, .25, 'mcg/kg/min', 0, { mcg: 1, op: 1, s: 'L' }, 'FDA label, ages 1 to 12: start 0.25, range 0.05 to 1.3, mixed to 20 or 25 mcg/mL. It gives no dose for 13 to 17', 'FDA label (remifentanil, read Jan 2027); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Dexmedetomidine, sedation', 2, 18, .5, 1.5, 'mcg/kg/h', 0, { mcg: 1, c: 4, s: 'L' }, 'The FDA label dose is for sedation, not general anesthesia', 'FDA label (Precedex, 2026)'],
    ['Rocuronium infusion', 1, 18, 7, 10, 'mcg/kg/min', 0, { s: 'L' }, 'FDA label: with sevoflurane or isoflurane, started at the second twitch', 'FDA label (Oct 2026)']]],
  ['Emergence and reversal', [
    ['Dexmedetomidine, emergence agitation', 1, 18, .25, .5, 'mcg/kg', 0, { s: 'O' }, 'Over 10 min. Asian J Anesthesiol, 2021 (4 trials): above 0.5, slower heart rate and recovery', 'Asian J Anesthesiol meta-analysis, 2021; PLoS One meta-analysis, 2015'],
    ['Sugammadex, 2 or more twitches', 1, 18, 2, 2, 'mg/kg', 0, { s: 'L' }, '', 'FDA review (Dec 2024); Anesth Pain Med meta-analysis, 2026; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Sugammadex, deep block', 1, 18, 4, 4, 'mg/kg', 0, { s: 'L' }, 'Post-tetanic count 1 to 2. 16 mg/kg has not been studied in children (FDA)', 'FDA review (Dec 2024); Anesth Pain Med meta-analysis, 2026; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Neostigmine', 1, 18, .03, .07, 'mg/kg', 5, { s: 'L' }, 'Shallow block only (ASA guideline, 2023)', 'FDA label (Bloxiverz); Morgan & Mikhail, 7th ed., ch. 42'],
    ['Glycopyrrolate, with neostigmine', 1, 18, .01, .01, 'mg/kg', 1, { s: 'O' }, '', 'Morgan & Mikhail, 7th ed., ch. 42']]],
  ['Nausea', [
    ['Ondansetron', 1, 18, .1, .1, 'mg/kg', 4, { s: 'L' }, 'FDA label: 4 mg fixed above 40 kg, or over age 12', 'FDA label (Pfizer, Dec 2025); Fifth Consensus, 2025; Morgan & Mikhail, 7th ed., ch. 42'],
    ['Dexamethasone', 1, 18, .15, .15, 'mg/kg', 4, { s: 'O' }, 'Nausea dose. JAMA, 2012 (tonsillectomy trial) used 0.5 mg/kg', 'Fifth Consensus, 2025; Morgan & Mikhail, 7th ed., ch. 42']]],
  ['Antibiotic', [
    ['Cefazolin', 1, 18, 30, 30, 'mg/kg', 2000, { s: 'D' }, 'Stanford Children\'s: max 3 g from 120 kg. FDA label, ages 10 to 17: 1 g under 50 kg, 2 g from 50 kg. Morgan & Mikhail, 7th ed., ch. 42: 25 mg/kg', 'Stanford Children\'s, 2026; Br J Anaesth, 2016; Anesth Analg, 2019']]]
];
/* Which dose rows a plan option offers: [adult rows, pediatric rows] */
window.CDUSE = {
  'p:midazolam-po-child': ['', 'Midazolam by mouth'], 'p:cefazolin': ['', 'Cefazolin'], 'p:acetaminophen-preop': ['Acetaminophen IV', 'Acetaminophen IV'],
  'i:propofol': ['', 'Propofol'], 'i:etomidate': ['', 'Etomidate'], 'i:ketamine': ['', 'Ketamine'], 'i:fentanyl': ['', 'Fentanyl'], 'i:lidocaine': ['', 'Lidocaine'], 'i:rocuronium': ['', 'Rocuronium|Rocuronium, RSI'], 'i:succinylcholine': ['', 'Succinylcholine IV|Succinylcholine IM'], 'i:vecuronium': ['', 'Vecuronium'], 'i:cisatracurium': ['', 'Cisatracurium'], 'i:hydromorphone': ['', 'Hydromorphone'],
  'm2:tiva': ['', 'Propofol, first 30 min|Propofol, after 30 min|Propofol, TIVA|Remifentanil'], 'm2:remifentanil': ['Remifentanil, general anesthesia', 'Remifentanil'], 'm2:dexmedetomidine': ['Dexmedetomidine', 'Dexmedetomidine, sedation'], 'm2:paralytic-by-twitches': ['Rocuronium, redose', 'Rocuronium, redose'], 'm2:fentanyl-boluses': ['Fentanyl, during the case', 'Fentanyl, during the case'], 'm2:hydromorphone-intraop': ['Hydromorphone', 'Hydromorphone'], 'm2:morphine-intraop': ['', 'Morphine'], 'm2:ketamine-infusion': ['Ketamine infusion', ''], 'm2:lidocaine-infusion': ['Lidocaine infusion', ''], 'm2:paralytic-infusion': ['Rocuronium infusion', 'Rocuronium infusion'],
  'e:ondansetron': ['', 'Ondansetron'], 'e:dexamethasone': ['', 'Dexamethasone'], 'e:dexmedetomidine': ['', 'Dexmedetomidine, emergence agitation'], 'e:neostigmine-glycopyrrolate': ['Neostigmine|Glycopyrrolate, with neostigmine', 'Neostigmine|Glycopyrrolate, with neostigmine'], 'e:lidocaine-iv-for-cough': ['Lidocaine', 'Lidocaine'],
  'post:acetaminophen': ['Acetaminophen IV', 'Acetaminophen IV'], 'post:ketorolac-per-surgeon': ['', 'Ketorolac'], 'post:ketorolac-only-if-platelets-ok': ['Ketorolac', 'Ketorolac'], 'post:small-dose-hydromorphone': ['Hydromorphone', 'Hydromorphone'], 'post:fentanyl-pacu': ['', 'Fentanyl, during the case'], 'post:hydromorphone-pacu': ['', 'Hydromorphone']
};
/* Source entry (window.DOSRC) behind each adult row */
window.CDSRC = { 'Rocuronium, RSI': 'Rocuronium', 'Rocuronium, redose': 'Rocuronium redose', 'Succinylcholine': 'Succinylcholine IV', 'Fentanyl, during the case': 'Fentanyl during the case', 'Ketamine, analgesic': ['Pain', 'Ketamine'], 'Propofol, TIVA': ['Anesthetic', 'Propofol'], 'Propofol, sedation': ['Anesthetic', 'Propofol'], 'Remifentanil, general anesthesia': 'Remifentanil', 'Ketamine infusion': ['Anesthetic', 'Ketamine'], 'Lidocaine infusion': ['Anesthetic', 'Lidocaine'], 'Lidocaine': 'Lidocaine IV', 'Sugammadex, 2 or more twitches': 'Sugammadex', 'Sugammadex, deep block': 'Sugammadex', 'Sugammadex, immediate': 'Sugammadex', 'Glycopyrrolate, with neostigmine': 'Glycopyrrolate with neostigmine' };
