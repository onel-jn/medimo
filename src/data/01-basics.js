/*
 * 데이터 형식 (한 줄 = 한 항목)
 *   분류|영어|한글 뜻|구성 분석|메모
 *   - 분류 앞에 * 를 붙이면 기출·핵심 표시
 *   - 분류: c 개념, p 접두사, r 어근·결합형, s 접미사, w 용어, a 해부·생리,
 *           y 증상, d 질환·진단, x 검사, t 수술·처치, b 약어, pl 복수형
 *   - 구성 분석: "peri:주위+cardi:심장+itis:염증" (약어는 원어, 복수형은 복수형 철자)
 */
const MT_DATA = [];

MT_DATA.push({
  id: 'c01', no: 1, part: '기초', title: '의학용어의 구조와 접두사', en: 'Word Structure & Prefixes',
  intro: [
    '의학용어는 그리스어·라틴어에서 온 구성요소(어근·접두사·접미사·결합형 모음)의 조합이다.',
    '결합형 모음은 주로 o 이며, 접미사가 모음으로 시작하면 생략한다 (card + itis → carditis).',
    '두 어근이 결합할 때는 결합형 모음으로 연결한다 (oste/o/arthr/itis).',
    '분석 순서: 접미사 → 접두사 → 어근 순으로 뜻을 붙이면 쉽다.'
  ],
  terms: `
*c|root|어근|—|용어의 핵심 의미를 이루는 부분 (예: card 심장)
*c|prefix|접두사|—|용어 앞에 붙어 의미를 수식 (예: peri 주위)
*c|suffix|접미사|—|용어 끝에 붙어 의미를 완성 (예: -itis 염증)
*c|combining vowel|결합형 모음|—|어근과 접미사·어근과 어근을 잇는 모음, 주로 o
*c|combining form|결합형|—|어근 + 결합형 모음 (예: cardi/o)
w|pericarditis|심장막염|peri:주위+card:심장+itis:염증|접두사·어근·접미사 분석의 대표 예
w|osteoarthritis|뼈관절염|oste:뼈+o:결합모음+arthr:관절+itis:염증|어근이 2개인 용어
w|kinesiology|운동학|kinesi:운동+o:결합모음+logy:학문|
w|neoplasm|신생물|neo:새로운+plasm:형성물|어근이 없는 용어
w|intercostal|갈비사이의|inter:사이+cost:갈비뼈+al:~의|
w|hematology|혈액학|hemat:혈액+o:결합모음+logy:학문|
w|subgastric|위 아래의|sub:아래+gastr:위+ic:~의|
w|cardiology|심장학|cardi:심장+o:결합모음+logy:학문|
w|microscope|현미경|micr:작은+o:결합모음+scope:보는 기구|
*p|ante-|앞, 전|ante:앞|anteflexion 앞굽힘
p|pre-|~의 앞, 전|pre:앞|preoperative 수술 전의
p|pro-|앞, 먼저|pro:앞|prognosis 예후
p|post-|뒤, 후|post:뒤|postoperative 수술 후의, postnatal 출생 후의
p|retro-|뒤쪽, 후방|retro:뒤쪽|retroperitoneal 복막뒤의
p|super-|위, 과도|super:위|superinfection 중복감염
p|supra-|위, 상부|supra:위|suprarenal 부신(콩팥 위쪽의)
*p|epi-|위, 겉|epi:위|epidermis 표피
p|infra-|아래|infra:아래|infrapubic 두덩뼈 아래의
p|sub-|아래, 밑|sub:아래|subscapularis 어깨밑근, subcutaneous 피하
p|ab-|~로부터 멀리|ab:멀리|abduction 벌림
p|ad-|~를 향하여|ad:향하여|adduction 모음
p|circum-|주위, 둘레|circum:주위|circumduction 휘돌림
*p|peri-|주위, 둘레|peri:주위|periostitis 뼈막염, pericardium 심장막
p|dia-|통과, 완전한|dia:통과|diagnosis 진단, dialysis 투석
p|trans-|가로질러, 통과|trans:통과|transfusion 수혈
p|ex-, exo-|밖, 바깥|ex:밖|excision 절제(술), exocrine 외분비
p|ecto-|바깥|ecto:바깥|ectoderm 외배엽, ectopic pregnancy 자궁외임신
p|extra-|밖, 이외|extra:밖|extracellular 세포바깥의
p|endo-|안, 내부|endo:안|endoderm 내배엽, endoscope 내시경
p|intra-|안, 내부|intra:안|intravenous 정맥 내의
p|en-|안|en:안|encephalitis 뇌염
*p|meso-|중간, 가운데|meso:중간|mesoderm 중배엽, mesocarpal 손목뼈 중간의
p|medi-|중앙, 가운데|medi:가운데|medial 안쪽의
p|inter-|~의 사이|inter:사이|intercostal 갈비사이의
p|para-|곁, 근처, 이상|para:곁|paranasal 코곁의, parathyroid 부갑상샘
p|hyper-|과다, 초과|hyper:과다|hypermobility 과운동성, hypertension 고혈압
p|hypo-|저하, 아래|hypo:저하|hypoglycemia 저혈당증
p|nulli-|없음, 0|nulli:없음|nullipara 미분만부
p|uni-|하나|uni:하나|unilateral 한쪽의
p|mono-|하나, 단일|mono:하나|monoplegia 단일마비
p|bi-|둘, 양쪽|bi:둘|bilateral 양쪽의, bifurcation 갈림
p|di-|둘, 두 배|di:둘|diplegia 양쪽마비
p|tri-|셋|tri:셋|triceps 세갈래근, tricuspid 삼첨판
p|quadri-|넷|quadri:넷|quadriplegia 팔다리마비(사지마비)
p|tetra-|넷|tetra:넷|tetraplegia 팔다리마비
p|multi-|많은|multi:많은|multipara 다산부
*p|poly-|많은, 다수|poly:많은|polyuria 다뇨증, polyneuritis 다발신경염
r|olig/o|적은, 소수|olig:적은|oliguria 소변감소증(핍뇨)
p|macro-|큰|macro:큰|macrocyte 큰적혈구, macrocephaly 대두증
r|megal/o|거대한|megal:거대|megaloblast 거대적혈구모세포
*p|micro-|작은|micro:작은|microsurgery 미세수술, microscope 현미경
p|pan-|전체, 모두|pan:전체|panhysterectomy 자궁전절제술
p|hemi-|반, 절반|hemi:반|hemiplegia 반신마비, hemianopsia 반맹증
p|semi-|반, 부분|semi:반|semicoma 반혼수
p|a-, an-|없음, 아님|a:없음|aphasia 언어상실증, apnea 무호흡, anhidrosis 땀없음증
p|in-, im-|아님(부정)|in:아님|incomplete 불완전, imbalance 불균형, insomnia 불면증
p|anti-|대항, 반대|anti:대항|antibiotic 항생제, antigen 항원
p|contra-|반대|contra:반대|contraception 피임, contralateral 반대쪽의
p|con-, com-|함께|con:함께|congenital 선천성의
p|syn-, sym-|함께, 결합|syn:함께|syndesmosis 인대결합, symmetry 대칭
r|is/o|같은, 동일한|iso:같은|isokinetic 등속성의
r|chron/o|시간, 만성|chron:시간|chronic 만성의
r|tachy-|빠른|tachy:빠른|tachycardia 빠른맥(빈맥)
r|brady-|느린|brady:느린|bradypnea 느린호흡
r|noct/o|밤|noct:밤|nocturia 야간뇨
r|nyct/o|밤, 어두움|nyct:밤|nyctalopia 밤소경증(야맹증)
p|dys-|나쁜, 어려운, 통증|dys:나쁜|dysfunction 기능장애, dyspnea 호흡곤란
p|eu-|좋은, 정상|eu:좋은|eupnea 정상호흡
p|mal-|나쁜, 불량|mal:나쁜|malnutrition 영양실조, malformation 기형, malignant 악성
r|orth/o|곧은, 바른|orth:곧은|orthopedics 정형외과학
r|ne/o|새로운|ne:새로운|neonate 신생아, neoplasm 신생물
r|pseud/o|거짓|pseud:거짓|pseudocyesis 거짓임신(상상임신)
p|dis-|분리, 제거|dis:분리|dissection 해부, disinfection 소독
p|re-|다시, 뒤|re:다시|relapse 재발
p|meta-|변화, 너머|meta:변화|metastasis 전이
p|auto-|자기, 자신|auto:자신|autoimmune 자가면역
p|ultra-|초과, 너머|ultra:너머|ultrasonography 초음파검사
p|per-|~를 통하여|per:통하여|percutaneous 피부경유의
r|chrom/o|색|chrom:색|chromocyte 유색세포
r|erythr/o|붉은, 적색|erythr:붉은|erythrocyte 적혈구
r|cyan/o|푸른, 청색|cyan:푸른|cyanosis 청색증
r|leuk/o|흰, 백색|leuk:흰|leukocyte 백혈구
r|albin/o|흰, 백색|albin:흰|albinism 백색증
r|xanth/o|노란, 황색|xanth:노란|xanthoderma 피부황색증
r|poli/o|회색|poli:회색|poliomyelitis 회색질척수염(소아마비)
r|melan/o|검은, 흑색|melan:검은|melanoma 흑색종
r|purpur/o|자주색|purpur:자주색|purpura 자색반
r|scler/o|단단한, 경화|scler:단단한|scleroderma 피부경화증
r|xer/o|건조한|xer:건조한|xeroderma 피부건조증
r|therm/o|열|therm:열|thermometer 온도계
r|ankyl/o|굽은, 유착, 강직|ankyl:강직|ankylosis 관절굳음(강직)
w|anteflexion|앞굽힘|ante:앞+flexion:굽힘|
w|postoperative|수술 후의|post:뒤+operative:수술의|
w|epidermis|표피|epi:위+dermis:진피|
w|subcutaneous|피부밑의(피하의)|sub:아래+cutane:피부+ous:~의|
w|transfusion|수혈|trans:통과+fusion:붓기|
w|intravenous|정맥 내의|intra:안+ven:정맥+ous:~의|
w|bilateral|양쪽의|bi:둘+later:옆+al:~의|
w|hemiplegia|반신마비(편마비)|hemi:반+plegia:마비|
w|tachycardia|빠른맥(빈맥)|tachy:빠른+card:심장+ia:상태|
w|bradypnea|느린호흡|brady:느린+pnea:호흡|
w|aphasia|언어상실증(실어증)|a:없음+phas:말+ia:상태|
w|antibiotic|항생제|anti:대항+bio:생명+tic:~의|
w|congenital|선천성의|con:함께+genit:출생+al:~의|
w|erythrocyte|적혈구|erythr:붉은+o:결합모음+cyte:세포|
w|leukocyte|백혈구|leuk:흰+o:결합모음+cyte:세포|
w|cyanosis|청색증|cyan:푸른+osis:상태|
w|polyuria|다뇨증|poly:많은+ur:소변+ia:상태|
w|oliguria|소변감소증(핍뇨)|olig:적은+ur:소변+ia:상태|
w|dyspnea|호흡곤란|dys:어려운+pnea:호흡|
w|hypoglycemia|저혈당증|hypo:저하+glyc:당+emia:혈액상태|
w|nyctalopia|야맹증(밤소경증)|nyct:밤+al:~의+opia:시각|
w|melanoma|흑색종|melan:검은+oma:종양|
w|xeroderma|피부건조증|xero:건조한+derma:피부|
w|pseudocyesis|거짓임신(상상임신)|pseudo:거짓+cyesis:임신|
`
});

