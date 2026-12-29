/* Procedure list. One line each: name | position | starting plan | other names people type.
   Position codes: S supine, L lithotomy, P prone, T lateral, G left lateral, B beach chair, R steep Trendelenburg, O supine with left tilt, I sitting. * = a side applies */
{ const POS = { S: 'Supine', L: 'Lithotomy', P: 'Prone', T: 'Lateral', G: 'Left lateral', B: 'Beach chair', R: 'Steep Trendelenburg', O: 'Supine, left tilt', I: 'Sitting' }, RAW = {
'General surgery': `
Laparoscopic cholecystectomy|S|lap|lap chole, gallbladder, IOC, cholangiogram
Robotic cholecystectomy|S|lap|gallbladder, robotic chole
Open cholecystectomy|S|adm|gallbladder
Laparoscopic appendectomy|S|lap|lap appy, appendicitis
Open appendectomy|S|ett|appy
Laparoscopic inguinal hernia repair|S*|lap|TEP, TAPP, groin hernia
Robotic inguinal hernia repair|S*|lap|rTAPP, groin hernia
Open inguinal hernia repair|S*|lma|Lichtenstein, herniorrhaphy, groin hernia
Femoral hernia repair|S*||groin hernia
Umbilical hernia repair|S|lma|UHR, belly button hernia
Epigastric hernia repair|S|lma|
Ventral hernia repair|S|ett|incisional hernia, VHR
Laparoscopic ventral hernia repair|S|lap|incisional hernia, IPOM
Robotic ventral hernia repair|S|lap|incisional hernia, eTEP, rVHR
Incisional hernia repair|S|ett|
Abdominal wall reconstruction|S|adm|component separation, TAR, complex hernia
Parastomal hernia repair|S|adm|
Diagnostic laparoscopy, general surgery|S|lap|dx lap
Exploratory laparotomy|S||ex lap, exlap
Laparoscopic lysis of adhesions|S|lapadm|LOA, adhesiolysis
Open lysis of adhesions|S|adm|LOA, adhesiolysis
Bowel resection|L|adm|enterectomy
Small bowel resection|S|adm|SBR, enterectomy
Laparoscopic splenectomy|T|lapadm|spleen
Open splenectomy|S|adm|spleen
Gastrostomy tube|S||G-tube, open gastrostomy
Laparoscopic gastrostomy|S|lap|G-tube
Jejunostomy tube|S||J-tube, feeding tube
Peritoneal dialysis catheter|S||PD catheter, Tenckhoff
Port placement|S*|mac|portacath, mediport, port-a-cath, chemo port
Port removal|S*|mac|portacath, mediport
Tunneled central venous catheter|S*|mac|Hickman, Broviac
Temporal artery biopsy|S*|mac|giant cell arteritis, GCA
Muscle biopsy|S*||
Nerve biopsy|S*||sural
Lipoma excision|S|lma|soft tissue mass
Skin lesion excision|S|mac|mole, cyst, sebaceous
Wide local excision, melanoma|S||WLE, melanoma
Sentinel lymph node biopsy|S||SLNB
Inguinal lymph node dissection|S*|adm|groin dissection
Excisional lymph node biopsy|S*||lymphadenopathy
Abscess incision and drainage|S|lma|I&D
Retroperitoneal mass resection|S|adm|sarcoma
Abdominal wall mass excision|S|lma|desmoid
Laparoscopic adrenalectomy|T*|lapadm|adrenal, pheochromocytoma
Open adrenalectomy|T*|adm|adrenal, pheochromocytoma
Central venous access device exchange|S*|mac|
Pilonidal cyst excision|P||pilonidal sinus
Hidradenitis excision|||axilla, groin
Robotic appendectomy|S|lap|appendix, appy
Interval appendectomy|S|lap|appendix, appy
Subtotal cholecystectomy|S|lap|gallbladder, difficult gallbladder
Robotic incisional hernia repair|S|lap|abdominal hernia
Robotic umbilical hernia repair|S|lap|belly button hernia
Laparoscopic umbilical hernia repair|S|lap|belly button hernia
Laparoscopic femoral hernia repair|S*|lap|groin hernia
Recurrent inguinal hernia repair|S*||groin hernia, redo hernia
Bilateral inguinal hernia repair|S|lap|groin hernia, both sides
Incarcerated or strangulated hernia repair|S||emergency hernia, trapped hernia
Spigelian hernia repair|S*||abdominal wall hernia
Flank or lumbar hernia repair|T*||side hernia
Obturator hernia repair|S*||
Hernia mesh removal|S||mesh infection, explant
Diastasis recti repair|S||abdominal muscle separation
Component separation, transversus abdominis release|S|adm|TAR, abdominal wall
Laparoscopic small bowel resection|S|lapadm|intestine
Meckel diverticulectomy|S|lap|intestine
Enterotomy repair|S||bowel injury
Enterocutaneous fistula repair|S|adm|bowel fistula
Laparoscopic peritoneal dialysis catheter|S|lap|PD catheter
Peritoneal dialysis catheter removal|S||PD catheter
Omentectomy|S|adm|omentum
Mesenteric mass resection|S|adm|carcinoid
Gastrointestinal stromal tumor resection|S|adm|GIST, stomach tumor
Laparoscopic partial splenectomy|T|lapadm|spleen
Axillary lymph node biopsy|S*||armpit node
Groin lymph node biopsy|S*||inguinal node
Epidermal inclusion cyst excision|S|mac|sebaceous cyst
Skin biopsy|S|mac|punch, mole
Foreign body removal, soft tissue|S||splinter, glass, bullet
Bullet or shrapnel removal|S||retained fragment, gunshot
Hematoma evacuation|S||blood collection
Seroma drainage or excision|S||fluid collection
Umbilectomy or urachal cyst excision|S||urachus, belly button
Suture granuloma or sinus excision|S||stitch abscess
Wound closure, delayed primary|S||secondary closure
Abdominal wound dehiscence repair|S||fascial dehiscence, evisceration
Robotic adrenalectomy|T*|lapadm|adrenal gland, pheochromocytoma
Gastrostomy tube change or removal|S|mac|G tube, PEG
Gastrocutaneous fistula closure|S||G tube site
Gynecomastia liposuction|S||male breast
`,
'Colorectal': `
Laparoscopic right colectomy|S|lapadm|right hemicolectomy, ileocecectomy
Laparoscopic left colectomy|L|lapadm|left hemicolectomy
Laparoscopic sigmoid colectomy|L|lapadm|sigmoidectomy, diverticulitis
Laparoscopic colectomy|S|lapadm|colon resection
Robotic colectomy|L|lapadm|colon resection
Open colectomy|S|adm|colon resection, hemicolectomy
Total abdominal colectomy|L|adm|TAC, subtotal colectomy, ileorectal anastomosis
Total proctocolectomy with ileal pouch|L|adm|J-pouch, IPAA, ulcerative colitis
Hartmann procedure|L||perforated diverticulitis, end colostomy
Hartmann reversal|L|adm|colostomy takedown
Low anterior resection|L|adm|LAR, rectal cancer
Robotic low anterior resection|R|lapadm|LAR, rectal cancer
Abdominoperineal resection|L|adm|APR, rectal cancer
Ostomy creation|S|adm|colostomy, ileostomy
Ostomy reversal|S|adm|ileostomy takedown, colostomy takedown, loop ileostomy
Ileocecal resection|S|adm|Crohn
Rectopexy|L|lapadm|rectal prolapse
Perineal rectosigmoidectomy|L||Altemeier, rectal prolapse
Hemorrhoidectomy|L|anal|hemorrhoid
Hemorrhoid banding|L|anal|hemorrhoid, transanal dearterialization, THD
Anal fistula or fissure surgery|L|anal|fistulotomy, seton, LIFT
Anal fistulotomy|L|anal|fistula in ano
Seton placement|L|anal|fistula in ano
Lateral internal sphincterotomy|L|anal|fissure, LIS
Anal sphincter Botox injection|L|anal|fissure
Anorectal exam under anesthesia|L|anal|EUA, rectal exam
Perirectal abscess drainage|L|anal|perianal abscess, I&D
Anal condyloma excision|L|anal|warts, fulguration
Transanal excision|L||TAMIS, TEMS, rectal polyp
Anal sphincteroplasty|P||fecal incontinence
Sacral nerve stimulator|P||InterStim, sacral neuromodulation
Rectovaginal fistula repair|L||RVF
Robotic right colectomy|S|lapadm|colon, hemicolectomy
Robotic sigmoid colectomy|L|lapadm|colon, diverticulitis
Robotic left colectomy|L|lapadm|colon, hemicolectomy
Open right colectomy|S|adm|hemicolectomy, colon
Open sigmoid colectomy|L|adm|diverticulitis, colon
Laparoscopic transverse colectomy|S|lapadm|colon
Laparoscopic total abdominal colectomy|L|lapadm|ulcerative colitis, colon
Robotic abdominoperineal resection|L|robot|APR, rectal cancer
Robotic rectopexy|L|robot|rectal prolapse
Laparoscopic Hartmann reversal|L|lapadm|colostomy takedown
Loop ileostomy closure|S|adm|ileostomy reversal, ostomy takedown
Laparoscopic colostomy or ileostomy|S|lapadm|diverting ostomy, stoma
Ostomy revision|S||stoma revision
Strictureplasty|S|adm|Crohn, bowel
Pouch revision or excision|L|adm|J pouch
Colovesical fistula repair|L|adm|bladder colon fistula
Ligation of intersphincteric fistula tract|P||LIFT, anal fistula
Anal advancement flap|P||anal fistula
Anal fissure excision|P||fissurectomy
Anal dilation|L||anal stenosis
Thrombosed hemorrhoid excision|P||hemorrhoid
Hemorrhoidal artery ligation|L||HAL, THD, hemorrhoid
Stapled hemorrhoidopexy|L||PPH, hemorrhoid
Transanal minimally invasive surgery|L|ett|TAMIS, TEMS, rectal polyp
Rectal foreign body removal|L||
Rectal biopsy, full thickness|L||Hirschsprung
Rectal prolapse repair, perineal (Delorme)|L||prolapse
Colonic volvulus surgery|S|adm|sigmoid volvulus, cecal volvulus
Colonic stent placement|G||obstruction
`,
'Bariatric and foregut': `
Sleeve gastrectomy|S|lapadm|bariatric, VSG, gastric sleeve
Gastric bypass|S|lapadm|RYGB, Roux-en-Y, bariatric
Robotic gastric bypass|S|lapadm|RYGB, bariatric
Duodenal switch|S|lapadm|BPD-DS, SADI, bariatric
Gastric band removal|S|lap|lap band
Revisional bariatric surgery|S|lapadm|conversion sleeve to bypass
Hiatal hernia repair / fundoplication|S|lapadm|Nissen, Toupet, antireflux, paraesophageal
Paraesophageal hernia repair|S|lapadm|hiatal hernia, PEH
Magnetic sphincter augmentation|S|lap|LINX, reflux
Heller myotomy|S|lapadm|achalasia, Dor
Gastrectomy|S|adm|gastric cancer, total gastrectomy, subtotal
Laparoscopic gastrectomy|S|lapadm|gastric cancer
Pyloroplasty|S|adm|gastroparesis
Gastric stimulator placement|S|lap|gastroparesis, Enterra
Perforated ulcer repair|S||Graham patch, omental patch
Robotic sleeve gastrectomy|S|lap|weight loss surgery, obesity
One-anastomosis gastric bypass|S|lap|mini bypass, weight loss
Conversion of sleeve to gastric bypass|S|lapadm|weight loss revision
Gastric bypass reversal|S|lapadm|
Internal hernia repair|S|lapadm|after gastric bypass
Robotic hiatal hernia repair|S|lap|Nissen, reflux surgery, GERD
Laparoscopic Nissen fundoplication|S|lap|reflux surgery, GERD
Toupet fundoplication|S|lap|reflux surgery, partial wrap
Redo fundoplication|S|lapadm|reflux surgery
Laparoscopic wedge gastrectomy|S|lapadm|GIST, stomach tumor
Robotic gastrectomy|S|lapadm|stomach cancer
Total gastrectomy|S|adm|stomach cancer
Gastrojejunostomy|S|adm|gastric outlet obstruction, bypass
Vagotomy|S|adm|ulcer surgery
Gastric volvulus repair|S|adm|
`,
'Liver, pancreas and transplant': `
Pancreaticoduodenectomy (Whipple)|S||pancreas cancer
Robotic pancreaticoduodenectomy|S||Whipple
Distal pancreatectomy|S||pancreas tail
Laparoscopic distal pancreatectomy|S||pancreas tail
Total pancreatectomy|S||islet autotransplant
Pancreatic necrosectomy|S||debridement, VARD
Liver resection|S||hepatectomy, lobectomy, segmentectomy
Laparoscopic liver resection|S||hepatectomy
Liver ablation, surgical|S||microwave, radiofrequency, RFA
Hepaticojejunostomy|S||biliary bypass, bile duct repair
Common bile duct exploration|S||CBDE, choledocholithiasis
Cholecystectomy, radical|S||gallbladder cancer
Cytoreduction with heated chemotherapy|L||HIPEC, peritoneal carcinomatosis
Liver transplant|S||OLT
Kidney transplant, deceased donor|S*||renal transplant, DDRT
Kidney transplant, living donor|S*||renal transplant, LDRT
Living donor nephrectomy|T*||donor kidney, laparoscopic donor
Living donor hepatectomy|S||
Pancreas transplant|S||SPK, simultaneous pancreas kidney
Transplant nephrectomy|S*||failed graft
Organ procurement|S||organ donor, brain death, DCD
Portosystemic shunt, surgical|S||portal hypertension
Robotic distal pancreatectomy|S|lapadm|pancreas tail
Pancreatic enucleation|S|adm|insulinoma, pancreas
Central pancreatectomy|S|adm|pancreas
Lateral pancreaticojejunostomy|S|adm|Puestow, Frey, chronic pancreatitis
Ampullectomy|S|adm|ampulla
Pancreatic cystgastrostomy|S|adm|pseudocyst
Right hepatectomy|S|adm|liver resection
Left hepatectomy|S|adm|liver resection
Robotic liver resection|S|lapadm|hepatectomy
Liver wedge resection or biopsy|S|adm|hepatic
Liver cyst fenestration|S|lap|hepatic cyst
Hepatic artery infusion pump|S|adm|
Bile duct injury repair|S|adm|biliary reconstruction
Bile duct resection|S|adm|cholangiocarcinoma, Klatskin
Transplant re-exploration|S||bleeding after transplant
Transplant biopsy|S||kidney biopsy
Simultaneous kidney-pancreas transplant|S||SPK
Small bowel transplant|S||intestine transplant
Laparoscopic living donor nephrectomy|T*|lapadm|kidney donor
Bench or backup organ surgery, organ donor|S||donor after brain death, DCD
`,
'Breast': `
Breast lumpectomy|S*|breast|partial mastectomy, BCS, breast cancer
Lumpectomy + sentinel node biopsy|S*|breast|SLNB, partial mastectomy
Excisional breast biopsy|S*|breast|seed localized, wire localized, needle localization
Mastectomy|S*|ett|simple mastectomy, total mastectomy
Mastectomy + sentinel node biopsy|S*|ett|SLNB
Modified radical mastectomy|S*|ett|MRM, axillary dissection
Bilateral mastectomy|S|ett|prophylactic mastectomy, BRCA
Nipple-sparing mastectomy|S*|ett|NSM
Skin-sparing mastectomy|S*|ett|SSM
Mastectomy with immediate reconstruction|S*|ett|tissue expander, implant
Axillary lymph node dissection|S*|ett|ALND
Breast abscess drainage|S*|lma|I&D
Duct excision|S*|breast|microdochectomy, nipple discharge
Breast re-excision|S*|breast|positive margins
Gynecomastia excision|S|lma|male breast
Accessory breast tissue excision|S*|lma|axillary
Oncoplastic lumpectomy|S*|breast|breast cancer, partial mastectomy
Breast biopsy, wire or seed localized|S*|breast|needle localization
Bilateral breast biopsy or lumpectomy|S|breast|both breasts
Targeted axillary dissection|S*|breast|armpit nodes, clipped node
Simple mastectomy, palliative|S*|breast|toilet mastectomy
Bilateral mastectomy + expanders|S|adm|reconstruction
Fibroadenoma excision|S*|breast|breast lump
Breast hematoma evacuation|S*||bleeding after breast surgery
Breast seroma or wound washout|S*||
Nipple or areola biopsy|S*|mac|Paget
Intraoperative radiation, breast|S*|breast|IORT
Bilateral breast reduction, oncoplastic|S|breast|
`,
'Trauma, burn and acute care': `
Trauma laparotomy|S||ex lap, GSW, splenic rupture, damage control
Damage control re-look laparotomy|S||second look, open abdomen
Abdominal closure|S||open abdomen, fascial closure
Resuscitative thoracotomy|S||ED thoracotomy
Neck exploration, trauma|S*||penetrating neck
Vascular repair, trauma|S*||arterial injury
Small bowel obstruction surgery|S||SBO, lysis of adhesions
Decompressive laparotomy|S||abdominal compartment syndrome
Necrotizing infection debridement|S||necrotizing fasciitis, nec fasc, Fournier
Burn excision and grafting|S||STSG, tangential excision
Burn dressing change|S||
Escharotomy|S||
Wound debridement|S||washout, I&D
Wound vac change|S||negative pressure, VAC
Pressure ulcer debridement|P||decubitus, sacral wound
Rib fracture fixation|T*||rib plating, SSRF
Chest tube placement|S*||thoracostomy
Percutaneous tracheostomy, ICU|S||trach
Trach and PEG|S||tracheostomy, gastrostomy
Splenectomy, trauma|S||spleen injury
Splenic repair or liver packing|S||splenorrhaphy, liver injury
Diaphragm injury repair|S||
Diagnostic laparoscopy, trauma|S||stab wound
Bowel repair, trauma|S||perforation, gunshot
Pelvic packing|S||pelvic bleeding
Thoracotomy, trauma|S||chest injury, stab, gunshot
Cardiac injury repair, trauma|S||tamponade, stab heart
Tracheal or airway injury repair|S||
Facial trauma repair, multiple|S||pan facial
Ex vivo or temporary vascular shunt|S||damage control
Burn debridement, tangential excision|S||burns
Burn contracture release|S||scar
Donor site harvest|S||skin graft
Frostbite debridement or amputation|S||
Scalp laceration repair|S||head cut
Complex laceration repair|S||cut, stitches
Dog bite repair|S||animal bite
Bladder injury repair|S||
Perforated viscus surgery|S||free air
Ischemic bowel resection|S||dead bowel, mesenteric ischemia
Emergency laparotomy, unclear diagnosis|S||acute abdomen, ex lap
Second look laparotomy|S||re-look
`,
'Urology': `
Cystoscopy|L|cysto|cysto
Cystoscopy + urethral dilation|L|cysto|stricture
Cystoscopy + stent|L*|cysto|ureteral stent, double J, JJ
Cystoscopy + bladder biopsy|L|cysto|fulguration
Cystoscopy + retrograde pyelogram|L*|cysto|RPG
Cystoscopy + hydrodistention|L|cysto|interstitial cystitis
Cystoscopy + clot evacuation|L|cysto|hematuria
Cystoscopy + stent removal|L*|cysto|
Direct visual internal urethrotomy|L|cysto|DVIU, stricture, Optilume
Bulkamid injection|L|cysto|urethral bulking
Ureteroscopy + laser lithotripsy|L*|cysto|URS, kidney stone, ureteral stone, holmium, thulium
Ureteral stent exchange|L*|cysto|
Cystolitholapaxy|L||bladder stone
TURP|L||transurethral resection of the prostate, BPH
TURBT|L||transurethral resection of bladder tumor, bladder cancer
Blue light cystoscopy + TURBT|L||Cysview
HoLEP|L||holmium laser enucleation of the prostate, BPH
Photovaporization of the prostate|L||GreenLight, PVP, BPH
Prostatic urethral lift|L|cysto|UroLift, BPH
Water vapor prostate therapy|L|cysto|Rezum, BPH
Aquablation of the prostate|L||AquaBeam, BPH
Bladder Botox injection|L|cysto|onabotulinumtoxin, overactive bladder
Prostate biopsy|L||TRUS, transperineal, MRI fusion biopsy
Prostate brachytherapy|L||seeds
Prostate cryoablation|L||HIFU
Rectal spacer and fiducial placement|L||SpaceOAR
Robotic prostatectomy|R|robot|RALP, radical prostatectomy, prostate cancer
Open simple prostatectomy|S|adm|BPH
Robotic simple prostatectomy|R|robot|BPH
Nephrectomy|T*|adm|kidney removal, radical nephrectomy
Laparoscopic nephrectomy|T*|lapadm|kidney removal
Robotic nephrectomy|T*|lapadm|kidney removal
Robotic partial nephrectomy|T*|lapadm|renal mass, RAPN
Open partial nephrectomy|T*|adm|renal mass
Radical nephrectomy with IVC thrombectomy|S*||renal cell carcinoma, tumor thrombus
Robotic nephroureterectomy|T*|lapadm|upper tract urothelial
Renal mass cryoablation|T*||
PCNL|P*||percutaneous nephrolithotomy, kidney stone, staghorn
Nephrostomy tube placement|P*||PCN
Shock wave lithotripsy|S*||ESWL, SWL, kidney stone
Pyeloplasty|T*|lapadm|UPJ obstruction, robotic pyeloplasty
Ureteral reimplant|S*|adm|ureteroneocystostomy, reflux
Robotic ureteral reimplant|R*|robot|ureteroneocystostomy
Ureterolysis|S*|adm|retroperitoneal fibrosis
Radical cystectomy|S||bladder cancer, ileal conduit, neobladder
Robotic cystectomy|R||bladder cancer, ileal conduit
Partial cystectomy|S|adm|urachal
Bladder augmentation|S|adm|cystoplasty, Mitrofanoff
Bladder neck reconstruction|S|adm|
Vesicovaginal fistula repair|L||VVF
Suprapubic catheter placement|S|cysto|SPT
Urethroplasty|L||stricture, buccal graft
Urethral diverticulectomy|L||
Midurethral sling|L||TVT, TOT, stress incontinence
Male sling|L||incontinence
Artificial urinary sphincter|L||AUS, incontinence
Penile prosthesis|S|ett|IPP, inflatable penile prosthesis, erectile dysfunction
Penile prosthesis removal or revision|S|ett|IPP
Penile plication or grafting|S||Peyronie, Nesbit
Penile fracture repair|S||
Penectomy|S||penile cancer
Circumcision|S|lma|phimosis
Circumcision revision|S|lma|
Frenuloplasty, penile|S|lma|
Hypospadias repair|S||
Orchiopexy|S*|lma|undescended testis, cryptorchidism
Orchiectomy|S*|lma|testicular mass
Radical inguinal orchiectomy|S*|lma|testicular cancer
Bilateral orchiectomy|S|lma|
Testicular prosthesis|S*|lma|
Scrotal exploration|S*||testicular torsion, detorsion
Hydrocelectomy|S*|lma|hydrocele
Spermatocelectomy|S*|lma|epididymal cyst, epididymectomy
Varicocelectomy|S*|lma|varicocele
Microsurgical spermatic cord denervation|S*||orchialgia
Vasectomy|S|lma|sterilization
Vasectomy reversal|S||vasovasostomy
Testicular sperm extraction|S*||TESE, microTESE
Scrotoplasty / scrotal reconstruction|S||
Retroperitoneal lymph node dissection|S||RPLND, testicular cancer
Pelvic lymph node dissection|S|adm|
Sacral neuromodulation, urology|P||InterStim, Axonics, bladder
Percutaneous tibial nerve implant|S*|mac|
Cystoscopy + ureteral catheter placement|L|lma|for colorectal, lighted stents
Cystoscopy + fulguration|L|lma|bladder bleeding, radiation cystitis
Cystoscopy + intravesical chemotherapy|L|lma|BCG, gemcitabine, mitomycin
Bilateral ureteroscopy|L||kidney stones, both sides
Diagnostic ureteroscopy + biopsy|L*||upper tract
Mini PCNL|P*|ett|kidney stone, percutaneous
Laparoscopic pyelolithotomy or ureterolithotomy|T*|lapadm|stone
Robotic pyeloplasty|T*|lapadm|UPJ obstruction
Laparoscopic radical nephrectomy|T*|lapadm|kidney cancer
Laparoscopic nephroureterectomy|T*|lapadm|
Renal cyst decortication|T*|lapadm|kidney cyst
Renal biopsy, open or laparoscopic|T*||kidney biopsy
Perinephric abscess drainage|T*||kidney abscess
Nephropexy|T*|lapadm|floating kidney
Robotic radical prostatectomy + lymph nodes|R|robot|prostate cancer, RALP, PLND
Radical retropubic prostatectomy|S|adm|open prostate cancer
Transperineal prostate biopsy|L|mac|TPBx
Prostate abscess drainage|L||unroofing
Transurethral incision of the prostate|L|lma|TUIP, bladder neck incision
Transurethral incision of bladder neck contracture|L|lma|BNC
Laser enucleation of the prostate, thulium|L||ThuLEP, BPH
Prostate focal therapy|L||HIFU, high intensity ultrasound
Ileal conduit revision|S|adm|urostomy
Continent urinary diversion|S|adm|neobladder, Indiana pouch
Ureterostomy|S||urine diversion
Ureteroureterostomy|S*||ureter repair
Boari flap or psoas hitch|S*|adm|ureter reconstruction
Bladder diverticulectomy|S||
Bladder repair|S||cystorrhaphy
Bladder exstrophy repair|S||
Urachal mass excision|S||urachus
Urethral stent or foreign body removal|L||
Urethral fistula repair|L||urethrocutaneous
Urethral caruncle or meatotomy|L|lma|meatal stenosis, meatoplasty
Urethrectomy|L||
Pubovaginal sling|L||incontinence
Burch colposuspension|L||incontinence
Artificial urinary sphincter revision|L||AUS
Penile curvature correction|S||Peyronie, chordee
Penile lesion biopsy or excision|S|lma|glans, wart
Priapism shunt|S||prolonged erection
Dorsal slit|S||phimosis, paraphimosis
Paraphimosis reduction|S||
Buried penis repair|S||concealed penis
Epididymectomy|S*|lma|epididymis
Testicular torsion detorsion|S*||emergency testicle, twisted
Testicular biopsy|S*|mac|
Partial orchiectomy|S*|lma|testicle sparing
Scrotal mass or cyst excision|S|lma|
Scrotal abscess drainage|S||
Fournier gangrene debridement|L||necrotizing, perineum
Inguinal lymph node dissection, urology|S*||penile cancer
Pelvic exenteration, urology|L||
Nephrostomy tube exchange|P*|mac|
Retroperitoneal mass or fibrosis surgery|S|adm|
Pediatric cystoscopy|L|lma|child, VUR
Deflux injection|L|lma|vesicoureteral reflux, VUR
Posterior urethral valve ablation|L||PUV
Mitrofanoff appendicovesicostomy|S|adm|catheterizable channel
`,
'Gynecology': `
Hysteroscopy + D&C|L|cysto|dilation and curettage, polypectomy
Hysteroscopic polypectomy|L|cysto|MyoSure, polyp
Hysteroscopic myomectomy|L|cysto|fibroid, MyoSure
Hysteroscopic lysis of adhesions|L|cysto|Asherman
Hysteroscopic septum resection|L|cysto|uterine septum
Dilation and curettage / evacuation|L|cysto|D&C, D&E, suction curettage, missed abortion
Endometrial ablation|L|cysto|NovaSure
LEEP or cone biopsy|L|cysto|cervical dysplasia, CKC, conization
IUD removal under anesthesia|L|cysto|
Gynecologic exam under anesthesia|L|cysto|EUA
Diagnostic laparoscopy|L|lap|dx lap, pelvic pain
Laparoscopic hysterectomy|L|lap|TLH, LAVH, uterus
Robotic hysterectomy|R|robot|RATLH, uterus
Abdominal hysterectomy|S|adm|TAH, TAH-BSO, uterus
Vaginal hysterectomy|L||TVH, uterus
Supracervical hysterectomy, laparoscopic|L|lap|LSH
Radical hysterectomy|L||cervical cancer
Laparoscopic salpingectomy|L*|lap|tube
Bilateral salpingectomy|L|lap|sterilization, tubes, permanent contraception
Laparoscopic salpingo-oophorectomy|L*|lap|LSO, RSO, ovary
Bilateral salpingo-oophorectomy|L|lap|BSO, risk-reducing, BRCA
Laparoscopic tubal ligation|L|lap|BTL, sterilization, Filshie
Laparoscopic ovarian cystectomy|L*|lap|ovarian cyst, dermoid
Ectopic pregnancy, laparoscopic|L*|lap|salpingostomy, salpingectomy
Ovarian torsion, laparoscopic|L*|lap|detorsion
Laparoscopic endometriosis excision|L|lap|endo
Robotic endometriosis excision|R|robot|endo
Laparoscopic myomectomy|L|lap|fibroid
Robotic myomectomy|R|robot|fibroid
Open myomectomy|S|adm|abdominal myomectomy, fibroid
Uterine fibroid ablation, laparoscopic|L|lap|Acessa, radiofrequency
Laparoscopic chromopertubation|L|lap|infertility
Robotic sacrocolpopexy|R|robot|prolapse
Laparoscopic sacrocolpopexy|L|lapadm|prolapse
Uterosacral ligament suspension|L||prolapse
Sacrospinous ligament fixation|L||prolapse
Prolapse repair (colporrhaphy)|L||anterior repair, posterior repair, cystocele, rectocele
Colpocleisis|L||prolapse
Midurethral sling, gynecology|L||TVT, TOT, stress incontinence
Pelvic mesh removal|L||
Vulvar excision|L||vulvectomy, VIN
Radical vulvectomy|L||vulvar cancer
Vulvar or vaginal laser ablation|L|cysto|CO2 laser, VAIN
Bartholin gland surgery|L*|cysto|marsupialization, abscess
Labiaplasty|L||
Hymenectomy|L|cysto|imperforate hymen
Vaginal septum excision|L||
Pelvic exenteration|L||
Gynecologic cancer debulking|L||ovarian cancer, staging, cytoreduction
Laparoscopic cancer staging, gynecology|L|lapadm|endometrial cancer
Tandem and ovoid placement|L||brachytherapy
Oocyte retrieval|L|mac|egg retrieval, IVF
Tubal reversal|S||tubal reanastomosis
Hysteroscopy, diagnostic|L|lma|uterus scope
Operative hysteroscopy|L|lma|MyoSure, TruClear, resectoscope
D&C for abnormal bleeding|L|lma|dilation curettage, uterus
Suction D&C for miscarriage|L|lma|missed abortion, D&E, incomplete
Molar pregnancy evacuation|L||hydatidiform mole
Laparoscopic hysterectomy + salpingectomy|L|lap|TLH, uterus removal
Laparoscopic-assisted vaginal hysterectomy|L|lap|LAVH, uterus removal
Robotic hysterectomy + staging|R|robot|endometrial cancer, uterine cancer
Total abdominal hysterectomy + BSO|S|adm|TAH BSO, uterus and ovaries
Trachelectomy|L||cervix removal
Laparoscopic oophorectomy|L*|lap|ovary removal
Open ovarian mass resection|S|adm|ovarian cyst, adnexal mass
Laparoscopic pelvic mass evaluation|L|lap|adnexal mass
Laparoscopic paratubal cyst or hydrosalpinx surgery|L*|lap|fallopian tube
Tubo-ovarian abscess drainage|L|lap|TOA, PID
Laparoscopic lysis of pelvic adhesions|L|lap|scar tissue
Laparoscopic presacral neurectomy|L|lap|pelvic pain
Laparoscopic uterosacral nerve ablation|L|lap|
Robotic oophorectomy or cystectomy, ovary|R|robot|
Robotic hysterectomy + sacrocolpopexy|R|robot|prolapse
Anterior repair|L||cystocele, colporrhaphy
Posterior repair|L||rectocele, colporrhaphy
Vaginal vault suspension|L||prolapse
Perineoplasty|L||perineum
Rectocele or enterocele repair|L||
Midurethral sling revision or removal|L||TVT, mesh
Vaginal cuff dehiscence repair|L||
Vaginal cuff bleeding or hematoma|L||after hysterectomy
Vaginal laceration or foreign body|L||
Vulvar biopsy|L|mac|
Vestibulectomy|L|lma|vulvodynia
Vulvar abscess drainage|L||
Laser or excision of genital warts|L|lma|condyloma
Colposcopy + biopsy under anesthesia|L|mac|cervix
Cervical polypectomy|L|mac|
Ovarian transposition|L|lap|oophoropexy
Ovarian tissue cryopreservation|L|lap|fertility
Intrauterine adhesion surgery|L|lma|Asherman
Uterine artery ligation|S||
Uterine septum or anomaly repair|L||
Uterine transplant|S||
`,
'Obstetrics': `
Cesarean delivery|O||c-section, CS, LTCS, primary cesarean
Repeat cesarean delivery|O||c-section, RLTCS
Cesarean delivery + tubal ligation|O||c-section, BTL, salpingectomy
Emergency cesarean delivery|O||stat section, crash section
Cesarean hysterectomy|O||placenta accreta, percreta, PAS
Labor epidural|||labor analgesia, CSE
Vaginal delivery, operative|L||forceps, vacuum
Postpartum tubal ligation|S||PPTL, BTL
Retained placenta removal|L||manual extraction
Postpartum hemorrhage management|L||PPH, Bakri, uterine atony, B-Lynch
Obstetric laceration repair|L||third degree, fourth degree, perineal tear
Cerclage|L||cervical insufficiency
Cerclage removal|L||
Abdominal cerclage|S||
External cephalic version|S||ECV, breech
Dilation and evacuation, second trimester|L||D&E
Fetal surgery|S||fetoscopic, twin-twin
Non-obstetric surgery in pregnancy|O||
Scheduled cesarean delivery, primary|O||C-section, c section, breech
Urgent cesarean delivery|O||C-section, c section, arrest of labor
Cesarean delivery, twins|O||C-section, multiple
Cesarean delivery, placenta previa or accreta|O||C-section, hemorrhage
Perimortem cesarean delivery|S||resuscitative hysterotomy
Trial of labor after cesarean|O||TOLAC, VBAC
Forceps or vacuum delivery|L||operative vaginal
Vaginal twin delivery in the OR|L||
Uterine inversion or rupture repair|S||
B-Lynch suture or uterine tamponade|S||Bakri, hemorrhage
Dilation and curettage, postpartum|L||retained products
Vulvar or vaginal hematoma, postpartum|L||
Third or fourth degree laceration repair|L||tear
Amnioreduction or fetal transfusion|O||
Fetoscopic laser, twin transfusion|O||TTTS
EXIT procedure|O||fetal airway
Epidural for dilation, combined spinal-epidural|I||CSE, labor
`,
'Ortho, shoulder and elbow': `
Shoulder arthroscopy, rotator cuff repair|B*|beach|RCR, SAD, supraspinatus
Shoulder arthroscopy, labral repair|B*|beach|SLAP, Bankart, instability
Shoulder arthroscopy, debridement|B*|beach|
Shoulder arthroscopy, capsular release|B*|beach|frozen shoulder, adhesive capsulitis
Subacromial decompression|B*|beach|acromioplasty, SAD
Distal clavicle excision|B*|beach|Mumford, AC joint
Shoulder stabilization (Bankart)|B*|beach|instability, dislocation
Latarjet procedure|B*|beach|coracoid transfer, instability
Open rotator cuff repair|B*|beach|RCR
Superior capsular reconstruction|B*|beach|SCR
Biceps tenodesis|B*|beach|proximal biceps
Pectoralis major repair|B*|beach|pec tear
Total shoulder arthroplasty|B*|beach|TSA, shoulder replacement
Reverse total shoulder arthroplasty|B*|beach|RSA, rTSA, shoulder replacement
Revision shoulder arthroplasty|B*|beach|
Shoulder hemiarthroplasty|B*|beach|
Clavicle ORIF|B*|beach|collarbone fracture
AC joint reconstruction|B*|beach|acromioclavicular separation
Sternoclavicular joint reconstruction|S*||SC joint
Proximal humerus ORIF|B*|beach|shoulder fracture
Humeral shaft ORIF|S*||
Humerus intramedullary nail|B*||IMN
Scapula ORIF|T*||glenoid fracture
Shoulder manipulation under anesthesia|S*||MUA, frozen shoulder
Shoulder dislocation reduction|S*||closed reduction
Quadrilateral space or suprascapular decompression|T*||
Scapulothoracic bursectomy|P*||snapping scapula
Elbow arthroscopy|T*||
Distal humerus ORIF|T*||
Olecranon ORIF|T*||
Radial head ORIF or replacement|S*||
Total elbow arthroplasty|S*||TEA
Ulnar collateral ligament reconstruction|S*||UCL, Tommy John
Distal biceps repair|S*||
Triceps tendon repair|T*||
Lateral epicondylitis debridement|S*||tennis elbow
Medial epicondylitis debridement|S*||golfer's elbow
Elbow contracture release|S*||heterotopic ossification
Olecranon bursectomy|S*||
Cubital tunnel release|S*||ulnar nerve decompression, transposition
Shoulder arthroscopy, diagnostic|B*|beach|shoulder scope
Shoulder arthroscopy + biceps tenodesis|B*|beach|shoulder scope
Shoulder arthroscopy + distal clavicle excision|B*|beach|Mumford
Shoulder arthroscopy + subacromial decompression|B*|beach|acromioplasty
SLAP repair|B*|beach|labrum, shoulder scope
Posterior labral repair|T*||shoulder instability
Bankart repair, arthroscopic|B*|beach|dislocation, labrum
Remplissage|B*|beach|Hill-Sachs, instability
Loose body removal, shoulder|B*|beach|
Calcific tendonitis debridement|B*|beach|
Latissimus or trapezius tendon transfer|T*||irreparable cuff
Stemless total shoulder arthroplasty|B*|beach|shoulder replacement
Conversion to reverse shoulder arthroplasty|B*|beach|shoulder replacement, revision
Shoulder explant and spacer|B*|beach|infected shoulder
Shoulder irrigation and debridement|B*|beach|septic shoulder, washout
Shoulder hardware removal|B*|beach|
Shoulder fusion|B*|beach|arthrodesis
Glenoid ORIF|T*||
Coracoid or acromion ORIF|B*|beach|
Proximal humerus pinning|B*|beach|fracture
Clavicle hardware removal|B*|beach|collarbone
Humerus nonunion repair|S*||bone graft
Elbow dislocation reduction|S*||
Elbow ligament repair|S*||LUCL, terrible triad
Capitellum or coronoid ORIF|S*||
Monteggia fracture ORIF|S*||forearm
Radial nerve exploration|S*||
Ulnar nerve transposition|S*||elbow, cubital
Elbow irrigation and debridement|S*||septic elbow, washout
Elbow loose body removal|S*||
Elbow fusion or interposition|S*||
`,
'Ortho, hand and wrist': `
Carpal tunnel release|S*|mac|CTR, median nerve
Endoscopic carpal tunnel release|S*|mac|ECTR, median nerve
Trigger finger release|S*|mac|A1 pulley
De Quervain release|S*|mac|first dorsal compartment
Ganglion cyst excision|S*||wrist mass
Hand mass excision|S*||giant cell tumor, mucous cyst
Distal radius ORIF|S*||wrist fracture, volar plate
Distal radius closed reduction and pinning|S*||CRPP, wrist fracture
Scaphoid ORIF|S*||nonunion
Metacarpal ORIF or pinning|S*||boxer's fracture, CRPP
Phalanx ORIF or pinning|S*||finger fracture, CRPP
Hand fracture ORIF|S*||
Both-bone forearm ORIF|S*||radius and ulna
Ulnar shortening osteotomy|S*||ulnar impaction
Wrist arthroscopy|S*||TFCC repair
Scapholunate ligament repair|S*||
Proximal row carpectomy|S*||PRC
Wrist fusion|S*||arthrodesis, four corner fusion
Thumb CMC arthroplasty|S*||LRTI, basal joint, trapeziectomy
Thumb UCL repair|S*||gamekeeper, skier's thumb
Finger joint fusion or arthroplasty|S*||PIP, DIP
Flexor tendon repair|S*||
Extensor tendon repair|S*||
Tendon transfer, hand or wrist|S*||
Tenolysis, hand|S*||
Digital nerve repair|S*||
Dupuytren contracture release|S*||fasciectomy
Nail bed repair|S*|mac|
Finger amputation|S*||digit
Digit replantation|S*||microsurgery
Hand infection washout|S*||flexor tenosynovitis, I&D
Radial or ulnar artery repair|S*||
Wrist denervation|S*||
Syndactyly release|S*||
Polydactyly excision|S*||extra digit
Bilateral carpal tunnel release|S|mac|CTS, median nerve
Multiple trigger finger release|S*|mac|
Volar plate or collateral ligament repair, finger|S*||
Mallet finger pinning|S*||extensor
Boutonniere or swan neck repair|S*||
Finger irrigation and debridement|S*||septic finger, flexor tenosynovitis
Flexor tenosynovitis drainage|S*||infected finger, Kanavel
Felon or paronychia drainage|S*|mac|finger abscess
Mucous cyst excision|S*|mac|finger
Giant cell tumor excision, tendon sheath|S*|mac|finger mass
Glomus tumor excision|S*|mac|
Carpometacarpal ORIF|S*||
Bennett or Rolando fracture fixation|S*||thumb
Hamate hook excision|S*||
Lunate or perilunate surgery|S*||Kienbock, dislocation
Partial wrist fusion|S*||four corner, scaphoid excision
Total wrist arthroplasty|S*||wrist replacement
Distal radioulnar joint surgery|S*||DRUJ, Darrach
Triangular fibrocartilage repair|S*||TFCC, wrist scope
Radial styloidectomy|S*||
Distal radius osteotomy|S*||malunion
Distal ulna resection|S*||
Wrist hardware removal|S*|mac|
Hand or finger hardware removal|S*|mac|pin removal
Wrist irrigation and debridement|S*||septic wrist, washout
Guyon canal release|S*|mac|ulnar nerve wrist
Radial tunnel or pronator release|S*||
Nerve graft, hand or forearm|S*||
Sympathectomy, hand|S*||Raynaud
Thumb reconstruction or toe transfer|S*||pollicization
Hand skin graft or flap|S*||
Fingertip amputation revision|S*|mac|
`,
'Ortho, hip and knee': `
Knee arthroscopy|S*|lma|knee scope
Knee arthroscopy, partial meniscectomy|S*|lma|PMM, meniscus
Meniscus repair|S*|lma|meniscal repair, root repair
Knee arthroscopy, loose body or debridement|S*|lma|chondroplasty, synovectomy
ACL reconstruction|S*||ACLR, anterior cruciate, patellar tendon, hamstring, quad autograft
Revision ACL reconstruction|S*||ACLR
PCL reconstruction|S*||posterior cruciate
Multiligament knee reconstruction|S*||knee dislocation, MCL, LCL, PLC
MCL or LCL repair|S*||collateral ligament, posterolateral corner
MPFL reconstruction|S*||patellar instability
Tibial tubercle osteotomy|S*||TTO, Fulkerson
High tibial osteotomy|S*||HTO
Distal femoral osteotomy|S*||DFO
Knee cartilage procedure|S*||microfracture, OATS, MACI, osteochondral allograft
Meniscus transplant|S*||
Patellar or quadriceps tendon repair|S*||extensor mechanism
Patella ORIF|S*||
Total knee arthroplasty|S*||TKA, TKR, knee replacement
Robotic total knee arthroplasty|S*||TKA, Mako, ROSA
Bilateral total knee arthroplasty|S||BTKA
Unicompartmental knee arthroplasty|S*||UKA, partial knee
Revision total knee arthroplasty|S*||rTKA
Knee arthroplasty explant and spacer|S*||infection, PJI
Knee irrigation and polyethylene exchange|S*||DAIR, infection
Knee manipulation under anesthesia|S*||MUA, arthrofibrosis
Knee lysis of adhesions|S*||arthrofibrosis
Hip arthroscopy|S*||FAI, labral repair, femoroplasty
Total hip arthroplasty|T*||THA, THR, hip replacement, posterior
Total hip arthroplasty, anterior approach|S*||THA, THR, DAA, hip replacement, Hana
Revision total hip arthroplasty|T*||rTHA
Hip hemiarthroplasty|T*||femoral neck fracture, bipolar
Hip resurfacing|T*||
Hip fracture fixation|S*||intertrochanteric, cephalomedullary nail, hip pinning
Hip cephalomedullary nail|S*||CMN, IMN, gamma nail, intertrochanteric
Hip percutaneous screws|S*||CRPP, femoral neck fracture, cannulated
Hip dislocation reduction|S*||closed reduction
Girdlestone / hip spacer|T*||resection arthroplasty, PJI
Periacetabular osteotomy|S*||PAO, Ganz, dysplasia
Hip abductor repair|T*||gluteus medius
Proximal hamstring repair|P*||hamstring avulsion
Trochanteric bursectomy|T*||IT band release
Hip core decompression|S*||avascular necrosis, AVN
Baker cyst excision|P*||popliteal cyst
Knee arthroscopy, diagnostic|S*|lma|knee scope
Knee arthroscopy + chondroplasty|S*|lma|knee scope, cartilage
Knee arthroscopy + synovectomy|S*|lma|knee scope
Knee arthroscopy + microfracture|S*|lma|knee scope
Knee arthroscopy + lateral release|S*|lma|patella
Medial meniscus repair|S*|lma|knee scope, torn meniscus
Lateral meniscus repair|S*|lma|knee scope, torn meniscus
Meniscus root repair|S*|lma|knee scope
ACL reconstruction + meniscus repair|S*|lma|knee ligament
ACL reconstruction, hamstring autograft|S*|lma|knee ligament
ACL reconstruction, patellar tendon autograft|S*|lma|BTB, bone tendon bone
ACL reconstruction, quadriceps autograft|S*|lma|knee ligament
ACL repair, primary|S*|lma|BEAR, knee ligament
Posterolateral corner reconstruction|S*||knee ligament, LCL
Quadriceps tendon repair|S*||knee extensor
Patellar tendon repair|S*||knee extensor
Patellofemoral arthroplasty|S*||kneecap replacement, partial knee
Lateral unicompartmental knee arthroplasty|S*||partial knee replacement
Outpatient total knee arthroplasty|S*||knee replacement, same day
Bilateral total hip arthroplasty|S||hip replacement, both
Robotic total hip arthroplasty|S*||hip replacement, Mako
Total hip arthroplasty, posterior approach|T*||hip replacement
Conversion hip hemiarthroplasty to total|T*||hip replacement
Conversion total hip arthroplasty from hardware|T*||hip replacement, after fixation
Hip explant and spacer|T*||infected hip replacement
Hip reimplantation|T*||second stage, hip replacement
Knee reimplantation|S*||second stage, knee replacement
Hip head and liner exchange|T*||poly exchange, DAIR
Hip irrigation and debridement|T*||septic hip, washout
Knee irrigation and debridement|S*||septic knee, washout
Hip arthroscopy, labral repair|S*|ett|FAI, hip scope
Hip arthroscopy, femoroplasty|S*|ett|cam, pincer, hip scope
Dynamic hip screw|S*||DHS, sliding hip screw, broken hip
Femoral neck fracture ORIF|S*||broken hip, young hip
Periprosthetic femur fracture fixation|T*||around hip or knee replacement
Femoral head osteonecrosis surgery|S*||AVN, avascular necrosis
Surgical hip dislocation|T*||
Hip fusion or takedown|S*||
Hip heterotopic ossification excision|S*||HO
Iliotibial band release|T*||IT band, snapping hip
Quadricepsplasty|S*||stiff knee
Knee fusion|S*||arthrodesis
Osteochondral allograft, knee|S*||OATS, cartilage transplant
Autologous chondrocyte implantation|S*||MACI, cartilage
Prepatellar bursectomy|S*|lma|knee
Tibial spine or eminence fixation|S*||knee fracture
Popliteal cyst excision|P*||Baker
Knee synovectomy, open|S*||PVNS
`,
'Ortho, foot and ankle': `
Ankle ORIF|S*||bimalleolar, trimalleolar, malleolus fracture
Syndesmosis fixation|S*||TightRope
Ankle arthroscopy|S*|lma|
Lateral ankle ligament repair|S*||Brostrom, instability
Total ankle arthroplasty|S*||TAA, ankle replacement
Ankle fusion|S*||arthrodesis
Subtalar fusion|T*||arthrodesis
Triple arthrodesis|S*||hindfoot fusion
Tibiotalocalcaneal fusion|S*||TTC nail
Achilles repair|P*||tendon rupture
Achilles debridement, Haglund excision|P*||insertional tendinopathy
Gastrocnemius recession|S*||Strayer
Peroneal tendon repair|T*||
Posterior tibial tendon reconstruction|S*||flatfoot, FDL transfer
Flatfoot reconstruction|S*||calcaneal osteotomy, Evans
Cavus foot reconstruction|S*||
Calcaneus ORIF|T*||heel fracture
Talus ORIF|S*||
Lisfranc ORIF|S*||midfoot fusion
Metatarsal ORIF|S*||Jones fracture
Bunionectomy|S*||hallux valgus, Lapidus, chevron
First MTP fusion|S*||hallux rigidus
Cheilectomy|S*||hallux rigidus
Hammertoe correction|S*||
Metatarsal osteotomy|S*||Weil
Morton neuroma excision|S*||
Tarsal tunnel release|S*||
Plantar fascia release|S*||
Foot or ankle hardware removal|S*|lma|HWR
Diabetic foot debridement|S*||osteomyelitis
Toe amputation|S*||ray amputation
Transmetatarsal amputation|S*||TMA
Charcot foot reconstruction|S*||
Toenail avulsion or matrixectomy|S*|mac|ingrown
Bimalleolar ankle ORIF|S*||broken ankle
Trimalleolar ankle ORIF|S*||broken ankle
Lateral malleolus ORIF|S*||fibula, broken ankle
Medial malleolus ORIF|S*||broken ankle
Ankle external fixator|S*||ex fix, pilon
Ankle arthroscopy + osteochondral repair|S*||talus, OLT
Deltoid ligament repair|S*||ankle
Revision total ankle arthroplasty|S*||ankle replacement
Supramalleolar osteotomy|S*||ankle
Calcaneal osteotomy|S*||heel, flatfoot
Jones fracture fixation|S*||fifth metatarsal, foot
Navicular ORIF|S*||foot
Accessory navicular excision|S*||Kidner
Cuboid or cuneiform ORIF|S*||foot
Midfoot fusion|S*||Lapidus, tarsometatarsal
Lapidus bunionectomy|S*||bunion, foot
Minimally invasive bunionectomy|S*||bunion
Bilateral bunionectomy|S||bunion, both feet
Revision bunionectomy|S*||bunion
Tailor bunionectomy|S*||bunionette
Toe fusion or arthroplasty|S*||hammertoe
Claw toe correction|S*||
Sesamoidectomy|S*||foot
Plantar plate repair|S*||toe
Plantar fibroma excision|P*||foot mass
Tarsal coalition resection|S*||
Tibialis anterior tendon repair|S*||
Flexor hallucis longus transfer|P*||FHL, Achilles
Achilles lengthening|S*||tight heel cord
Percutaneous Achilles repair|P*||heel cord
Chopart or Syme amputation|S*||foot
Partial foot or ray amputation|S*||diabetic foot
Heel ulcer debridement|P*||
Ingrown toenail surgery|S*|mac|toe
Foot mass or ganglion excision|S*|mac|
Foot irrigation and debridement|S*||infection, abscess
Calcaneus fracture percutaneous fixation|T*||heel
`,
'Ortho, trauma and tumor': `
Femur intramedullary nail|S*||IMN, femoral shaft
Femur ORIF|S*||distal femur, supracondylar
Tibia intramedullary nail|S*||IMN, tib-fib
Tibial plateau ORIF|S*||
Pilon ORIF|S*||distal tibia
Tibial shaft ORIF|S*||
Acetabular or pelvic ORIF|S*||
Sacroiliac screw fixation|S*||pelvic ring, SI
Pelvic external fixation|S||
External fixator placement|S*||ex-fix
External fixator removal|S*|lma|ex-fix
Open fracture washout|S*||I&D
Extremity irrigation and debridement|S*|lma|I&D, washout
Septic joint washout|S*||septic arthritis, arthrotomy
Fasciotomy|S*||compartment syndrome
Fasciotomy, exertional compartment syndrome|S*||chronic exertional
Fasciotomy closure or skin graft|S*|lma|
Closed fracture reduction|S*||
Nonunion repair with bone graft|S*||iliac crest
Limb lengthening or deformity correction|S*||osteotomy, Ilizarov, spatial frame
Hardware removal|S*|lma|HWR, ROH
Below-knee amputation|S*||BKA, transtibial
Above-knee amputation|S*||AKA, transfemoral
Upper extremity amputation|S*||
Amputation stump revision|S*||
Targeted muscle reinnervation|S*||TMR, neuroma
Osseointegration implant|S*||
Bone biopsy|S*||
Bone tumor resection|S*||sarcoma, endoprosthesis
Benign bone lesion curettage|S*||bone cyst, enchondroma, osteochondroma
Soft tissue sarcoma resection|S*||
Pathologic fracture fixation|S*||metastasis, prophylactic nail
Retrograde femoral nail|S*||femur fracture, IMN
Antegrade femoral nail|S*||femur fracture, IMN
Distal femur ORIF|S*||broken femur, plate
Subtrochanteric femur fracture fixation|S*||
Floating knee fixation|S*||femur and tibia
Tibial nail removal|S*||hardware
Fibula ORIF|S*||
Segond or avulsion fracture fixation|S*||
Pubic symphysis plating|S||pelvis, open book
Posterior pelvic ring fixation|P||pelvis, sacrum
Sacral fracture fixation|P||
Iliac wing ORIF|T*||pelvis
Traction pin placement|S*|mac|
External fixator adjustment|S*||ex fix
Intramedullary nail exchange|S*||nonunion
Antibiotic bead or spacer placement|S*||osteomyelitis
Osteomyelitis debridement|S*||bone infection
Bone graft harvest, iliac crest|S*||ICBG
Bone transport or Ilizarov frame|S*||limb lengthening
Limb lengthening nail|S*||PRECICE
Malunion osteotomy|S*||
Compartment pressure measurement|S*||
Multiple trauma orthopedic fixation|S||polytrauma
Forequarter or shoulder disarticulation|S*||amputation
Hip disarticulation or hemipelvectomy|T*||amputation
Through-knee amputation|S*||knee disarticulation
Guillotine amputation|S*||emergency amputation, leg
Bilateral lower extremity amputation|S||
Osteoid osteoma ablation|S*||
Osteochondroma excision|S*||bone bump
Endoprosthesis, tumor|S*||megaprosthesis
Sacral tumor resection|P||chordoma, sacrectomy
Cement augmentation, metastatic lesion|S*||
Epiphyseal injury pinning|S*||growth plate
`,
'Spine': `
ACDF|S|acdf|anterior cervical discectomy and fusion
Cervical disc arthroplasty|S|acdf|disc replacement, CDA, ADR
Anterior cervical corpectomy|S|acdf|ACCF
Anterior cervical hardware removal or revision|S||
Posterior cervical fusion|P|spine|PCF, PCDF
Posterior cervical laminectomy|P||
Cervical laminoplasty|P|spine|myelopathy
Posterior cervical foraminotomy|P*||keyhole, radiculopathy
Occipitocervical fusion|P|spine|OCF, C1-C2
C1-C2 fusion|P|spine|atlantoaxial
Lumbar microdiscectomy|P*|disc|MLD, herniated disc
Lumbar laminectomy|P|disc|decompression, stenosis
Lumbar foraminotomy|P*|disc|
Endoscopic lumbar discectomy|P*||
Posterior lumbar fusion|P|spine|PSF, PLIF, PSIF
TLIF|P|spine|transforaminal lumbar interbody fusion
Minimally invasive TLIF|P|spine|MIS TLIF
ALIF|S||anterior lumbar interbody fusion
Anterior and posterior lumbar fusion|||360 fusion, ALIF PSF
Lateral lumbar interbody fusion|T*||XLIF, LLIF, DLIF, OLIF
Lumbar disc arthroplasty|S||disc replacement
Thoracic fusion|P|spine|
Thoracic laminectomy|P||
Thoracic discectomy|||
Scoliosis correction|P|spine|PSF, AIS, long fusion
Adult spinal deformity correction|P|spine|pedicle subtraction osteotomy, PSO
Vertebral body tethering|T||VBT, scoliosis
Spine fracture fixation|P|spine|burst fracture
Corpectomy, thoracic or lumbar|||
Spinal tumor resection|P|spine|intradural, extramedullary
Spinal epidural abscess drainage|P||
Spinal epidural hematoma evacuation|P||
Spinal hardware removal|P||
Revision lumbar fusion|P|spine|pseudarthrosis
Sacroiliac joint fusion|P*||SI joint
Kyphoplasty|P||vertebroplasty, compression fracture
Coccygectomy|P||
Halo placement|S||
Lumbar wound washout|P||infection
One-level ACDF|S|acdf|neck fusion, cervical disc
Multilevel ACDF|S|acdf|neck fusion, cervical disc
Revision ACDF|S|acdf|neck fusion
Anterior and posterior cervical fusion|S|acdf|neck, 360
Cervical laminectomy and fusion|P|spine|neck, myelopathy
Odontoid screw|S|ett|dens fracture
Transoral odontoidectomy|S||
Cervical epidural abscess drainage|P||
Lumbar decompression, minimally invasive|P|disc|tubular, stenosis
Lumbar decompression + interspinous device|P|disc|Coflex, stenosis
Lumbar laminectomy + fusion|P|spine|stenosis, spondylolisthesis
One-level lumbar fusion|P|spine|low back
Multilevel lumbar fusion|P|spine|low back
Robotic lumbar fusion|P|spine|low back, navigation
PLIF|P|spine|posterior interbody
OLIF|T|spine|oblique interbody
XLIF|T|spine|lateral interbody
Endoscopic TLIF|P|spine|
Revision lumbar microdiscectomy|P|disc|recurrent disc
Lumbar laminotomy|P|disc|stenosis
Synovial cyst excision, lumbar|P|disc|facet cyst
Thoracolumbar fusion|P|spine|T10 pelvis
Pelvic fixation, spine|P|spine|S2AI, iliac screw
Pedicle subtraction osteotomy|P|spine|deformity
Scoliosis correction, adolescent idiopathic|P|spine|AIS, child
Neuromuscular scoliosis correction|P|spine|cerebral palsy, Duchenne
Growing rod placement or lengthening|P|spine|MAGEC, child scoliosis
Intradural spinal tumor resection|P|spine|meningioma, schwannoma, ependymoma
Spinal metastasis decompression|P|spine|cord compression
Spinal cord detethering|P||tethered cord
Syrinx shunt|P||syringomyelia
Spinal arteriovenous fistula repair|P||dural AVF
Dural tear repair, spine|P||CSF leak
Vertebral augmentation, multilevel|P|mac|kyphoplasty, compression fracture
Sacroplasty|P|mac|sacral fracture
Pars defect repair|P|spine|spondylolysis
Epidural lipomatosis decompression|P|disc|
Cauda equina decompression|P|disc|emergency back
Spine wound washout, cervical|P||infection
Spine biopsy, open|P||
`,
'Neurosurgery': `
Craniotomy|S*||
Craniotomy for tumor|S*||glioma, meningioma, metastasis
Craniotomy for aneurysm|S*||clipping
Craniotomy for hematoma|S*||subdural, epidural, SDH, EDH
Craniotomy for AVM|S*||arteriovenous malformation
Awake craniotomy|T*||mapping
Decompressive craniectomy|S*||
Cranioplasty|S*||
Burr hole evacuation|S*||chronic subdural, SDH
Posterior fossa craniotomy|P||suboccipital, cerebellar
Retrosigmoid craniotomy, acoustic neuroma|T*||vestibular schwannoma
Microvascular decompression|T*||MVD, trigeminal neuralgia, hemifacial spasm
Chiari decompression|P||
Transsphenoidal pituitary surgery|S||TSS, pituitary adenoma, endoscopic endonasal
Endoscopic skull base surgery|S||endonasal
CSF leak repair|S||
Stereotactic biopsy|S*||brain biopsy
Laser interstitial thermal therapy|S*||LITT
Epilepsy surgery, temporal lobectomy|S*||
Stereo-EEG electrode placement|S||SEEG
Subdural grid placement|S*||epilepsy monitoring
Vagus nerve stimulator|S||VNS
Deep brain stimulator|S*||DBS, Parkinson
Deep brain stimulator generator change|S*||DBS battery, IPG
Focused ultrasound thalamotomy|S*||tremor, HIFU
VP shunt|S*||ventriculoperitoneal, hydrocephalus
Shunt revision|S*||VP shunt
Endoscopic third ventriculostomy|S||ETV
External ventricular drain|S*||EVD
Lumboperitoneal shunt|T||LP shunt, pseudotumor
Lumbar drain placement|T||
Extracranial-intracranial bypass|S*||EC-IC, moyamoya
Tethered cord release|P||
Myelomeningocele repair|P||spina bifida
Selective dorsal rhizotomy|P||spasticity
Peripheral nerve repair|S*||
Brachial plexus exploration|S*||
Peripheral nerve tumor excision|S*||schwannoma
Ulnar or peroneal nerve decompression|S*||
Trigeminal rhizotomy|S*||glycerol, balloon compression
Gamma Knife frame placement|S||radiosurgery
Craniotomy, frontal|S||brain
Craniotomy, temporal|S||brain
Craniotomy, meningioma|S||brain tumor
Craniotomy, glioma|S||brain tumor, glioblastoma, GBM
Craniotomy, metastasis|S||brain tumor
Craniotomy, subdural hematoma|S||SDH, brain bleed
Craniotomy, epidural hematoma|S||EDH, brain bleed
Craniotomy, intracerebral hemorrhage|S||ICH, brain bleed
Craniotomy, abscess|S||brain abscess
Craniotomy, cavernoma|S||cavernous malformation
Craniotomy, depressed skull fracture|S||elevation
Craniotomy, foreign body or gunshot|S||penetrating
Craniotomy, redo or wound washout|S||infection
Craniotomy, colloid cyst or ventricular tumor|S||
Pediatric craniotomy for tumor|S||child brain tumor
Suboccipital craniotomy, cerebellar stroke|P||posterior fossa
Endoscopic hematoma evacuation|S||minimally invasive ICH
Subdural drain, bedside or OR|S||SDH
Bilateral burr holes|S||chronic subdural
Skull lesion excision|S||calvarial mass
Bone flap replacement|S||cranioplasty
Pituitary tumor resection|S|ett|adenoma, transsphenoidal, acromegaly, Cushing
Craniopharyngioma resection|S||
Orbital or skull base tumor resection|S||
Encephalocele repair|S||
Arachnoid cyst fenestration|S||
Corpus callosotomy or hemispherectomy|S||epilepsy
Responsive neurostimulator|S||RNS, NeuroPace, epilepsy
Intracranial pressure monitor|S||ICP, bolt
Ventriculoatrial or ventriculopleural shunt|S||hydrocephalus
Ommaya reservoir|S||
Shunt externalization or removal|S||infected shunt
Baclofen pump placement|T||spasticity, intrathecal
Baclofen pump replacement or revision|S||spasticity
Percutaneous rhizotomy, trigeminal|S|mac|facial pain, balloon
Occipital nerve decompression|P||
Nerve sheath tumor excision|S||schwannoma, neurofibroma
Carpal tunnel release, neurosurgery|S*|mac|
Sciatic or lower extremity nerve exploration|P*||
Moyamoya bypass|S||EDAS, STA-MCA
Dural arteriovenous fistula surgery|S||
MRI-guided focused ultrasound|S|mac|tremor
`,
'ENT, head and neck': `
Tonsillectomy + adenoidectomy|S|tonsil|T&A
Tonsillectomy, adult|S|ett|
Adenoidectomy|S|tonsil|
Peritonsillar abscess drainage|S*||PTA
Post-tonsillectomy bleed|S||tonsil hemorrhage
Myringotomy + tubes|S||BMT, PE tubes, ear tubes, tympanostomy
Tympanoplasty|S*|ett|eardrum, TM perforation
Mastoidectomy|S*|ett|cholesteatoma, tympanomastoidectomy
Ossicular chain reconstruction|S*|ett|OCR
Stapedectomy|S*||otosclerosis, stapedotomy
Cochlear implant|S*|ett|
Bone-anchored hearing implant|S*||BAHA, Osia
Ear canal exostosis or canaloplasty|S*|ett|surfer's ear
Endolymphatic sac surgery|S*||Meniere
Septoplasty|S|face|deviated septum
Turbinate reduction|S|face|
Septoplasty + turbinate reduction|S|face|SMR
Septorhinoplasty|S|face|nose
Nasal valve repair|S|face|
Sinus surgery (FESS)|S|face|functional endoscopic sinus surgery, polyps
Balloon sinuplasty|S|face|
Nasal fracture reduction|S||closed reduction, CNR
Epistaxis control|S||SPA ligation, nosebleed
Septal perforation repair|S|face|
Choanal atresia repair|S||
Nasal mass excision|S*|face|papilloma
Thyroid lobectomy|S*|thyroid|hemithyroidectomy, thyroid nodule
Total thyroidectomy|S|thyroid|thyroid cancer, goiter, Graves
Completion thyroidectomy|S*|thyroid|
Thyroidectomy + neck dissection|S*|thyroid|
Parathyroidectomy|S|thyroid|hyperparathyroidism, adenoma
Neck dissection|S*||cervical lymphadenectomy
Cervical lymph node biopsy|S*||neck mass
Parotidectomy|S*||parotid, facial nerve
Submandibular gland excision|S*||salivary
Sialendoscopy|S*||salivary stone
Sublingual gland or ranula excision|S*||
Thyroglossal duct cyst excision|S||Sistrunk
Branchial cleft cyst excision|S*||
Neck mass excision|S*||
Deep neck abscess drainage|S*||retropharyngeal, Ludwig
Direct laryngoscopy + injection|S|cords|vocal cord injection, medialization
Direct laryngoscopy + biopsy|S|cords|DL, DLB
Panendoscopy|S|cords|triple endoscopy, quad scope
Microlaryngoscopy + lesion excision|S|cords|MDL, polyp, nodule, cyst
Microlaryngoscopy, laser|S||CO2, papilloma, RRP
Laryngoplasty|S*|cords|thyroplasty, medialization
Airway dilation, subglottic stenosis|S||tracheal stenosis, balloon
Laryngotracheal reconstruction|S||LTR, cricotracheal resection
Supraglottoplasty|S||laryngomalacia
Rigid bronchoscopy|S||
Airway foreign body removal|S||aspiration
Tracheostomy|S||trach
Tracheostomy revision or closure|S||trach, tracheocutaneous fistula
Laryngectomy|S||total laryngectomy, larynx cancer
Transoral robotic surgery|S||TORS, base of tongue
Glossectomy|S||tongue cancer
Oral cavity cancer resection|S||composite resection
Maxillectomy|S*||
Lip lesion excision|S||
Head and neck free flap|S||ALT, fibula, radial forearm
UPPP|S||uvulopalatopharyngoplasty, sleep surgery
Expansion sphincter pharyngoplasty|S||sleep surgery, OSA
Lingual tonsillectomy|S||base of tongue
Hypoglossal nerve stimulator|S*||Inspire, OSA
Drug-induced sleep endoscopy|S||DISE
Zenker diverticulum repair|S||
Esophagoscopy + dilation|S||
Cricopharyngeal myotomy|S||
Frenulectomy|S||tongue tie, frenotomy
Preauricular cyst or pit excision|S*||
Auricular hematoma drainage|S*||cauliflower ear
Temporal bone resection|S*||
Facial nerve decompression|S*||
Adenoidectomy + ear tubes|S||child, PE tubes
Tonsillectomy + adenoidectomy + ear tubes|S|tonsil|child, PE tubes
Intracapsular tonsillectomy|S|tonsil|partial
Tonsil biopsy|S||
Myringotomy tube removal or patch|S||PE tube, myringoplasty
Ear exam under anesthesia|S||EUA, cerumen, child
Ear foreign body removal|S||child
Tympanomastoidectomy|S*||cholesteatoma, ear
Cochlear implant, bilateral|S||hearing
Middle ear exploration|S*||
Labyrinthectomy|S*||vertigo
Superior canal dehiscence repair|S*||
Acoustic neuroma resection, translabyrinthine|S*||vestibular schwannoma
Ear keloid or lesion excision|S*|mac|
Auriculectomy|S*||ear cancer
Microtia repair|S*||ear reconstruction
Septoplasty + sinus surgery|S|face|FESS, nose
Revision sinus surgery|S|face|FESS, polyps
Nasal polypectomy|S|face|nose
Maxillary antrostomy|S*|face|sinus
Frontal sinusotomy|S*|face|sinus
Turbinoplasty|S|face|nose
Rhinoplasty, functional|S|face|nose
Closed nasal reduction|S||broken nose
Nasal cautery|S||nosebleed
Sphenopalatine artery ligation|S||nosebleed, epistaxis
Nasal foreign body removal|S||child
Nasopharyngeal biopsy or mass excision|S||angiofibroma
Vidian or posterior nasal nerve ablation|S|face|rhinitis
Robotic or transoral thyroidectomy|S|thyroid|
Substernal goiter resection|S|thyroid|large thyroid
Thyroid isthmusectomy|S|thyroid|
Parathyroidectomy, re-operative|S|thyroid|
Minimally invasive parathyroidectomy|S|thyroid|adenoma, hyperparathyroidism
Total parathyroidectomy + autotransplant|S|thyroid|renal
Superficial parotidectomy|S*||facial nerve monitoring
Total parotidectomy|S*||
Parapharyngeal space tumor excision|S*||
Selective neck dissection|S*||nodes
Bilateral neck dissection|S||nodes
Neck abscess, retropharyngeal|S||airway, infection
Ludwig angina drainage|S||airway, floor of mouth
Lip repair or wedge excision|S||
Tongue lesion biopsy|S||
Partial glossectomy|S||tongue cancer
Floor of mouth resection|S||
Composite resection, mandible|S||commando, oral cancer
Palate lesion or mass excision|S||
Uvulectomy|S||
Tongue base reduction|S||sleep apnea
Hyoid suspension|S||sleep apnea
Vocal cord injection|S|cords|paralysis, augmentation
Vocal cord biopsy|S|cords|leukoplakia
Vocal cord medialization thyroplasty|S|mac|awake, voice
Vocal cord polyp or nodule excision|S|cords|microlaryngoscopy
Laryngeal papilloma excision|S|cords|RRP, laser
Vocal cord Botox injection|S||spasmodic dysphonia
Arytenoid adduction or cordotomy|S||vocal cord paralysis
Laryngeal cleft repair|S||child
Laryngomalacia surgery|S||stridor, infant
Flexible laryngoscopy, awake|I|mac|
Laryngeal fracture repair|S||
Awake tracheostomy|S||airway obstruction
Tracheocutaneous fistula closure|S||
Tracheal stent placement|S||
Tracheal granuloma excision|S||
Tracheoesophageal puncture|S||voice prosthesis
Pharyngectomy|S||
Pharyngocutaneous fistula repair|S||
Total laryngectomy + neck dissection|S||
Salivary stone removal|S||
Drooling surgery, salivary duct ligation|S||sialorrhea
Hypoglossal nerve stimulator revision|S||Inspire
Dermoid cyst excision, face or neck|S||child
Lymphatic malformation excision, neck|S||cystic hygroma
Facial nerve repair or graft|S||
Scalp or facial skin cancer excision|S|mac|melanoma, squamous
Temporal bone fracture repair|S||
`,
'Oral, maxillofacial and dental': `
Dental extractions|S|oral|teeth, full mouth
Third molar extraction|S|oral|wisdom teeth
Dental rehabilitation|S|oral|full mouth rehab, restorations, caries
Dental implants|S||
Alveoloplasty|S|oral|
Bone graft to jaw|S|oral|alveolar ridge, sinus lift
Apicoectomy|S|oral|root canal
Jaw cyst or tumor excision|S|oral|ameloblastoma, OKC
Mandibulectomy|S*||
Orthognathic surgery|S|oral|jaw surgery
Le Fort I osteotomy|S|oral|maxillary advancement
Bilateral sagittal split osteotomy|S|oral|BSSO, mandible
Le Fort I + BSSO|S|oral|double jaw, bimaxillary
Genioplasty|S|oral|chin
Maxillomandibular advancement|S|oral|MMA, sleep apnea
Rapid palatal expansion, surgical|S|oral|SARPE
Mandible ORIF|S|oral|jaw fracture, angle, parasymphysis
Maxillomandibular fixation|S|oral|MMF, wired jaw, arch bars
Arch bar removal|S|mac|
Zygoma or midface ORIF|S*|oral|ZMC, tripod fracture
Orbital or zygoma ORIF|S*||ZMC, orbital floor
Le Fort fracture repair|S||midface
Frontal sinus fracture repair|S||
TMJ arthroscopy or replacement|S*||temporomandibular
TMJ arthrocentesis|S*||
TMJ joint replacement|S*||
Odontogenic infection drainage|S||dental abscess, Ludwig, submandibular space
Oral lesion biopsy|S||
Facial laceration repair|S||
Alveolar cleft bone graft|S*||
Single tooth extraction|S|oral|dental, tooth
Full mouth extraction|S|oral|dental, teeth
Impacted canine exposure|S|oral|dental, tooth
Dental restorations, child|S|oral|cavities, crowns
Dental restorations, special needs adult|S|oral|cavities
Dental abscess drainage|S|oral|tooth infection
Root canal under anesthesia|S|oral|
Gingival graft or gingivectomy|S|oral|gums
Sinus lift|S|oral|dental implant
Torus removal|S|oral|mandibular tori, palatal
Mandible fracture, closed treatment|S|oral|MMF, broken jaw
Mandibular condyle ORIF|S|oral|broken jaw
Mandible hardware removal|S|oral|plate
Mandibular reconstruction|S|oral|plate, fibula
Osteoradionecrosis debridement, jaw|S|oral|ORN
Osteonecrosis debridement, jaw|S|oral|MRONJ
Bimaxillary osteotomy|S|oral|double jaw surgery
Maxillary advancement|S|oral|upper jaw
Mandibular setback or advancement|S|oral|lower jaw
Mandibular distraction|S|oral|Pierre Robin
Zygomatic arch reduction|S||cheekbone
Naso-orbito-ethmoid fracture repair|S||NOE
Palate fracture repair|S|oral|
TMJ dislocation reduction|S||jaw
TMJ arthroplasty or diskectomy|S||jaw joint
Coronoidectomy|S||trismus
Oral mucocele or frenum excision|S||
Salivary gland stone, transoral|S||
Oroantral fistula closure|S|oral|sinus
Oral cancer biopsy under anesthesia|S||
`,
'Ophthalmology': `
Cataract|S*|mac|phaco, phacoemulsification, IOL, lens
Cataract + glaucoma stent|S*|mac|MIGS, iStent
Intraocular lens exchange|S*|mac|IOL
YAG or laser procedure under anesthesia|S*||
Vitrectomy|S*||PPV, pars plana
Retinal detachment repair|S*||scleral buckle, RD
Macular hole or membrane repair|S*||epiretinal membrane, ERM
Silicone oil removal|S*||
Glaucoma surgery|S*||trabeculectomy, tube shunt
Trabeculectomy|S*||glaucoma
Glaucoma tube shunt|S*||Ahmed, Baerveldt
Goniotomy|S*||congenital glaucoma
Cyclophotocoagulation|S*||CPC, glaucoma
Corneal transplant|S*||PKP, penetrating keratoplasty
Endothelial keratoplasty|S*||DMEK, DSAEK
Corneal cross-linking|S*||keratoconus
Pterygium excision|S*|mac|
Open globe repair|S*||ruptured globe, eye trauma
Intraocular foreign body removal|S*||
Strabismus repair|S*||eye muscle, squint
Ptosis repair|S*||eyelid
Blepharoplasty|S||eyelid
Entropion or ectropion repair|S*|mac|eyelid
Eyelid lesion excision and reconstruction|S*||Mohs reconstruction
Eyelid laceration repair|S*||canalicular
Chalazion excision|S*||
Nasolacrimal duct probing|S*||tear duct
Dacryocystorhinostomy|S*||DCR, tear duct
Orbital floor fracture repair|S*||blowout
Orbital decompression|S*||thyroid eye disease
Orbitotomy|S*||orbital mass
Enucleation|S*||eye removal
Evisceration of eye|S*||
Eye exam under anesthesia|S||EUA
Retinoblastoma treatment|S*||
Retinopathy of prematurity laser|S||ROP
Complex cataract|S*|mac|Malyugin, small pupil
Cataract, general anesthesia|S*||child, special needs
Pediatric cataract|S*||child, lensectomy
Femtosecond laser cataract|S*|mac|
Secondary intraocular lens|S*|mac|sutured IOL
Anterior vitrectomy|S*|mac|
Vitrectomy + membrane peel|S*|mac|epiretinal membrane, ERM
Vitrectomy + endolaser, diabetic|S*|mac|hemorrhage
Vitrectomy, retained lens|S*|mac|
Scleral buckle|S*||retina
Pneumatic retinopexy|S*|mac|retina
Endophthalmitis tap or vitrectomy|S*||eye infection
Intravitreal injection under anesthesia|S*||
Minimally invasive glaucoma surgery|S*|mac|MIGS, iStent, Hydrus
Glaucoma tube revision|S*|mac|
Xen or gel stent|S*|mac|glaucoma
Penetrating keratoplasty|S*||PKP, cornea
DMEK or DSAEK|S*|mac|cornea
Deep anterior lamellar keratoplasty|S*||DALK
Corneal laceration repair|S*||open globe
Corneal biopsy or debridement|S*|mac|
Conjunctival lesion excision|S*|mac|
Amniotic membrane graft|S*|mac|
Limbal stem cell transplant|S*||
Bilateral strabismus repair|S||crossed eyes, eye muscle
Adjustable suture strabismus surgery|S*||
Nystagmus surgery|S||
Bilateral blepharoplasty|S|mac|eyelid
Upper eyelid ptosis repair|S*|mac|droopy
Frontalis sling|S*||ptosis, child
Canthoplasty|S*|mac|eyelid
Tarsorrhaphy|S*|mac|eyelid
Eyelid tumor excision, Mohs repair|S*|mac|
Temporary eyelid weight, gold|S*|mac|facial palsy
Canalicular laceration repair|S*||tear duct
Lacrimal stent placement|S*||tear duct
Orbital abscess drainage|S*||
Orbital implant exchange|S*||
Orbital tumor excision|S*||
Optic nerve sheath fenestration|S*||pseudotumor
Exenteration of the orbit|S*||
Refractive surgery, ICL|S*|mac|implantable lens, LASIK, PRK
`,
'Plastic surgery': `
Breast reduction|S|ett|reduction mammoplasty, macromastia
Breast augmentation|S|ett|implants
Mastopexy|S|ett|breast lift
Breast reconstruction|S*|ett|
Tissue expander placement|S*|ett|breast reconstruction
Implant exchange|S*|ett|tissue expander exchange
Breast implant removal|S|ett|explant, capsulectomy
Latissimus flap breast reconstruction|T*|adm|
DIEP flap|S*||free flap, breast reconstruction, microvascular
TRAM flap|S*||breast reconstruction
Nipple reconstruction|S*|mac|
Abdominoplasty|S|ett|tummy tuck
Panniculectomy|S|ett|
Liposuction|S|ett|
Body lift|S|adm|belt lipectomy
Brachioplasty|S||arm lift
Thighplasty|S||thigh lift
Facelift|S|face|rhytidectomy
Neck lift|S|face|platysmaplasty
Brow lift / blepharoplasty|S|face|eyelid
Rhinoplasty|S|face|nose
Facial fat grafting|S|face|fat transfer
Facial implant or filler revision|S|face|
Otoplasty|S||prominent ears
Facial feminization surgery|S||
Facial reanimation|S*||facial nerve palsy
Forehead flap reconstruction|S||nasal reconstruction, Mohs
Mohs defect closure|S||skin cancer
Cleft lip repair|S*||cheiloplasty
Cleft palate repair|S||palatoplasty
Pharyngoplasty for velopharyngeal insufficiency|S||VPI, pharyngeal flap
Skin graft|S|lma|STSG, FTSG, split-thickness
Local tissue rearrangement|S|lma|adjacent tissue transfer
Free flap reconstruction|S||ALT, microvascular
Pedicled flap reconstruction|||muscle flap
Pressure ulcer flap closure|P||decubitus
Scar revision|S|lma|keloid
Keloid excision|S|lma|
Soft tissue excision|S|lma|mass, cyst, lipoma
Laser scar treatment|S||burn scar
Nerve transfer|S*||
Lymphovenous bypass|S*||lymphedema
Chest masculinization|S|ett|top surgery
Vaginoplasty|L||
Phalloplasty|L||
Hair or scalp reconstruction|S||
Tattoo or foreign body removal|S|lma|shrapnel, retained fragment
Bilateral breast augmentation|S||implants
Bilateral mastopexy|S||breast lift
Augmentation mastopexy|S||breast lift, implants
Breast implant exchange|S*||
Capsulectomy|S*||capsular contracture
Breast reconstruction revision|S*||
Fat grafting, breast|S||lipofilling
Direct to implant reconstruction|S*||mastectomy
Bilateral DIEP flap|S||breast reconstruction, free flap
Profunda or gluteal perforator flap|S*||PAP, GAP
Free flap take-back|S||flap ischemia
Mommy makeover|S||abdominoplasty, breast
Mini abdominoplasty|S||tummy tuck
Abdominoplasty + liposuction|S||tummy tuck
Buttock augmentation|P||BBL, fat transfer
Buttock lift|P||
Calf or pectoral implant|S||
Arm lift, bilateral|S||brachioplasty
Upper blepharoplasty|S|mac|eyelid
Lower blepharoplasty|S||eyelid
Chin implant|S||genioplasty
Buccal fat removal|S||
Lip augmentation or lift|S|mac|
Earlobe repair|S*|mac|
Nose reconstruction|S||
Ear reconstruction|S*||
Scalp flap or tissue expander|S||
Scalp mass or cyst excision|S|mac|pilar cyst
Congenital nevus excision|S||child, mole
Hemangioma excision|S||child, birthmark
Syndactyly or toe web release|S*||
Radial forearm free flap|S*||
Anterolateral thigh free flap|S*||ALT
Fibula free flap|S*||
Gracilis free flap|S*||
Latissimus free flap|T*||
Groin or cross-leg flap|S*||
Muscle flap, sternal wound|S||pectoralis
Muscle flap, leg wound|S*||gastrocnemius, soleus
Split-thickness skin graft|S*||STSG
Full-thickness skin graft|S*||FTSG
Skin substitute placement|S*||Integra
Tissue expander removal|S||
Hidradenitis reconstruction|S||
Lymphedema surgery|S*||lymph node transfer, debulking
Migraine surgery|S||nerve decompression
Neuroma excision|S*||
Gender-affirming breast augmentation|S||
Metoidioplasty|L||
Facial scar or laceration revision|S|mac|
Hair transplant|S|mac|
Umbilicoplasty|S|mac|belly button
`,
'Cardiac surgery': `
CABG|S||coronary artery bypass
Off-pump CABG|S||OPCAB
CABG + valve|S||
Valve repair or replacement|S||
Aortic valve replacement|S||AVR
Mitral valve repair|S||MVR
Mitral valve replacement|S||MVR
Minimally invasive mitral valve surgery|S||robotic mitral, mini-thoracotomy
Tricuspid valve repair|S||
Double or triple valve surgery|S||endocarditis
Aortic root replacement|S||Bentall, David
Ascending aorta or arch repair|S||aneurysm, hemiarch
Type A aortic dissection repair|S||
Maze procedure|S||AFib ablation
Septal myectomy|S||hypertrophic cardiomyopathy, HOCM
ASD or VSD closure|S||congenital
Adult congenital heart surgery|S||Fontan, Ross
Heart transplant|S||
LVAD|S||ventricular assist device, HeartMate
ECMO cannulation|S||VA, VV
ECMO decannulation|S||
Pericardiectomy|S||constrictive
Pericardial window|S||effusion, tamponade
Cardiac mass excision|S||myxoma
Mediastinal re-exploration|S||bring-back, tamponade, bleeding
Sternal wound debridement or closure|S||
Sternal wire removal|S||
Epicardial lead placement|S||
CABG, minimally invasive|S*||MIDCAB, robotic
Redo CABG|S||redo sternotomy
Emergency CABG|S||
Bioprosthetic aortic valve replacement|S||AVR
Mechanical aortic valve replacement|S||AVR
Minimally invasive aortic valve replacement|S||mini AVR, hemisternotomy
Redo valve replacement|S||redo sternotomy
Valve replacement, endocarditis|S||infected valve
Tricuspid valve replacement|S||
Pulmonary valve replacement|S||
Ross procedure|S||autograft
Valve-sparing root replacement|S||David
Bentall procedure|S||root, aorta
Total arch replacement|S||circulatory arrest
Hemiarch replacement|S||ascending aorta
Elephant trunk|S||arch
Aortic arch debranching|S||
Thoracoabdominal aneurysm repair, open|T||TAAA
Papillary muscle or ventricular rupture repair|S||post MI
Ventricular septal rupture repair|S||post MI, VSD
Left ventricular aneurysm repair|S||
Pulmonary thromboendarterectomy|S||PTE, CTEPH
Pulmonary embolectomy, surgical|S||PE
Atrial myxoma resection|S||cardiac tumor
Left atrial appendage ligation, surgical|S||AtriClip
Hybrid ablation, thoracoscopic|S||convergent, afib
LVAD exchange or explant|S||
Total artificial heart|S||
RVAD placement|S||
Heart-lung transplant|S||
Heart-kidney or heart-liver transplant|S||
Impella placement, axillary|S||
Intra-aortic balloon pump|S||IABP
Delayed sternal closure|S||chest closure
Sternal plating|S||nonunion
Coronary fistula or anomalous coronary repair|S||
`,
'Cath lab and electrophysiology': `
Cardiac catheterization|S||LHC, RHC, coronary angiogram
Percutaneous coronary intervention|S||PCI, stent
Ablation / EP study|S||electrophysiology
Atrial fibrillation ablation|S||PVI, cryoablation, pulsed field
Atrial flutter ablation|S||
SVT ablation|S||AVNRT, WPW
Ventricular tachycardia ablation|S||VT, PVC
Cardioversion|S|mac|DCCV, AFib
TEE + cardioversion|S|mac|DCCV
Transesophageal echo|S|mac|TEE
Pacemaker or ICD placement|S||AICD, PPM, CRT
Generator change|S||battery, pacemaker, ICD
Leadless pacemaker|S||Micra
Subcutaneous ICD placement|S||S-ICD
Lead extraction|S||
Loop recorder placement|S|mac|ILR
Left atrial appendage closure|S||Watchman, LAAO
TAVR|S||TAVI, aortic valve
Transcatheter mitral repair|S||MitraClip, TEER
Transcatheter tricuspid or mitral valve|S||
PFO or ASD device closure|S||
Balloon valvuloplasty|S||
Alcohol septal ablation|S||HOCM
Right heart catheterization + biopsy|S||
Mechanical support placement|S||Impella, IABP
Coronary angiogram|S|mac|heart cath
Complex PCI or atherectomy|S||coronary stent
Chronic total occlusion PCI|S||CTO
High-risk PCI with support|S||Impella
Pulsed field ablation|S|ett|afib
Cryoballoon ablation|S|ett|afib
Epicardial ablation|S|ett|VT
AV node ablation|S|mac|
Atrial tachycardia or PVC ablation|S|mac|
EP study, diagnostic|S|mac|
Biventricular pacemaker or ICD|S|mac|CRT
Dual chamber pacemaker|S|mac|
Temporary pacemaker|S|mac|
Lead revision|S|mac|
Device pocket revision|S|mac|infection, hematoma
ICD testing|S|mac|DFT, defibrillation
Loop recorder removal|S|mac|
TAVR, transfemoral|S|mac|aortic valve
TAVR, alternative access|S|ett|subclavian, transcaval
Valve-in-valve TAVR|S|mac|
Transcatheter pulmonary valve|S|ett|Melody
MitraClip|S|ett|edge to edge
TriClip or tricuspid valve, transcatheter|S|ett|
Watchman device|S|ett|LAA, appendage
Paravalvular leak closure|S|ett|
Aortic balloon valvuloplasty|S|mac|BAV
Pulmonary artery pressure sensor|S|mac|CardioMEMS
Pericardiocentesis|S|mac|tamponade
Pediatric cardiac catheterization|S||child, congenital
Renal denervation|S|mac|
`,
'Thoracic': `
VATS|T*||thoracoscopy
VATS lobectomy|T*||lung cancer
VATS wedge resection|T*||nodule, lung biopsy
VATS segmentectomy|T*||
VATS decortication|T*||empyema
VATS pleurodesis|T*||talc, pneumothorax, effusion
VATS blebectomy|T*||pneumothorax
Robotic lobectomy|T*||RATS, lung cancer
Robotic segmentectomy or wedge|T*||RATS
Thoracotomy|T*||
Open lobectomy|T*||lung cancer
Pneumonectomy|T*||
Sleeve lobectomy|T*||
Lung volume reduction surgery|T*||LVRS, emphysema
Lung transplant|S||
Bronchoscopy / EBUS|S||endobronchial ultrasound, biopsy
Robotic or navigational bronchoscopy|S||Ion, Monarch, nodule
Bronchoscopy + stent or dilation|S||airway stent
Whole lung lavage|S||PAP
Mediastinoscopy|S||
Thymectomy|S||myasthenia gravis, thymoma
Mediastinal mass resection|S||
Esophagectomy|S||Ivor Lewis, McKeown, transhiatal
Robotic esophagectomy|||Ivor Lewis
Esophageal perforation repair|T||
Tracheal resection|S||
Chest wall resection|T*||
Pectus repair|S||Nuss, Ravitch
First rib resection|T*||thoracic outlet, TOS
Diaphragm plication or repair|T*||hemidiaphragm paralysis
Sympathectomy, thoracoscopic|S||hyperhidrosis, ETS
Thoracic duct ligation|T||chylothorax
Tunneled pleural catheter|S*||PleurX
Chest wall hardware or sternal repair|S||nonunion
VATS lung biopsy|T*|ett|wedge
VATS pericardial window|T*|ett|
VATS thymectomy|T*|ett|myasthenia
VATS mediastinal mass resection|T*|ett|
VATS esophageal leiomyoma resection|T*|ett|
VATS empyema drainage|T*|ett|washout
VATS bilobectomy|T*|ett|lung cancer
VATS bullectomy|T*|ett|pneumothorax
VATS sympathectomy|S|ett|sweating, hyperhidrosis
VATS re-exploration, bleeding|T*|ett|
Robotic thymectomy|S|ett|myasthenia
Robotic mediastinal mass resection|S|ett|
Open decortication|T*|ett|empyema
Open wedge or segmentectomy|T*|ett|
Extrapleural pneumonectomy|T*|ett|mesothelioma
Pleurectomy and decortication|T*|ett|mesothelioma
Bronchopleural fistula repair|T*|ett|
Eloesser flap or thoracostomy window|T*|ett|empyema
Clagett procedure|T*|ett|
Pancoast tumor resection|T*|ett|
Tracheoplasty or tracheopexy|T|ett|tracheomalacia
Tracheal stent, rigid bronchoscopy|S||
Flexible bronchoscopy|S|mac|BAL, lavage
Bronchoscopic valve placement|S|ett|lung volume reduction, Zephyr
Bronchial thermoplasty|S||asthma
Bronchoscopy for hemoptysis|S||bleeding
Bronchoscopy + cryobiopsy|S|ett|
Transbronchial biopsy|S|ett|lung nodule
Endobronchial tumor debulking|S||laser, cautery
Medical pleuroscopy|T*|mac|thoracoscopy
Bilateral lung transplant|S||
Single lung transplant|T*||
Ex vivo lung perfusion standby|S||
Ivor Lewis esophagectomy|S|ett|esophageal cancer
Transhiatal esophagectomy|S|ett|esophageal cancer
McKeown esophagectomy|S|ett|three hole
Esophageal diverticulectomy|T|ett|
Esophageal reconstruction, colon interposition|S|ett|
Nuss procedure|S|ett|pectus excavatum
Ravitch procedure|S|ett|pectus
Nuss bar removal|S|ett|pectus
Rib resection or biopsy|T*|ett|
Lung hernia repair|T*|ett|
Sternal tumor resection|S|ett|
`,
'Vascular': `
Carotid endarterectomy|S*||CEA
Transcarotid artery revascularization|S*||TCAR
Carotid stent|S*||CAS
Carotid-subclavian bypass|S*||
Carotid body tumor excision|S*||
EVAR|S||endovascular aneurysm repair, AAA
Fenestrated EVAR|S||FEVAR
TEVAR|S||thoracic endovascular aortic repair
Open AAA repair|S||aneurysm
Ruptured AAA repair|S||
Aortobifemoral bypass|S||ABF
Axillofemoral bypass|S*||
Femoral-femoral bypass|S||
Femoral-popliteal bypass|S*||fem-pop
Femoral-tibial bypass|S*||distal bypass
Popliteal aneurysm repair|S*||
Femoral endarterectomy|S*||
Peripheral angiogram|S*||angioplasty, stent, PAD, atherectomy
Extremity thrombectomy|S*||embolectomy, acute limb ischemia
Mesenteric bypass or revascularization|S||SMA
Renal artery bypass or stent|S*||
Median arcuate ligament release|S||MALS
AV fistula|S*||AVF, dialysis access
AV graft|S*||AVG, dialysis access
AV fistula revision or thrombectomy|S*||dialysis access, declot
Basilic vein transposition|S*||BVT
Fistulagram|S*|mac|dialysis access
Tunneled dialysis catheter|S*||permcath, HD catheter
Vein ablation|S*||varicose, EVLT, RFA
Varicose vein phlebectomy|S*||stripping
IVC filter placement or removal|S|mac|
Iliac vein stent|S*||May-Thurner
Venous thrombectomy|||DVT
Pseudoaneurysm repair|S*||groin
Vascular malformation excision|S*||hemangioma
Scalenectomy, thoracic outlet|S*||TOS
Carotid endarterectomy, awake|S*||CEA, regional
Carotid endarterectomy, redo|S*||CEA
Vertebral artery surgery|S*||
Subclavian artery stent or bypass|S*||
Brachiocephalic or arch vessel bypass|S||
Upper extremity bypass|S*||
Brachial artery embolectomy|S*||arm clot
Femoral embolectomy|S*||leg clot, cold leg, acute limb ischemia
Lower extremity bypass revision|S*||graft
Femoral to peroneal bypass|S*||leg bypass
Popliteal to tibial bypass|S*||leg bypass
Iliac artery stent|S*|mac|claudication
Iliofemoral bypass|S*||
Iliac aneurysm repair|S*||
Hybrid femoral endarterectomy + iliac stent|S*||
Lower extremity angiogram + stent|S*|mac|PAD, claudication, balloon
Lower extremity atherectomy|S*|mac|PAD
Angiogram, upper extremity|S*|mac|
Diagnostic aortogram|S|mac|
Endovascular ruptured AAA repair|S||REVAR, EVAR
EVAR, endoleak repair|S|mac|
EVAR explant|S||
Aortic graft infection surgery|S||
Aortoenteric fistula repair|S||
Juxtarenal AAA repair, open|S||
Aortic endarterectomy|S||
Type B dissection TEVAR|S||
Splenic or visceral aneurysm repair|S||
Superior mesenteric artery embolectomy|S||SMA, dead bowel
Mesenteric angiogram + stent|S|mac|
Renal artery aneurysm repair|S*||
Arm AV fistula, brachiocephalic|S*|mac|dialysis access
Wrist AV fistula, radiocephalic|S*|mac|dialysis access
AV fistula superficialization|S*||dialysis access
AV fistula ligation|S*|mac|steal, dialysis access
AV access banding or steal surgery|S*|mac|DRIL
AV graft thrombectomy|S*|mac|declot, dialysis access
AV graft excision|S*||infected
Dialysis catheter removal or exchange|S|mac|permcath
Leg vein ligation and stripping|S*||varicose
Endovenous laser or radiofrequency ablation|S*|mac|varicose
Sclerotherapy|S*|mac|varicose
IVC thrombectomy or stent|S||
IVC filter removal, complex|S||
Pulmonary embolism thrombolysis, catheter|S|mac|PE
Cervical rib resection|S*||thoracic outlet
Popliteal entrapment release|P*||
Femoral pseudoaneurysm repair|S*||
Groin exploration or washout|S*||infection, hematoma
Groin lymphocele repair|S*||
Limb revascularization, trauma|S*||
Hepatorenal or splenorenal bypass|S||
Vascular ring division|T||child, arch
Hypogastric artery embolization|S|mac|
`,
'Pediatric surgery': `
Pediatric inguinal hernia repair|S*||herniotomy, hydrocele
Pediatric umbilical hernia repair|S||
Pediatric laparoscopic appendectomy|S||lap appy
Pyloromyotomy|S||pyloric stenosis
Pediatric gastrostomy tube|S||G-tube
Pediatric fundoplication|S||Nissen
Pediatric orchiopexy|S*||undescended testis
Pediatric circumcision|S||
Pediatric central line or port|S*||Broviac
Congenital diaphragmatic hernia repair|S*||CDH
Tracheoesophageal fistula repair|G||TEF, esophageal atresia
Gastroschisis or omphalocele repair|S||
Malrotation surgery|S||Ladd, volvulus
Intussusception reduction|S||
Necrotizing enterocolitis surgery|S||NEC
Hirschsprung pull-through|L||Soave, Swenson
Anorectal malformation repair|P||PSARP, imperforate anus
Kasai procedure|S||biliary atresia
Pediatric cholecystectomy|S||choledochal cyst
Wilms tumor resection|S*||nephrectomy
Neuroblastoma resection|S||
Sacrococcygeal teratoma resection|P||
PDA ligation|T||patent ductus
Pediatric congenital heart surgery|S||tetralogy, Norwood, Glenn
Pediatric tracheostomy|S||
Pediatric ureteral reimplant|S*||reflux
Pediatric pyeloplasty|T*||UPJ
Clubfoot release or tenotomy|S*||
Supracondylar humerus pinning|S*||CRPP, elbow fracture
Pediatric forearm fracture reduction|S*||
Slipped capital femoral epiphysis pinning|S*||SCFE
Developmental hip dysplasia surgery|S*||DDH, spica cast
Pediatric femur fracture fixation|S*||flexible nails, spica
Epiphysiodesis or guided growth|S*||eight plate
Tendon lengthening, cerebral palsy|S*||
Craniosynostosis repair|S||cranial vault
Pediatric MRI under anesthesia|S||
Pediatric foreign body removal, esophagus|S||coin
Pediatric burn dressing change|S||
Pediatric bilateral inguinal hernia repair|S||child, groin, hydrocele
Pediatric laparoscopic inguinal hernia repair|S||child, groin
Pediatric hydrocelectomy|S*||child
Pediatric epigastric hernia repair|S||child
Pediatric laparoscopic splenectomy|S||sickle cell, spherocytosis
Pediatric bowel resection|S||child
Pediatric ostomy creation or closure|S||child, colostomy
Pediatric perirectal abscess drainage|L||child
Pediatric abscess drainage|S||child
Pediatric lymph node biopsy|S||child
Pediatric thyroidectomy|S||child
Pediatric mass or cyst excision|S||child, dermoid
Pediatric thyroglossal or branchial cyst excision|S||child, neck
Pediatric pectus repair|S||Nuss, child
Pediatric VATS or thoracotomy|T||child, empyema
Congenital lung lesion resection|T||CPAM, sequestration, infant
Esophageal atresia repair|T||TEF, newborn
Esophageal dilation, child|S||stricture
Duodenal atresia repair|S||newborn
Intestinal atresia repair|S||newborn, jejunal
Meconium ileus surgery|S||newborn
Imperforate anus repair|P||PSARP, newborn
Colostomy, newborn|S||
Omphalocele silo or closure|S||newborn
Choledochal cyst excision|S||child, bile duct
Biliary atresia surgery|S||Kasai, infant
Pediatric liver resection|S||hepatoblastoma, child
Pediatric nephrectomy|S*||child, kidney
Pediatric ECMO cannulation|S||infant, neonate
Pediatric Broviac placement|S||child, central line
Pediatric G tube change|S||child
Pediatric endoscopy|S||child, EGD, colonoscopy
Pediatric bronchoscopy|S||child, foreign body
Pediatric tonsillectomy|S|tonsil|child, T&A
Pediatric ear tubes|S||child, PE tubes
Pediatric strabismus repair|S||child, eye muscle
Pediatric eye exam under anesthesia|S||child, EUA
Pediatric dental rehabilitation|S||child, cavities
Pediatric CT under anesthesia|S||child, scan
Pediatric laceration repair|S||child, cut
Pediatric fracture reduction and casting|S*||child, broken arm
Pediatric elbow fracture fixation|S*||child, lateral condyle
Pediatric hip spica cast|S||child, DDH
Pediatric osteotomy|S*||child, hip
Pediatric scoliosis surgery|P|spine|child
Pediatric shunt placement or revision|S||child, hydrocephalus
Pediatric hypospadias repair|S||child
Pediatric cleft lip or palate repair|S||child, infant
Tongue tie release|S||frenotomy, infant
Vascular access, neonate|S||PICC, newborn
Myelomeningocele closure, newborn|P||spina bifida
Congenital heart repair, tetralogy of Fallot|S||child, TOF
Congenital heart repair, AV canal|S||child
Glenn procedure|S||child, single ventricle
Fontan procedure|S||child, single ventricle
Norwood procedure|S||newborn, HLHS
Arterial switch operation|S||newborn, transposition
Coarctation repair|T||child, aorta
Blalock-Taussig-Thomas shunt|S||newborn, BT shunt
`,
'GI endoscopy': `
EGD|G|mac|upper endoscopy, esophagogastroduodenoscopy
EGD + dilation|G|mac|stricture
EGD for GI bleed|G||varices, banding
EGD for food impaction|G||foreign body
Colonoscopy|G|mac|
EGD + colonoscopy|T|mac|double, bidirectional
Flexible sigmoidoscopy|G|mac|
ERCP|P||bile duct stone, biliary stent
Endoscopic ultrasound|T|mac|EUS, FNA
Double-balloon enteroscopy|G||small bowel
PEG tube placement|S||gastrostomy
Peroral endoscopic myotomy|S||POEM, achalasia
Endoscopic mucosal or submucosal resection|G||EMR, ESD
Barrett ablation|G||radiofrequency, RFA, cryotherapy
Endoscopic sleeve gastroplasty|G||ESG
Intragastric balloon|G||
Transoral incisionless fundoplication|G||TIF, reflux
Pancreatic pseudocyst drainage, endoscopic|G||cystgastrostomy
Esophageal stent placement|G||
Fecal microbiota transplant|G|mac|FMT
EGD + biopsy|G|mac|upper endoscopy
EGD + variceal banding|G|ett|esophageal varices, bleed
EGD + PEG|S|mac|feeding tube
EGD + Botox injection|G|mac|achalasia
Upper endoscopy with stent removal|G|mac|
Colonoscopy + polypectomy|G|mac|screening, polyp
Screening colonoscopy|G|mac|
Colonoscopy for GI bleed|G|mac|
Colonoscopy for decompression|G|mac|Ogilvie, volvulus
ERCP + stent|P||bile duct, pancreas
ERCP + stone removal|P||choledocholithiasis, sphincterotomy
ERCP + cholangioscopy|P|ett|SpyGlass
Endoscopic ultrasound + biopsy|G|mac|EUS, FNA, pancreas
Endoscopic ultrasound + celiac block|G|mac|EUS
Endoscopic necrosectomy|G|ett|pancreas, WON
Gastric per-oral endoscopic myotomy|S|ett|G-POEM, gastroparesis
Endoscopic full thickness resection|G||
Endoscopic mucosal resection, colon|G|mac|EMR, polyp
Esophageal foreign body or impaction|S|ett|food stuck, coin
Capsule or NJ tube placement|G|mac|feeding tube
Pneumatic dilation, achalasia|G||
Push enteroscopy|G|mac|small bowel
Pouchoscopy or ileoscopy|G|mac|
Liver biopsy, endoscopic or transjugular|G|mac|
`,
'Interventional radiology': `
IR procedure|S||
Diagnostic cerebral angiogram|S||
Stroke thrombectomy|S||mechanical thrombectomy, LVO
Aneurysm coiling|S||flow diverter, endovascular
AVM embolization|S||
Middle meningeal artery embolization|S*||MMA, subdural
Carotid or intracranial stent, neuro IR|S*||
Spinal angiogram|S||
Arterial embolization|S||bleeding
Uterine artery embolization|S||UAE, UFE, fibroid
Prostate artery embolization|S||PAE
Liver chemoembolization or Y-90|S||TACE, radioembolization, HCC
TIPS|S||transjugular intrahepatic portosystemic shunt
Percutaneous biliary drain|S||PTC, PTBD
Percutaneous nephrostomy, IR|P*||PCN
Percutaneous abscess drain|||
CT-guided biopsy|S||
Lung or liver tumor ablation|||microwave, cryoablation, RFA
Renal tumor ablation|P*||cryoablation
Vertebroplasty or kyphoplasty, IR|P||
IVC filter, IR|S|mac|
Venous sclerotherapy|S||venous malformation
Central line placement|S||CVC, PICC
Thoracic or lumbar vertebral biopsy|P||
Pulmonary embolism thrombectomy|S||PE, catheter-directed
Gastrostomy tube, IR|S||
Lymphangiogram|S||thoracic duct
Cerebral aneurysm flow diverter|S|ett|Pipeline
Cerebral angiogram, pediatric|S||child
Intracranial angioplasty, vasospasm|S|ett|subarachnoid
Head and neck tumor embolization|S|ett|
Epistaxis embolization|S|ett|nosebleed
Bronchial artery embolization|S||hemoptysis
GI bleed embolization|S|mac|
Splenic artery embolization|S|mac|spleen, trauma
Trauma pelvic embolization|S||
Portal vein embolization|S|mac|liver
Balloon-occluded variceal obliteration|S|ett|BRTO, gastric varices
TIPS revision|S|ett|portal hypertension
Biliary stent, percutaneous|S||bile duct
Cholecystostomy tube|S|mac|gallbladder drain
Biliary or nephrostomy tube exchange|S|mac|
Chest tube, image guided|S*|mac|
Paracentesis or thoracentesis|S|mac|ascites, effusion
Kidney biopsy, percutaneous|P|mac|renal
Liver biopsy, percutaneous|S|mac|
Lung biopsy, CT-guided|S*|mac|nodule
Bone or soft tissue tumor ablation|S||cryoablation
Breast or thyroid ablation|S|mac|
Microwave ablation, liver|S|ett|
Histotripsy, liver|S|ett|
Arterial line or port check|S|mac|
Port placement, IR|S|mac|chemo port
Dialysis catheter, IR|S|mac|
Declot of dialysis access, IR|S*|mac|
Deep vein thrombectomy, IR|P*|mac|DVT
Pelvic venous embolization|S|mac|pelvic congestion
Varicocele embolization|S|mac|
Genicular artery embolization|S*|mac|knee pain
Hemorrhoid artery embolization|S|mac|
Vascular malformation embolization|S|ett|AVM
Transjugular liver biopsy|S|mac|
Venous sampling|S|mac|adrenal, petrosal
Celiac or splanchnic neurolysis, CT-guided|P|mac|
Foreign body retrieval, intravascular|S|mac|
Percutaneous gastrojejunostomy tube|S|mac|GJ tube
`,
'Interventional pain': `
Spinal cord stimulator|P||SCS, implant
Spinal cord stimulator trial|P|mac|SCS
Spinal cord stimulator battery change|P||IPG
Dorsal root ganglion stimulator|P||DRG
Peripheral nerve stimulator|||PNS
Intrathecal pump placement|T||baclofen, morphine pump
Intrathecal pump replacement|S||baclofen
Epidural steroid injection|P|mac|ESI
Facet or medial branch block|P|mac|MBB
Radiofrequency ablation, spine|P*|mac|RFA, rhizotomy
Sacroiliac joint injection|P*|mac|SI joint
Basivertebral nerve ablation|P||Intracept
Genicular nerve ablation|S*|mac|knee pain
Stellate ganglion block|S*|mac|PTSD, CRPS
Lumbar sympathetic block|P*|mac|CRPS
Celiac plexus block|P||pancreatic cancer
Epidural blood patch|T||PDPH, postdural puncture headache
Peripheral nerve block, standalone|||
Occipital nerve block or stimulator|P||migraine
Ketamine infusion|S||
Spinal cord stimulator removal or revision|P||SCS explant
Cervical spinal cord stimulator|P|ett|SCS
Paddle lead spinal cord stimulator|P|ett|SCS, laminectomy
Cervical epidural steroid injection|P|mac|ESI, neck
Lumbar epidural steroid injection|P|mac|ESI, back
Transforaminal epidural steroid injection|P|mac|TFESI, nerve root
Caudal epidural steroid injection|P|mac|ESI
Cervical radiofrequency ablation|P|mac|RFA, neck
Lumbar radiofrequency ablation|P|mac|RFA, back
Sacroiliac radiofrequency ablation|P|mac|SI joint
Hip or shoulder nerve ablation|S*|mac|
Minimally invasive lumbar decompression|P|mac|MILD, stenosis
Interspinous spacer|P|mac|Vertiflex, stenosis
Discography|P|mac|
Intradiscal injection|P|mac|
Hypogastric plexus block|P|mac|pelvic pain
Ganglion impar block|P|mac|tailbone
Sphenopalatine ganglion block|S|mac|headache
Trigger point or Botox injection|S|mac|migraine
Intercostal nerve block or ablation|P*|mac|rib pain
Joint injection, image guided|S*|mac|hip, shoulder, knee
Lidocaine infusion|S||
`,
'Imaging, ECT and other sites': `
MRI under anesthesia|S||
MRI under anesthesia, claustrophobia|S|mac|
CT under anesthesia|S||
PET scan under anesthesia|S||
Electroconvulsive therapy|S||ECT
Radiation therapy under anesthesia|S||
Bone marrow biopsy|T|mac|
Bone marrow harvest|P||
Lumbar puncture|T||LP, intrathecal chemotherapy
Auditory brainstem response test|S||ABR
Botulinum toxin injection, spasticity|S||
Dental exam under anesthesia|S||
Pelvic or multisystem exam under anesthesia|L||EUA
Intubation outside the OR|||emergency airway
Line placement|S||arterial line, central line
Anesthesia standby|||
Nuclear medicine study under anesthesia|S||
Joint injection under anesthesia|S*|mac|
Cast or splint application under anesthesia|S*||
MRI brain under anesthesia|S||scan
MRI spine under anesthesia|S||scan
Cardiac MRI under anesthesia|S||scan
Open MRI or breast MRI under sedation|P|mac|scan
CT-guided procedure under anesthesia|S||
Proton therapy under anesthesia|S||radiation, child
Brachytherapy, gynecologic|L||radiation
Radiosurgery under anesthesia|S||Gamma Knife, CyberKnife
Transcranial magnetic stimulation standby|I||TMS
Ketamine for depression|S||
Bone marrow aspirate, child|T||leukemia
Lumbar puncture + intrathecal chemotherapy|T||leukemia, child
EEG or EMG under anesthesia|S||nerve test
Dressing change under anesthesia|S||wound
Suture or drain removal under anesthesia|S||
Blood draw or exam, special needs|S||autism
Feeding tube placement under sedation|S||
Intubation, ICU|S||airway emergency
Difficult airway standby|S||
Awake fiberoptic intubation|I||difficult airway
Extubation, difficult airway|S||airway exchange catheter
Emergency airway, code|S||cardiac arrest
Emergency department procedural sedation|S||reduction, cardioversion
Transport of critically ill patient|S||
Trauma resuscitation|S||
PICC or arterial line placement|S|mac|
Transfusion or massive hemorrhage response|S||MTP
`,
'Other': '' };
const SERVICE = { 'Ortho · Shoulder': 'Ortho, shoulder and elbow', 'Ortho · Hip and knee': 'Ortho, hip and knee', 'Ortho · Hand, foot, trauma': 'Ortho, trauma and tumor', 'Spine and neuro': 'Neurosurgery', 'ENT': 'ENT, head and neck', 'Breast and plastics': 'Plastic surgery', 'GYN and OB': 'Gynecology', 'Cardiac, thoracic, vascular': 'Cardiac surgery', 'Eye, dental, OMFS': 'Ophthalmology', 'Outside the OR': 'Imaging, ECT and other sites' };
window.PROCS = {}; window.PROCX = {};
for (const [k, s] of Object.entries(RAW)) window.PROCS[k] = s.split('\n').filter(Boolean).map(r => { const [n, p, t, a] = r.split('|'); const o = { n, k, p: POS[(p || '')[0]] || '', t: t || '', s: /\*/.test(p || ''), a: (a || '').trim() }; window.PROCX[n.toLowerCase()] = o; return o; });
/* More words people type */
for (const l of `Laparoscopic colectomy|colon cancer, colon resection, diverticulitis
Open colectomy|colon cancer, colon resection
Robotic colectomy|colon cancer, colon resection
VATS blebectomy|collapsed lung, pneumothorax
VATS pleurodesis|collapsed lung, pneumothorax
Hiatal hernia repair / fundoplication|acid reflux, GERD, heartburn surgery
Laparoscopic Nissen fundoplication|acid reflux
Laparoscopic tubal ligation|tubes tied, sterilization
Bilateral salpingectomy|tubes tied, sterilization
Zygoma or midface ORIF|facial fracture, cheekbone, face fracture
Orbital or zygoma ORIF|facial fracture, cheekbone, eye socket
Le Fort fracture repair|facial fracture, face fracture
Septoplasty|deviated septum, crooked nose
Rhinoplasty|nose job
Trigger finger release|trigger thumb
Gastric bypass|weight loss surgery
Sleeve gastrectomy|weight loss surgery
Port placement|port a cath, portacath, chemo port, mediport
CABG|heart bypass, open heart
Below-knee amputation|leg amputation
Above-knee amputation|leg amputation
UPPP|sleep apnea surgery
Hypoglossal nerve stimulator|sleep apnea surgery
Esophageal foreign body or impaction|swallowed coin, food stuck
Airway foreign body removal|swallowed, inhaled, choking
Laparoscopic ovarian cystectomy|ovarian cyst
Achilles repair|Achilles rupture, torn Achilles
Clavicle ORIF|collarbone fracture, broken collarbone
Ankle ORIF|broken ankle, ankle fracture
Distal radius ORIF|broken wrist, wrist fracture
Hip fracture fixation|broken hip`.split('\n')) { const [n, a] = l.split('|'), o = window.PROCX[n.toLowerCase()]; if (o) o.a = [o.a, a].filter(Boolean).join(', '); else console.warn('No procedure: ' + n); }
/* Service names used before version 6.2: move saved cases to the matching new one */
window.SERVICE = (cat, proc) => window.PROCS[cat] ? cat : window.PROCX[(proc || '').toLowerCase()]?.k || SERVICE[cat] || cat || ''; }

