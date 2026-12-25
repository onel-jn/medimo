// 강의노트에는 없지만 교재 목차(면역·영상의학·약리학)와 실무에서 자주 쓰이는 내용을 보강한 단원
const MT_DATA = [];

MT_DATA.push({
  id: 'c19', no: 19, part: '보강', title: '면역계통과 감염', en: 'Immune System & Infection',
  intro: [
    '면역은 선천면역(비특이적)과 후천면역(특이적: 체액성 B세포·세포성 T세포)으로 나뉜다.',
    '항원(antigen)은 면역반응을 일으키는 물질, 항체(antibody)는 B세포가 만드는 면역글로불린.',
    '염증의 5대 징후: 발적(rubor)·열감(calor)·부종(tumor)·통증(dolor)·기능상실.',
    '감염(infection)과 염증(inflammation)은 다르다: 감염은 병원체 침입, 염증은 조직의 반응.'
  ],
  terms: `
r|immun/o|면역|immun:면역|immunology 면역학
r|lymph/o|림프|lymph:림프|lymphocyte 림프구
r|bacteri/o|세균|bacteri:세균|bacteriology 세균학
r|vir/o|바이러스|vir:바이러스|virology 바이러스학
r|myc/o|진균|myc:진균|mycosis 진균증
r|py/o|고름|py:고름|pyogenic 고름생성의
r|pyr/o, febr/i|열|pyr:열|antipyretic 해열제, febrile 열이 있는
r|tox/o, toxic/o|독|tox:독|toxin 독소
r|sept/o|부패, 감염|sept:부패|antiseptic 소독제
r|phylax/o|보호|phylax:보호|anaphylaxis 아나필락시스
r|path/o|질병|path:질병|pathogen 병원체
s|-phil, -philia|친화, 좋아함|philia:친화|eosinophil 호산구
a|immunity|면역||
a|innate immunity|선천면역||
a|acquired immunity|후천면역||
a|antigen|항원|anti:대항+gen:생성|면역반응을 일으키는 물질
a|antibody|항체||면역글로불린(Ig)
a|immunoglobulin|면역글로불린||IgG·IgA·IgM·IgE·IgD
a|B lymphocyte|B림프구||체액성 면역, 항체 생산
a|T lymphocyte|T림프구||세포성 면역
a|macrophage|큰포식세포(대식세포)|macro:큰+phage:먹는세포|
a|phagocytosis|식세포작용|phag:먹다+o:결합모음+cytosis:세포작용|
a|vaccine|백신||
a|vaccination|예방접종||
a|pathogen|병원체|path:질병+o:결합모음+gen:생성|
a|bacteria|세균||
a|virus|바이러스||
a|fungus|진균||
*a|infection|감염||병원체가 몸에 침입·증식
*a|inflammation|염증||조직 손상에 대한 방어 반응
y|fever|열(발열)||pyrexia
y|redness|발적||
y|swelling|부종(종창)||
y|pus|고름||
y|chills|오한||
y|malaise|권태감||
y|septicemia|패혈증|sept:부패+ic:~의+emia:혈액상태|sepsis
d|abscess|고름집(농양)||
d|allergy|알레르기||
d|anaphylaxis|아나필락시스|ana:지나친+phylaxis:보호|심한 전신 과민반응
d|hypersensitivity|과민반응|hyper:과다+sensitivity:민감성|
d|autoimmune disease|자가면역질환|auto:자신+immune:면역|
d|systemic lupus erythematosus|전신홍반루푸스||SLE
d|acquired immunodeficiency syndrome|후천면역결핍증후군||AIDS
d|immunodeficiency|면역결핍|immun:면역+o:결합모음+deficiency:결핍|
d|immunosuppression|면역억제|immun:면역+o:결합모음+suppression:억제|
d|nosocomial infection|병원감염||원내감염
d|tuberculosis|결핵||
d|hepatitis B|B형간염||
d|COVID-19|코로나바이러스감염증-19||
t|immunization|면역화(예방접종)||
t|antibiotic|항생제|anti:대항+bio:생명+tic:~의|
t|antiviral|항바이러스제|anti:대항+viral:바이러스의|
t|antifungal|항진균제|anti:대항+fungal:진균의|
t|antipyretic|해열제|anti:대항+pyr:열+etic:~의|
t|antiseptic|소독제(방부제)|anti:대항+septic:부패의|
t|isolation|격리||
x|culture and sensitivity|배양 및 감수성검사||C&S
x|ELISA|효소면역측정법||
x|skin test|피부반응검사||투베르쿨린검사 등
b|Ig|면역글로불린|immunoglobulin|
b|AIDS|후천면역결핍증후군|acquired immunodeficiency syndrome|
b|HIV|인체면역결핍바이러스|human immunodeficiency virus|
b|SLE|전신홍반루푸스|systemic lupus erythematosus|
b|C&S|배양 및 감수성검사|culture and sensitivity|
b|ESR|적혈구침강속도|erythrocyte sedimentation rate|
b|CRP|C-반응단백|C-reactive protein|염증 지표
b|MRSA|메티실린내성황색포도알균|methicillin-resistant Staphylococcus aureus|
b|BCG|결핵예방백신|bacille Calmette-Guérin|
`
});