MT_DATA.push({
  id: 'c02', no: 2, part: '기초', title: '접미사와 복수형', en: 'Suffixes & Plurals',
  intro: [
    '접미사는 용어의 끝에 붙어 질병·증상·수술·검사·형용사의 의미를 만든다.',
    '-tomy(절개) · -ectomy(절제) · -stomy(창냄)를 구분하는 것이 핵심이다.',
    '-gram(기록물) · -graph(기록 기구) · -graphy(기록법), -scope(기구) · -scopy(검사법)도 자주 출제된다.',
    '라틴·그리스어 단수형은 정해진 규칙으로 복수형이 된다 (-a→-ae, -us→-i, -um→-a, -is→-es).'
  ],
  terms: `
s|-sis|병적 상태, 과정|sis:상태|lymphocytosis 림프구증가증
s|-osis|병적 상태, 증가|osis:상태|acidosis 산증, cyanosis 청색증
s|-iasis|병적 상태(형성)|iasis:상태|nephrolithiasis 콩팥돌증(신석증)
s|-esis|과정, 상태|esis:상태|carcinogenesis 발암
s|-ia, -y|상태|ia:상태|pneumonia 폐렴
s|-ism|상태, 과정|ism:상태|hyperthyroidism 갑상샘항진증
*s|-itis|염증|itis:염증|appendicitis 충수염
s|-oma|종양, 덩어리|oma:종양|carcinoma 암종, lipoma 지방종
s|-algia|통증|algia:통증|cephalalgia 두통, arthralgia 관절통
s|-dynia|통증|dynia:통증|gastrodynia 위통증
s|-emia|혈액 상태|emia:혈액상태|anemia 빈혈, hyperglycemia 고혈당
s|-esthesia|감각|esthesia:감각|anesthesia 마취, 무감각
s|-ptosis|처짐, 하수|ptosis:처짐|gastroptosis 위처짐(위하수)
s|-cyesis|임신|cyesis:임신|pseudocyesis 거짓임신
s|-emesis|구토|emesis:구토|hematemesis 토혈
s|-lithiasis|돌, 결석증|lithiasis:결석증|cholelithiasis 쓸개돌증(담석증)
s|-lysis|분해, 용해, 분리|lysis:분해|hemolysis 용혈
s|-cele|탈장, 탈출|cele:탈장|rectocele 곧창자탈출
s|-penia|결핍, 감소|penia:감소|cytopenia 혈구감소증
s|-plasm|형성물|plasm:형성물|neoplasm 신생물
s|-plasia|형성, 발육|plasia:형성|hyperplasia 과다형성(증식)
s|-pathy|질병|pathy:질병|neuropathy 신경병증
s|-malacia|연화, 물러짐|malacia:연화|chondromalacia 연골연화증, osteomalacia 뼈무름증
s|-sclerosis|경화|sclerosis:경화|arteriosclerosis 동맥경화증
s|-megaly|비대, 커짐|megaly:비대|hepatomegaly 간비대, cardiomegaly 심장비대
s|-ectasis|확장|ectasis:확장|bronchiectasis 기관지확장증
s|-stenosis|협착, 좁아짐|stenosis:협착|bronchostenosis 기관지협착증
s|-phobia|공포|phobia:공포|hydrophobia 물공포증(공수병)
s|-stasis|멈춤, 정지|stasis:정지|hemostasis 지혈
s|-staxis|출혈(방울져 떨어짐)|staxis:출혈|epistaxis 코피
s|-pnea|호흡|pnea:호흡|dyspnea 호흡곤란, apnea 무호흡
s|-plexy|발작, 타격|plexy:발작|apoplexy 졸중
s|-plegia|마비|plegia:마비|hemiplegia 반신마비(편마비)
s|-uria|소변 상태|uria:소변|glycosuria 당뇨, hematuria 혈뇨
s|-partum|분만, 출산|partum:분만|postpartum 분만후(산후)
s|-osmia|냄새, 후각|osmia:후각|anosmia 후각상실증
s|-opia|시각|opia:시각|myopia 근시
s|-phagia|먹기, 삼킴|phagia:삼킴|dysphagia 삼킴곤란(연하곤란)
s|-phonia|소리, 발성|phonia:발성|aphonia 소리못냄증(발성불능)
s|-pepsia|소화|pepsia:소화|dyspepsia 소화불량, eupepsia 정상소화
s|-dipsia|갈증|dipsia:갈증|polydipsia 다음다갈증
s|-rrhage|출혈(과다유출)|rrhage:출혈|hemorrhage 출혈
s|-rrhexis|파열|rrhexis:파열|hepatorrhexis 간파열
s|-rrhea|흐름, 분비|rrhea:흐름|rhinorrhea 콧물, diarrhea 설사
*s|-tomy|절개(술)|tomy:절개|gastrotomy 위절개술
*s|-ectomy|절제(술)|ectomy:절제|hepatectomy 간절제술, nephrectomy 신장절제술
*s|-stomy|창냄(술), 인공 구멍|stomy:창냄|colostomy 잘록창자창냄술(결장조루술)
s|-plasty|성형(술)|plasty:성형|rhinoplasty 코성형술
s|-pexy|고정(술)|pexy:고정|nephropexy 콩팥고정술
s|-desis|고정, 유합(술)|desis:유합|arthrodesis 관절고정술
s|-centesis|천자|centesis:천자|lumbocentesis 허리천자, arthrocentesis 관절천자
s|-clysis|세척, 관주|clysis:세척|coloclysis 잘록창자세척
s|-tripsy|분쇄(술)|tripsy:분쇄|cholelithotripsy 쓸개돌분쇄술
s|-rrhaphy|봉합(술)|rrhaphy:봉합|neurorrhaphy 신경봉합술
s|-gram|기록(물)|gram:기록|electromyogram 근전도
s|-graph|기록 기구|graph:기록기|electrocardiograph 심전도기
s|-graphy|기록법, 촬영법|graphy:기록법|electrocardiography 심전도검사, angiography 혈관조영술
s|-opsy|눈으로 보는 검사|opsy:관찰|biopsy 생검
s|-scope|보는 기구(경)|scope:보는기구|endoscope 내시경
s|-scopy|보는 검사법|scopy:검사법|rhinoscopy 코안보개검사, colonoscopy 대장내시경검사
s|-meter|측정 기구|meter:측정기|thermometer 온도계, spirometer 폐활량계
s|-metry|측정법|metry:측정법|audiometry 청력검사
s|-tome|절단 기구|tome:절단기구|dermatome 피부절개기
s|-logy|학문, 연구|logy:학문|cardiology 심장학
s|-logist|전문가, 학자|logist:전문가|histologist 조직학자
s|-iatry|치료, 의학|iatry:치료|psychiatry 정신의학
s|-genic|생성하는, 원인이 되는|genic:생성|carcinogenic 발암성의
s|-oid|~와 닮은|oid:닮은|rheumatoid 류마티스성의
s|-ac, -iac|~의(형용사)|ac:~의|cardiac 심장의
s|-al|~의(형용사)|al:~의|renal 콩팥의
s|-ar|~의(형용사)|ar:~의|muscular 근육의
s|-ary|~의(형용사)|ary:~의|pulmonary 폐의
s|-eal|~의(형용사)|eal:~의|laryngeal 후두의
s|-ic|~의(형용사)|ic:~의|gastric 위의
s|-ory|~의(형용사)|ory:~의|auditory 청각의
s|-ous|~의(형용사)|ous:~의|venous 정맥의
w|appendicitis|충수염(막창자꼬리염)|appendic:막창자꼬리+itis:염증|
w|cephalalgia|두통|cephal:머리+algia:통증|
w|hematemesis|토혈|hemat:혈액+emesis:구토|
w|cholelithiasis|쓸개돌증(담석증)|chole:담즙+lithiasis:결석증|
w|hepatomegaly|간비대|hepat:간+o:결합모음+megaly:비대|
w|arteriosclerosis|동맥경화증|arteri:동맥+o:결합모음+sclerosis:경화|
w|rhinorrhea|콧물(비루)|rhin:코+o:결합모음+rrhea:흐름|
w|gastrectomy|위절제술|gastr:위+ectomy:절제|
w|colostomy|잘록창자창냄술(결장조루술)|col:잘록창자+o:결합모음+stomy:창냄|
w|arthrocentesis|관절천자|arthr:관절+o:결합모음+centesis:천자|
w|neurorrhaphy|신경봉합술|neur:신경+o:결합모음+rrhaphy:봉합|
w|electrocardiography|심전도검사|electr:전기+o:결합모음+cardi:심장+o:결합모음+graphy:기록법|
w|biopsy|생검|bi:생명+opsy:관찰|
w|anosmia|후각상실증|an:없음+osmia:후각|
w|dysphagia|삼킴곤란(연하곤란)|dys:어려운+phagia:삼킴|
w|polydipsia|다음다갈증|poly:많은+dipsia:갈증|
w|bronchiectasis|기관지확장증|bronchi:기관지+ectasis:확장|
w|hemostasis|지혈|hem:혈액+o:결합모음+stasis:정지|
pl|vertebra|척추뼈|vertebrae|-a → -ae
pl|scapula|어깨뼈|scapulae|-a → -ae
pl|patella|무릎뼈|patellae|-a → -ae
pl|bursa|윤활주머니|bursae|-a → -ae
pl|bronchus|기관지|bronchi|-us → -i
pl|alveolus|허파꽈리|alveoli|-us → -i
pl|embolus|색전|emboli|-us → -i
pl|nucleus|핵|nuclei|-us → -i
pl|atrium|심방|atria|-um → -a
pl|bacterium|세균|bacteria|-um → -a
pl|ovum|난자|ova|-um → -a
pl|diagnosis|진단|diagnoses|-is → -es
pl|prognosis|예후|prognoses|-is → -es
pl|psychosis|정신병|psychoses|-is → -es
pl|pelvis|골반|pelves|-is → -es
pl|appendix|막창자꼬리(충수)|appendices|-ix → -ices
pl|cervix|자궁목|cervices|-ix → -ices
pl|cortex|겉질|cortices|-ex → -ices
pl|phalanx|손가락뼈|phalanges|-nx → -nges
pl|larynx|후두|larynges|-nx → -nges
pl|meninx|수막|meninges|-nx → -nges
pl|carcinoma|암종|carcinomata|-oma → -omata (carcinomas도 사용)
pl|sarcoma|육종|sarcomata|-oma → -omata (sarcomas도 사용)
pl|ganglion|신경절|ganglia|-on → -a
pl|spermatozoon|정자|spermatozoa|-on → -a
pl|thorax|가슴|thoraces|-ax → -aces
pl|calyx|콩팥잔|calyces|-yx → -yces
pl|foramen|구멍|foramina|-en → -ina
`
});

