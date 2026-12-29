/* Procedure list. One line each: name | position | default plan | other names people type.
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
Hidradenitis excision|||axilla, groin`,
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
Rectovaginal fistula repair|L||RVF`,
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
Perforated ulcer repair|S||Graham patch, omental patch`,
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
Portosystemic shunt, surgical|S||portal hypertension`,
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
Accessory breast tissue excision|S*|lma|axillary`,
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
Trach and PEG|S||tracheostomy, gastrostomy`,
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
Percutaneous tibial nerve implant|S*|mac|`,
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
Tubal reversal|S||tubal reanastomosis`,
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
Non-obstetric surgery in pregnancy|O||`,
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
Cubital tunnel release|S*||ulnar nerve decompression, transposition`,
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
Polydactyly excision|S*||extra digit`,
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
Baker cyst excision|P*||popliteal cyst`,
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
Toenail avulsion or matrixectomy|S*|mac|ingrown`,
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
Pathologic fracture fixation|S*||metastasis, prophylactic nail`,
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
Lumbar wound washout|P||infection`,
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
Gamma Knife frame placement|S||radiosurgery`,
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
Facial nerve decompression|S*||`,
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
Alveolar cleft bone graft|S*||`,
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
Retinopathy of prematurity laser|S||ROP`,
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
Tattoo or foreign body removal|S|lma|shrapnel, retained fragment`,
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
Epicardial lead placement|S||`,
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
Mechanical support placement|S||Impella, IABP`,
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
Chest wall hardware or sternal repair|S||nonunion`,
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
Scalenectomy, thoracic outlet|S*||TOS`,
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
Pediatric burn dressing change|S||`,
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
Fecal microbiota transplant|G|mac|FMT`,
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
Lymphangiogram|S||thoracic duct`,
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
Ketamine infusion|S||`,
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
Cast or splint application under anesthesia|S*||`,
'Other': '' };
const SERVICE = { 'Ortho · Shoulder': 'Ortho, shoulder and elbow', 'Ortho · Hip and knee': 'Ortho, hip and knee', 'Ortho · Hand, foot, trauma': 'Ortho, trauma and tumor', 'Spine and neuro': 'Neurosurgery', 'ENT': 'ENT, head and neck', 'Breast and plastics': 'Plastic surgery', 'GYN and OB': 'Gynecology', 'Cardiac, thoracic, vascular': 'Cardiac surgery', 'Eye, dental, OMFS': 'Ophthalmology', 'Outside the OR': 'Imaging, ECT and other sites' };
window.PROCS = {}; window.PROCX = {};
for (const [k, s] of Object.entries(RAW)) window.PROCS[k] = s.split('\n').filter(Boolean).map(r => { const [n, p, t, a] = r.split('|'); const o = { n, k, p: POS[(p || '')[0]] || '', t: t || '', s: /\*/.test(p || ''), a: (a || '').trim() }; window.PROCX[n.toLowerCase()] = o; return o; });
/* Service names used before version 6.2: move saved cases to the matching new one */
window.SERVICE = (cat, proc) => window.PROCS[cat] ? cat : window.PROCX[(proc || '').toLowerCase()]?.k || SERVICE[cat] || cat || ''; }

/* Listed first when a search matches several */
window.COMMON = new Set(`Laparoscopic cholecystectomy|Laparoscopic appendectomy|Laparoscopic inguinal hernia repair|Open inguinal hernia repair|Umbilical hernia repair|Exploratory laparotomy|Abscess incision and drainage|Port placement|Laparoscopic colectomy|Sleeve gastrectomy|Thyroid lobectomy|Total thyroidectomy|Parathyroidectomy|Breast lumpectomy|Mastectomy|Cystoscopy|Cystoscopy + stent|Ureteroscopy + laser lithotripsy|TURP|TURBT|Robotic prostatectomy|Circumcision|Vasectomy|Hysteroscopy + D&C|Laparoscopic hysterectomy|Robotic hysterectomy|Diagnostic laparoscopy|Bilateral salpingectomy|Cesarean delivery|Labor epidural|Shoulder arthroscopy, rotator cuff repair|Total shoulder arthroplasty|Reverse total shoulder arthroplasty|Carpal tunnel release|Trigger finger release|Distal radius ORIF|Knee arthroscopy|ACL reconstruction|Meniscus repair|Total knee arthroplasty|Total hip arthroplasty|Hip arthroscopy|Hip fracture fixation|Ankle ORIF|Bunionectomy|Achilles repair|Hardware removal|Extremity irrigation and debridement|Below-knee amputation|ACDF|Lumbar microdiscectomy|Lumbar laminectomy|Posterior lumbar fusion|Craniotomy|VP shunt|Tonsillectomy + adenoidectomy|Tonsillectomy, adult|Myringotomy + tubes|Septoplasty|Sinus surgery (FESS)|Tympanoplasty|Dental extractions|Third molar extraction|Dental rehabilitation|Mandible ORIF|Cataract|Vitrectomy|Strabismus repair|Breast reduction|Abdominoplasty|Skin graft|CABG|Aortic valve replacement|TAVR|Ablation / EP study|Pacemaker or ICD placement|VATS lobectomy|Bronchoscopy / EBUS|Carotid endarterectomy|EVAR|Femoral-popliteal bypass|AV fistula|EGD|Colonoscopy|ERCP|MRI under anesthesia|Electroconvulsive therapy|Spinal cord stimulator`.split('|'));