/* Listed first when a search matches several */
window.COMMON = new Set(`Laparoscopic cholecystectomy|Laparoscopic appendectomy|Laparoscopic inguinal hernia repair|Open inguinal hernia repair|Umbilical hernia repair|Exploratory laparotomy|Abscess incision and drainage|Port placement|Laparoscopic colectomy|Sleeve gastrectomy|Thyroid lobectomy|Total thyroidectomy|Parathyroidectomy|Breast lumpectomy|Mastectomy|Cystoscopy|Cystoscopy + stent|Ureteroscopy + laser lithotripsy|TURP|TURBT|Robotic prostatectomy|Circumcision|Vasectomy|Hysteroscopy + D&C|Laparoscopic hysterectomy|Robotic hysterectomy|Diagnostic laparoscopy|Bilateral salpingectomy|Cesarean delivery|Labor epidural|Shoulder arthroscopy, rotator cuff repair|Total shoulder arthroplasty|Reverse total shoulder arthroplasty|Carpal tunnel release|Trigger finger release|Distal radius ORIF|Knee arthroscopy|ACL reconstruction|Meniscus repair|Total knee arthroplasty|Total hip arthroplasty|Hip arthroscopy|Hip fracture fixation|Ankle ORIF|Bunionectomy|Achilles repair|Hardware removal|Extremity irrigation and debridement|Below-knee amputation|ACDF|Lumbar microdiscectomy|Lumbar laminectomy|Posterior lumbar fusion|Craniotomy|VP shunt|Tonsillectomy + adenoidectomy|Tonsillectomy, adult|Myringotomy + tubes|Septoplasty|Sinus surgery (FESS)|Tympanoplasty|Dental extractions|Third molar extraction|Dental rehabilitation|Mandible ORIF|Cataract|Vitrectomy|Strabismus repair|Breast reduction|Abdominoplasty|Skin graft|CABG|Aortic valve replacement|TAVR|Ablation / EP study|Pacemaker or ICD placement|VATS lobectomy|Bronchoscopy / EBUS|Carotid endarterectomy|EVAR|Femoral-popliteal bypass|AV fistula|EGD|Colonoscopy|ERCP|MRI under anesthesia|Electroconvulsive therapy|Spinal cord stimulator`.split('|'));