MT_DATA.push({
  id: 'c03', no: 3, part: '기초', title: '인체의 구성과 해부학적 용어', en: 'Body Organization',
  intro: [
    '인체는 세포(cell) → 조직(tissue) → 기관(organ) → 계통(system) → 개체(organism) 순으로 구성된다.',
    '조직은 상피조직·결합조직·근육조직·신경조직 4가지로 나뉜다.',
    '몸안은 등쪽몸안(머리안·척수안)과 배쪽몸안(가슴안·배안·골반안)으로 나뉜다.',
    '배는 해부학적으로 9분할, 임상적으로 4분할(RUQ·LUQ·RLQ·LLQ)한다.'
  ],
  terms: `
a|cell|세포||생명체의 구조적·기능적 기본 단위
a|tissue|조직||같은 기능의 세포 집단
a|organ|기관||여러 조직이 모여 일정한 기능을 수행
a|system|계통||관련 기관들의 모임
a|organism|개체(유기체)||
a|cell membrane|세포막||
a|nucleus|핵||DNA를 포함, 세포의 생식·기능을 지시
a|chromosome|염색체||핵 안의 DNA로 이루어진 막대 모양 구조
a|cytoplasm|세포질||핵 밖, 세포막으로 둘러싸인 물질
a|organelle|세포소기관||
a|epithelial tissue|상피조직||기관의 바깥 표면과 안쪽 면을 덮는 조직
a|connective tissue|결합조직||다른 조직을 지지·연결 (뼈, 연골, 혈액, 지방 등)
a|muscle tissue|근육조직||뼈대근·민무늬근·심장근
a|nervous tissue|신경조직||신경세포(neuron)와 신경아교(neuroglia)
a|exocrine gland|외분비샘||도관(duct)을 통해 분비
a|endocrine gland|내분비샘||도관 없이 혈액으로 직접 분비
a|skeletal muscle|뼈대근육(골격근)||가로무늬근, 맘대로근(수의근)
a|smooth muscle|민무늬근육(평활근)||내장근, 제대로근(불수의근)
a|cardiac muscle|심장근육||가로무늬가 있는 제대로근
a|viscera|내장||배안 장기 등 내부 장기
r|aden/o|샘(선)|aden:샘|adenoma 샘종
r|amyl/o|녹말(전분)|amyl:녹말|amylase 녹말분해효소
s|-ase|효소|ase:효소|lipase 지질분해효소, protease 단백분해효소
r|blast/o|싹, 모세포|blast:모세포|leukoblast 백혈구모세포
r|cyt/o|세포|cyt:세포|cytogenesis 세포발생
r|fibr/o|섬유|fibr:섬유|fibrosis 섬유증
r|gen/o|발생, 근원|gen:발생|genetics 유전학
r|gluc/o, glyc/o|포도당, 당|gluc:포도당|glucosuria 당뇨
r|hist/o|조직|hist:조직|histology 조직학
r|hydr/o|물|hydr:물|hydrophilic 친수성의
r|lip/o|지방|lip:지방|lipogenesis 지방형성
r|muc/o|점액|muc:점액|mucosa 점막
r|nucle/o|핵|nucle:핵|nuclear 핵의
r|phag/o|먹다|phag:먹다|phagocyte 포식세포
r|prote/o|단백질|prote:단백질|protease 단백분해효소
r|reticul/o|그물|reticul:그물|reticulum 그물(세망)
r|somat/o|몸, 신체|somat:몸|somatic 몸의
r|abdomin/o|배(복부)|abdomin:배|abdominal 배의
r|brachi/o|팔|brachi:팔|antebrachium 아래팔
r|caud/o|꼬리|caud:꼬리|caudal 꼬리쪽의
r|cephal/o|머리|cephal:머리|cephalic 머리쪽의
r|cervic/o|목, 자궁목|cervic:목|cervical 목의
r|dist/o|먼|dist:먼|distal 먼쪽의
r|later/o|옆, 가쪽|later:옆|lateral 가쪽의
r|lumb/o|허리|lumb:허리|lumbar 허리의
r|ped/o|발 (또는 소아)|ped:발|pedal 발의
r|peritone/o|복막(배막)|peritone:복막|peritoneal 복막의
r|poster/o|뒤|poster:뒤|posterior 뒤쪽의
r|anter/o|앞|anter:앞|anterior 앞쪽의
r|proxim/o|가까운|proxim:가까운|proximal 몸쪽의
r|thorac/o|가슴|thorac:가슴|thoracodynia 가슴통증
r|ventr/o|배쪽|ventr:배쪽|ventral 배쪽의
r|dors/o|등쪽|dors:등|dorsal 등쪽의
a|body cavity|몸안(체강)||내부 장기를 포함한 인체 안의 공간
a|dorsal body cavity|등쪽몸안||머리안 + 척수안
a|ventral body cavity|배쪽몸안||가슴안 + 배안 + 골반안
a|cranial cavity|머리안||뇌가 있는 공간
a|spinal cavity|척수안||척수가 있는 공간
a|thoracic cavity|가슴안||폐, 심장, 식도, 기관 등
a|abdominal cavity|배안||위, 장, 간, 이자, 지라, 콩팥 등
a|pelvic cavity|골반안||방광, 요도, 자궁, 곧창자 등
a|epigastric region|명치부위||9분할 중 윗배 가운데
a|hypochondriac region|갈비밑부위(좌·우)||9분할 중 윗배 양옆
a|umbilical region|배꼽부위||9분할 중 정중앙
a|lateral region|옆구리부위(좌·우)||flank
a|pubic region|두덩부위||9분할 중 아랫배 가운데 (hypogastric region)
a|inguinal region|샅굴부위(좌·우)||9분할 중 아랫배 양옆 (서혜부)
a|right upper quadrant|오른윗배부위||간·쓸개 위치
a|left upper quadrant|왼윗배부위||위·지라 위치
a|right lower quadrant|오른아랫배부위||막창자꼬리(충수) 위치
a|left lower quadrant|왼아랫배부위||구불창자 위치
*b|RUQ|오른윗배부위|right upper quadrant|
*b|LUQ|왼윗배부위|left upper quadrant|
*b|RLQ|오른아랫배부위|right lower quadrant|충수염 압통 부위
*b|LLQ|왼아랫배부위|left lower quadrant|
w|histology|조직학|hist:조직+o:결합모음+logy:학문|
w|adenoma|샘종|aden:샘+oma:종양|
w|phagocyte|포식세포|phag:먹다+o:결합모음+cyte:세포|
w|lipogenesis|지방형성|lip:지방+o:결합모음+genesis:생성|
w|hyperplasia|과다형성(증식)|hyper:과다+plasia:형성|
w|retroperitoneal|복막뒤의|retro:뒤+peritone:복막+al:~의|
w|thoracodynia|가슴통증|thorac:가슴+o:결합모음+dynia:통증|
`
});