MT_DATA.push({
  id: 'c20', no: 20, part: '보강', title: '영상의학과 검사', en: 'Radiology & Imaging',
  intro: [
    '방사선(X선) 촬영은 뼈·폐를, CT는 단면, MRI는 연부조직을 잘 보여준다.',
    '초음파(ultrasonography)는 방사선이 없어 임신부·태아 검사에 쓰인다.',
    '조영술(-graphy)은 조영제(contrast medium)를 넣어 혈관·장기를 보이게 한다.',
    '핵의학(nuclear medicine)은 방사성 동위원소를 이용한다 (뼈스캔, PET).'
  ],
  terms: `
r|radi/o|방사선|radi:방사선|radiology 영상의학
r|roentgen/o|X선|roentgen:X선|roentgenogram X선 사진
r|son/o, ech/o|소리, 음파|son:음파|sonography 초음파검사
r|fluor/o|형광|fluor:형광|fluoroscopy 투시검사
r|tom/o|단면, 자르기|tom:단면|tomography 단층촬영
r|angi/o|혈관|angi:혈관|angiography 혈관조영술
r|lymphangi/o|림프관|lymphangi:림프관|lymphangiography 림프관조영술
s|-gram|기록(영상물)|gram:기록|angiogram 혈관조영상
s|-graphy|촬영법|graphy:촬영법|mammography 유방촬영술
*a|radiography|방사선촬영(X선촬영)|radi:방사선+o:결합모음+graphy:촬영법|
a|radiologist|영상의학과 의사|radi:방사선+o:결합모음+logist:전문가|
a|contrast medium|조영제||
a|radiopaque|방사선비투과성||X선 사진에서 하얗게 보임
a|radiolucent|방사선투과성||X선 사진에서 검게 보임
a|radioisotope|방사성동위원소||
a|nuclear medicine|핵의학||
x|chest X-ray|흉부 X선촬영||CXR
x|computed tomography|컴퓨터단층촬영||CT
x|magnetic resonance imaging|자기공명영상||MRI
x|ultrasonography|초음파검사|ultra:너머+son:음파+o:결합모음+graphy:촬영법|US, USG
x|Doppler ultrasonography|도플러초음파검사||혈류 측정
x|positron emission tomography|양전자방출단층촬영||PET
x|single-photon emission CT|단일광자방출단층촬영||SPECT
x|fluoroscopy|투시검사|fluor:형광+o:결합모음+scopy:검사법|
x|mammography|유방촬영술|mamm:유방+o:결합모음+graphy:촬영법|
x|angiography|혈관조영술|angi:혈관+o:결합모음+graphy:촬영법|
x|arteriography|동맥조영술|arteri:동맥+o:결합모음+graphy:촬영법|
x|venography|정맥조영술|ven:정맥+o:결합모음+graphy:촬영법|
x|myelography|척수조영술|myel:척수+o:결합모음+graphy:촬영법|
x|cholangiography|담관조영술|cholangi:담관+o:결합모음+graphy:촬영법|
x|hysterosalpingography|자궁난관조영술|hyster:자궁+o:결합모음+salping:난관+o:결합모음+graphy:촬영법|
x|intravenous pyelography|정맥신우조영술|intra:안+ven:정맥+ous:~의|IVP
x|retrograde pyelography|역행신우조영술|retro:뒤+grade:가다|RGP
x|upper GI series|상부위장관조영술||바륨 삼킴
x|barium enema|바륨관장조영술||
x|bone scan|뼈스캔||
x|bone densitometry|골밀도측정||DEXA
x|echocardiography|심장초음파검사|ech:음파+o:결합모음+cardi:심장+o:결합모음+graphy:촬영법|
x|endoscopy|내시경검사|endo:안+scopy:검사법|
x|biopsy|생검|bi:생명+opsy:관찰|
x|electrocardiography|심전도검사||ECG
x|electroencephalography|뇌파검사||EEG
x|electromyography|근전도검사||EMG
t|radiotherapy|방사선치료|radi:방사선+o:결합모음+therapy:치료|
t|interventional radiology|중재영상의학||영상 유도하 시술
b|CT|컴퓨터단층촬영|computed tomography|
b|MRI|자기공명영상|magnetic resonance imaging|
b|PET|양전자방출단층촬영|positron emission tomography|
b|US|초음파검사|ultrasonography|
b|CXR|흉부 X선|chest X-ray|
b|IVP|정맥신우조영술|intravenous pyelography|
b|RGP|역행신우조영술|retrograde pyelography|
b|DEXA|이중에너지 X선흡수계측법|dual-energy X-ray absorptiometry|골밀도
b|MRA|자기공명혈관조영술|magnetic resonance angiography|
b|DSA|디지털감산혈관조영술|digital subtraction angiography|
b|ERCP|내시경역행담췌관조영술|endoscopic retrograde cholangiopancreatography|
b|KUB|콩팥·요관·방광 단순촬영|kidney, ureter, bladder|
`
});