MT_DATA.push({
  id: 'c04', no: 4, part: '기초', title: '인체의 면·위치·방향·움직임', en: 'Planes, Directions & Movements',
  intro: [
    '해부학적 자세: 똑바로 서서 얼굴은 정면, 팔은 몸통 옆에 두고 손바닥은 앞을 향한 자세.',
    '시상면(좌·우), 이마면=관상면(앞·뒤), 가로면=수평면(위·아래)으로 인체를 나눈다.',
    '정중시상면(midsagittal plane)은 인체를 좌우 대칭으로 나누는 면이다.',
    '움직임 용어는 반대 개념끼리 짝지어 외우자: 굽힘↔폄, 벌림↔모음, 엎침↔뒤침, 안쪽번짐↔가쪽번짐.'
  ],
  terms: `
a|anatomical position|해부학적 자세||서서 정면을 보고 손바닥이 앞을 향한 자세
*a|sagittal plane|시상면||인체를 좌·우로 나누는 수직면
*a|midsagittal plane|정중시상면(정중면)||좌·우를 대칭으로 나누는 면 (median plane)
*a|frontal plane|이마면(관상면)||인체를 앞·뒤로 나누는 면 (coronal plane)
*a|transverse plane|가로면(수평면)||인체를 위·아래로 나누는 면 (horizontal plane)
a|supine|바로누운자세||얼굴과 배가 위를 향함
a|prone|엎드린자세||얼굴과 배가 아래를 향함
a|superior|위쪽||머리 방향
a|inferior|아래쪽||발 방향
a|cranial|머리쪽||
a|caudal|꼬리쪽||
a|anterior|앞쪽||= ventral
a|posterior|뒤쪽||= dorsal
a|ventral|배쪽||
a|dorsal|등쪽||
a|medial|안쪽||정중면에 가까운 쪽
a|lateral|가쪽||정중면에서 먼 쪽
a|proximal|몸쪽||몸통(부착점)에 가까운 쪽
a|distal|먼쪽||몸통(부착점)에서 먼 쪽
a|superficial|얕은||몸 표면에 가까운
a|deep|깊은||몸 표면에서 먼
a|ipsilateral|같은쪽||
a|contralateral|반대쪽||
a|flexion|굽힘||관절의 각도가 작아지는 운동
a|extension|폄||관절의 각도가 커지는 운동
a|hyperextension|과다폄||
a|abduction|벌림||정중면에서 멀어지는 운동
a|adduction|모음||정중면으로 가까워지는 운동
a|rotation|돌림(회전)||긴 축을 중심으로 도는 운동
a|circumduction|휘돌림||원을 그리는 운동
a|pronation|엎침||손바닥이 아래(뒤)를 향하도록
a|supination|뒤침||손바닥이 위(앞)를 향하도록
a|inversion|안쪽번짐||발바닥이 안쪽을 향함
a|eversion|가쪽번짐||발바닥이 바깥쪽을 향함
a|protraction|내밈||앞으로 내미는 운동
a|retraction|뒤당김||뒤로 당기는 운동
a|elevation|올림||
a|depression|내림||
a|dorsiflexion|발등굽힘||발등을 정강이 쪽으로
a|plantar flexion|발바닥굽힘||발끝을 아래로
b|AE|팔꿉 위|above elbow|절단 부위 표기
b|BE|팔꿉 아래|below elbow|
b|AK|무릎 위|above knee|
b|BK|무릎 아래|below knee|
b|AP|앞뒤방향|anterior-posterior|X선 촬영 방향
b|PA|뒤앞방향|posterior-anterior|흉부 X선 기본 방향
b|LE|다리(하지)|lower extremity|
b|UE|팔(상지)|upper extremity|
b|Lt.|왼쪽|left|
b|Rt.|오른쪽|right|
b|preop|수술 전|preoperative|
b|postop|수술 후|postoperative|
b|ROM|관절가동범위|range of motion|
w|contralateral|반대쪽의|contra:반대+later:옆+al:~의|
w|ipsilateral|같은쪽의|ipsi:같은+later:옆+al:~의|
w|dorsiflexion|발등굽힘|dorsi:등+flexion:굽힘|
w|hyperextension|과다폄|hyper:과다+extension:폄|
`
});

export default MT_DATA;