MT_DATA.push({
  id: 'c21', no: 21, part: '보강', title: '약리학', en: 'Pharmacology',
  intro: [
    'pharmac/o(약) + logy(학문) = pharmacology(약리학).',
    '약물 이름은 작용에 anti-(대항)를 붙인 경우가 많다: antibiotic, antihypertensive, anticoagulant.',
    '투여 경로: 경구(PO), 정맥(IV), 근육(IM), 피하(SC), 피내(ID), 설하(SL).',
    '항암약제(antineoplastic agent)는 종양의 성장을 억제한다.'
  ],
  terms: `
r|pharmac/o|약|pharmac:약|pharmacology 약리학
r|chem/o|화학, 약물|chem:화학|chemotherapy 화학요법
r|tox/o, toxic/o|독|toxic:독|toxicology 독성학
r|algesi/o|통증|algesi:통증|analgesic 진통제
r|esthesi/o|감각|esthesi:감각|anesthetic 마취제
r|coagul/o|응고|coagul:응고|anticoagulant 항응고제
r|hypn/o|잠|hypn:잠|hypnotic 수면제
r|narc/o|마비, 잠|narc:마비|narcotic 마약성진통제
a|pharmacology|약리학|pharmac:약+o:결합모음+logy:학문|
a|pharmacist|약사||
a|prescription|처방(전)||Rx
a|dose|용량(1회량)||
a|dosage|용법·용량||
a|side effect|부작용||
a|adverse drug reaction|약물이상반응||ADR
a|contraindication|금기|contra:반대+indication:적응증|
a|indication|적응증||
a|tolerance|내성(내약성)||
a|placebo|위약||
a|generic name|일반명(성분명)||
a|oral administration|경구투여||PO
a|intravenous injection|정맥주사||IV
a|intramuscular injection|근육주사||IM
a|subcutaneous injection|피하주사||SC
a|sublingual|혀밑(설하)|sub:아래+lingu:혀+al:~의|SL
a|topical|국소(바르는)||
a|inhalation|흡입||
t|analgesic|진통제|an:없음+algesi:통증+c:~의|
t|anesthetic|마취제|an:없음+esthet:감각+ic:~의|
t|antibiotic|항생제|anti:대항+bio:생명+tic:~의|
t|anticoagulant|항응고제|anti:대항+coagul:응고+ant:~제|
t|antiplatelet agent|항혈소판제||
t|antihypertensive|항고혈압제|anti:대항+hypertensive:고혈압의|
t|antiarrhythmic|항부정맥제|anti:대항+arrhythmic:부정맥의|
t|antipyretic|해열제|anti:대항+pyr:열+etic:~의|
t|anti-inflammatory|소염제(항염증제)||NSAIDs
t|antihistamine|항히스타민제|anti:대항+histamine:히스타민|
t|antiemetic|진토제|anti:대항+emetic:구토의|
t|antidiarrheal|지사제|anti:대항+diarrheal:설사의|
t|laxative|완하제(변비약)||
t|antacid|제산제|ant:대항+acid:산|
t|diuretic|이뇨제|di:통과+uretic:소변의|
t|bronchodilator|기관지확장제|bronch:기관지+o:결합모음+dilator:확장제|
t|vasodilator|혈관확장제|vas:혈관+o:결합모음+dilator:확장제|
t|vasoconstrictor|혈관수축제|vas:혈관+o:결합모음+constrictor:수축제|
t|anticonvulsant|항경련제|anti:대항+convulsant:경련의|
t|antidepressant|항우울제|anti:대항+depressant:우울|
t|hypnotic|수면제|hypn:잠+otic:~의|
t|sedative|진정제||
t|narcotic|마약성진통제|narc:마비+otic:~의|
t|insulin|인슐린||
t|hypoglycemic agent|혈당강하제|hypo:저하+glyc:당+emic:혈액의|
t|corticosteroid|겉질스테로이드|cortic:겉질+o:결합모음+steroid:스테로이드|
*t|antineoplastic agent|항암약제(항종양제)|anti:대항+neo:새로운+plastic:형성의|
t|antiviral|항바이러스제||
t|vaccine|백신||
b|Rx|처방|recipe (prescription)|
b|PO|경구투여|per os|
b|IV|정맥주사|intravenous|
b|IM|근육주사|intramuscular|
b|SC, SQ|피하주사|subcutaneous|
b|ID|피내주사|intradermal|
b|SL|혀밑투여(설하)|sublingual|
b|ADR|약물이상반응|adverse drug reaction|
b|NSAIDs|비스테로이드소염제|nonsteroidal anti-inflammatory drugs|
b|OTC|일반의약품|over the counter|
b|mg|밀리그램|milligram|
b|mL|밀리리터|milliliter|
b|gtt|방울|guttae|
b|tab|정제|tablet|
b|cap|캡슐|capsule|
b|inj|주사|injection|
`
});

MT_DATA.push({
  id: 'c22', no: 22, part: '보강', title: '의무기록·처방 약어', en: 'Chart & Prescription Abbreviations',
  intro: [
    '처방 시간 약어: qd(하루 1회) · bid(2회) · tid(3회) · qid(4회) · hs(취침 시) · prn(필요 시).',
    '식사 관련: ac(식전) · pc(식후) · NPO(금식).',
    '의무기록: CC(주호소) · HPI(현병력) · PMH(과거력) · FHx(가족력) · Dx(진단) · Tx(치료).',
    '활력징후(V/S): BP · HR(PR) · RR · BT.'
  ],
  terms: `
b|qd|하루 1회|quaque die|
b|bid|하루 2회|bis in die|
b|tid|하루 3회|ter in die|
b|qid|하루 4회|quater in die|
b|q4h|4시간마다|every 4 hours|
b|qod|이틀에 한 번|every other day|
b|hs|취침 시|hora somni|
b|prn|필요할 때|pro re nata|
b|stat|즉시|statim|
b|ac|식전|ante cibum|
b|pc|식후|post cibum|
b|NPO|금식|nil per os|
b|ad lib|원하는 만큼|ad libitum|
b|c̄|~와 함께|cum (with)|
b|s̄|~없이|sine (without)|
b|CC|주호소|chief complaint|
b|HPI|현병력|history of present illness|
b|PMH|과거력|past medical history|
b|FHx|가족력|family history|
b|SHx|사회력|social history|
b|ROS|계통별 문진|review of systems|
b|PE|신체검사|physical examination|
b|Hx|병력|history|
b|Dx|진단|diagnosis|
b|DDx|감별진단|differential diagnosis|
b|Tx|치료|treatment|
b|Sx|증상|symptom|
b|Px|예후|prognosis|
b|R/O|감별 필요(배제)|rule out|
b|s/p|~후 상태|status post|
b|F/U|추적관찰|follow-up|
b|V/S|활력징후|vital signs|
b|BT|체온|body temperature|
b|PR|맥박수|pulse rate|
b|I/O|섭취량·배설량|intake and output|
b|Wt|체중|weight|
b|Ht|키|height|
b|BMI|체질량지수|body mass index|
b|OPD|외래|outpatient department|
b|ER|응급실|emergency room|
b|ICU|중환자실|intensive care unit|
b|OR|수술실|operating room|
b|DOA|도착 시 사망|dead on arrival|
b|DNR|심폐소생술 금지|do not resuscitate|
b|ADL|일상생활동작|activities of daily living|
b|N/V|구역·구토|nausea and vomiting|
b|SOAP|주관적·객관적·평가·계획|subjective, objective, assessment, plan|
b|EMR|전자의무기록|electronic medical record|
b|ICD|국제질병분류|International Classification of Diseases|
b|KCD|한국표준질병·사인분류|Korean Standard Classification of Diseases|
b|Op|수술|operation|
b|Lab|임상검사|laboratory|
b|WNL|정상 범위 내|within normal limits|
b|NKA|알려진 알레르기 없음|no known allergies|
c|chief complaint|주호소||환자가 병원에 온 주된 이유
c|vital signs|활력징후||체온·맥박·호흡·혈압
c|admission|입원||
c|discharge|퇴원||
c|consultation|협진||
c|informed consent|설명 후 동의||
`
});

export default MT_DATA;
