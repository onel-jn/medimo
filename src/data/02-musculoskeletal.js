const MT_DATA = [];

MT_DATA.push({
  id: 'c05', no: 5, part: '계통', title: '뼈대계통', en: 'Skeletal System', fig: 'skeleton',
  intro: [
    '뼈대계통의 기능: 지지, 보호, 지렛대(운동), 무기질(칼슘·인) 저장, 조혈(뼈속질).',
    '성인의 뼈는 206개이며 모양에 따라 긴뼈·짧은뼈·납작뼈·불규칙뼈·종자뼈로 나눈다.',
    '긴뼈는 뼈몸통(diaphysis)과 뼈끝(epiphysis), 성장판인 뼈끝판(epiphyseal plate)으로 구성된다.',
    '척주: 목뼈 7(C1–C7) · 등뼈 12(T1–T12) · 허리뼈 5(L1–L5) · 엉치뼈 · 꼬리뼈.'
  ],
  terms: `
r|oste/o|뼈|oste:뼈|osteoarthritis 뼈관절염
r|spondyl/o|척추|spondyl:척추|spondylolysis 척추분리증
r|vertebr/o|척추뼈|vertebr:척추뼈|paravertebral 척추 옆의
r|cost/o|갈비뼈|cost:갈비뼈|costochondral 갈비연골의
r|chondr/o|연골|chondr:연골|chondromalacia 연골연화증
r|crani/o|머리뼈|crani:머리뼈|craniotomy 머리뼈절개술
r|pelv/i|골반|pelv:골반|pelvimetry 골반계측
r|ili/o|엉덩뼈|ili:엉덩뼈|iliopelvic 엉덩골반의
r|sacr/o|엉치뼈|sacr:엉치뼈|sacrodynia 엉치통증
r|coccyg/o|꼬리뼈|coccyg:꼬리뼈|coccygodynia 꼬리뼈통증
r|myel/o|뼈속질(골수), 척수|myel:골수|osteomyelitis 골수염
r|stern/o|복장뼈|stern:복장뼈|sternal 복장뼈의
r|lamin/o|척추고리판|lamin:고리판|laminectomy 고리판절제술
r|kyph/o|굽은(혹)|kyph:굽은|kyphosis 척주뒤굽음증
r|lord/o|앞으로 굽은|lord:앞굽은|lordosis 척주앞굽음증
r|scoli/o|휜, 굽은|scoli:휜|scoliosis 척주옆굽음증
a|long bone|긴뼈||위팔뼈, 넙다리뼈, 정강뼈 등
a|short bone|짧은뼈||손목뼈, 발목뼈
a|flat bone|납작뼈||복장뼈, 머리뼈, 어깨뼈
a|irregular bone|불규칙뼈||척추뼈, 얼굴뼈
a|sesamoid bone|종자뼈||무릎뼈가 대표적
a|compact bone|치밀뼈||뼈의 단단한 바깥층
a|spongy bone|갯솜뼈(해면뼈)||뼈 안쪽의 그물 구조
a|diaphysis|뼈몸통||긴뼈의 몸통(shaft)
a|epiphysis|뼈끝||긴뼈의 양쪽 끝
a|epiphyseal plate|뼈끝판(성장판)||뼈의 길이 성장이 일어나는 곳
a|periosteum|뼈막(골막)||뼈를 싸는 결합조직막
a|endosteum|뼈속막||뼈속질공간 내벽의 막
a|medullary cavity|뼈속질공간(골수강)||골수가 들어 있는 공간
a|red marrow|적색골수||조혈 작용
a|yellow marrow|황색골수||지방 저장
a|tubercle|결절||뼈의 작은 돌기
a|condyle|관절융기||관절을 이루는 둥근 돌기
a|fossa|오목||뼈의 움푹한 곳
a|foramen|구멍||혈관·신경이 지나는 구멍
a|frontal bone|이마뼈||
a|parietal bone|마루뼈||
a|temporal bone|관자뼈||
a|occipital bone|뒤통수뼈||
a|sphenoid bone|나비뼈||
a|ethmoid bone|벌집뼈||
a|nasal bone|코뼈||
a|zygomatic bone|광대뼈||
a|lacrimal bone|눈물뼈||
a|vomer|보습뼈||코중격을 이루는 뼈
a|maxilla|위턱뼈||
a|mandible|아래턱뼈||
a|palatine bone|입천장뼈||
a|hyoid bone|목뿔뼈||
a|coronal suture|관상봉합||이마뼈와 마루뼈 사이
a|lambdoid suture|시옷봉합||마루뼈와 뒤통수뼈 사이
a|cervical vertebrae|목뼈||7개 (C1 고리뼈 atlas, C2 중쇠뼈 axis)
a|thoracic vertebrae|등뼈||12개
a|lumbar vertebrae|허리뼈||5개
a|sacrum|엉치뼈||5개가 융합
a|coccyx|꼬리뼈||3–5개가 융합
a|sternum|복장뼈||자루·몸통·칼돌기로 구성
a|xiphoid process|칼돌기||복장뼈 아래끝
a|thoracic cage|가슴우리||등뼈 12쌍·갈비뼈 12쌍·복장뼈
a|true rib|참갈비뼈||1–7번, 복장뼈에 직접 연결
a|false rib|거짓갈비뼈||8–12번
a|floating rib|뜬갈비뼈||11–12번, 앞쪽 끝이 자유로움
a|clavicle|빗장뼈||가장 먼저 뼈형성이 시작되는 뼈
a|scapula|어깨뼈||
a|humerus|위팔뼈||
a|radius|노뼈||아래팔 엄지쪽
a|ulna|자뼈||아래팔 새끼손가락쪽
a|carpal bones|손목뼈||8개
a|metacarpal bones|손허리뼈||5개
a|phalanges|손가락뼈·발가락뼈||각 14개
a|pelvis|골반||볼기뼈 + 엉치뼈 + 꼬리뼈
a|hip bone|볼기뼈||엉덩뼈·두덩뼈·궁둥뼈가 융합
a|ilium|엉덩뼈||ileum(돌창자)과 철자 주의
a|ischium|궁둥뼈||
a|pubis|두덩뼈||
a|pubic symphysis|두덩결합||
a|femur|넙다리뼈||인체에서 가장 긴 뼈
a|patella|무릎뼈||가장 큰 종자뼈
a|tibia|정강뼈||종아리 안쪽
a|fibula|종아리뼈||종아리 바깥쪽
a|tarsal bones|발목뼈||7개 (목말뼈, 발꿈치뼈 등)
a|talus|목말뼈||
a|calcaneus|발꿈치뼈||
a|metatarsal bones|발허리뼈||
d|osteoporosis|뼈엉성증(골다공증)|oste:뼈+o:결합모음+por:구멍+osis:상태|T-score로 정도를 평가
d|osteomalacia|뼈무름증(골연화증)|oste:뼈+o:결합모음+malacia:연화|소아에서는 구루병(rickets)
d|rickets|구루병||소아의 비타민 D 결핍성 뼈무름증
d|osteomyelitis|골수염|oste:뼈+o:결합모음+myel:골수+itis:염증|
d|fracture|골절||
d|closed fracture|폐쇄골절||피부 상처가 없는 단순 골절
d|open fracture|개방골절||피부를 뚫고 나온 골절 (compound fracture)
d|comminuted fracture|분쇄골절||뼈가 여러 조각으로 부서짐
d|greenstick fracture|생나무골절||한쪽만 부러지고 휨, 소아에 흔함
d|compression fracture|압박골절||척추에서 흔함
d|spiral fracture|나선골절||비틀림 손상
d|impacted fracture|감입골절||뼛조각이 다른 뼛조각에 박힘
d|oblique fracture|경사골절||
d|transverse fracture|가로골절||뼈의 긴축과 90도
d|Colles' fracture|콜리스골절||노뼈 아래끝 골절
d|Pott's fracture|포트골절||종아리뼈 아래끝(발목) 골절
d|scoliosis|척주옆굽음증(측만증)|scoli:휜+osis:상태|
d|kyphosis|척주뒤굽음증(후만증)|kyph:굽은+osis:상태|
d|lordosis|척주앞굽음증(전만증)|lord:앞굽은+osis:상태|
d|ankylosing spondylitis|강직척추염|ankyl:강직+spondyl:척추+itis:염증|
d|spondylolysis|척추분리증|spondyl:척추+o:결합모음+lysis:분리|
y|ostealgia|뼈통증|oste:뼈+algia:통증|
y|coccygodynia|꼬리뼈통증|coccyg:꼬리뼈+o:결합모음+dynia:통증|
y|lumbago|허리통증(요통)||
y|crepitation|비빔소리(염발음)||골절 부위가 마찰하는 소리
d|osteopathy|뼈병증|oste:뼈+o:결합모음+pathy:질병|
a|callus|애벌뼈(가골)||골절 치유 중 생기는 뼈
d|delayed union|지연유합||
d|nonunion|불유합||
d|malunion|부정유합||잘못된 위치로 붙음
t|reduction|맞춤(정복)||골절된 뼈를 제자리로
t|closed reduction|비관혈적 정복(폐쇄정복)||
t|open reduction|관혈적 정복(개방정복)||
t|internal fixation|내부고정||
t|external fixation|외부고정||
t|laminectomy|고리판절제술(척추후궁절제술)|lamin:고리판+ectomy:절제|
t|osteotomy|뼈자름술(절골술)|oste:뼈+o:결합모음+tomy:절개|
t|sequestrectomy|부골절제술|sequestr:부골+ectomy:절제|죽은뼈 제거
t|osteoclasis|뼈부숨술(절골술)|oste:뼈+o:결합모음+clasis:부숨|
t|amputation|절단||
t|bone graft|뼈이식(골이식)||
t|splint|덧대(부목)||
t|cast|석고붕대(깁스)||
x|bone scan|뼈스캔||방사성 동위원소 주사 후 촬영
x|bone densitometry|골밀도검사||T-score로 골다공증 판정
b|Fx|골절|fracture|
b|OA|뼈관절염|osteoarthritis|
b|Dx|진단|diagnosis|
b|ORIF|개방정복 내부고정|open reduction internal fixation|
b|OREF|개방정복 외부고정|open reduction external fixation|
b|C1–C7|목뼈 1–7번|cervical vertebrae|
b|T1–T12|등뼈 1–12번|thoracic vertebrae|
b|L1–L5|허리뼈 1–5번|lumbar vertebrae|
b|BMD|골밀도|bone mineral density|
`
});

MT_DATA.push({
  id: 'c06', no: 6, part: '계통', title: '관절계통', en: 'Joints',
  intro: [
    '관절은 움직임 정도에 따라 움직관절(가동)·좀움직관절(반관절)·못움직관절(부동)로 나눈다.',
    '구조에 따라 섬유관절·연골관절·윤활관절로 나눈다.',
    '윤활관절 종류: 평면·경첩·중쇠·안장·타원·절구관절.',
    '염좌(sprain)는 인대 손상, 좌상(strain)은 근육·힘줄 손상이다.'
  ],
  terms: `
r|arthr/o|관절|arthr:관절|arthrocentesis 관절천자
r|articul/o|관절|articul:관절|articular 관절의
r|ten/o, tend/o|힘줄|ten:힘줄|tendonitis 힘줄염
r|tendin/o|힘줄|tendin:힘줄|tendinosuture 힘줄봉합
r|desm/o|인대|desm:인대|desmodynia 인대통
r|ligament/o|인대|ligament:인대|ligamentopexy 인대고정술
r|burs/o|윤활주머니|burs:윤활주머니|bursitis 윤활주머니염
r|synov/o|윤활막|synov:윤활막|synovitis 윤활막염
r|menisc/o|반달연골|menisc:반달|meniscectomy 반달연골절제술
a|joint|관절||articulation
a|diarthrosis|움직관절(가동관절)||자유롭게 움직임
a|amphiarthrosis|좀움직관절(반관절)||약간 움직임
a|synarthrosis|못움직관절(부동관절)||움직이지 않음
a|fibrous joint|섬유관절||
a|cartilaginous joint|연골관절||
a|synovial joint|윤활관절||관절주머니·윤활막·윤활액이 있음
a|plane joint|평면관절||미끄럼관절(gliding joint)
a|hinge joint|경첩관절||팔꿉관절, 손가락뼈사이관절
a|pivot joint|중쇠관절||고리중쇠관절
a|saddle joint|안장관절||엄지손가락 손목손허리관절
a|ellipsoidal joint|타원관절||융기관절, 노손목관절
a|ball and socket joint|절구관절||어깨관절, 엉덩관절
a|suture|봉합||머리뼈 사이의 섬유관절
a|syndesmosis|인대결합||
a|gomphosis|못박이관절||치아와 턱뼈
a|symphysis|섬유연골결합||두덩결합
a|synchondrosis|유리연골결합||
a|joint capsule|관절주머니||
a|synovial membrane|윤활막||
a|synovial fluid|윤활액||
a|bursa|윤활주머니||마찰을 줄이는 주머니
a|meniscus|반달(연골)||무릎관절 안의 섬유연골
a|ligament|인대||뼈와 뼈를 연결
a|tendon|힘줄(건)||근육과 뼈를 연결
a|aponeurosis|널힘줄(건막)||
a|cartilage|연골||
a|hyaline cartilage|유리연골||
a|fibrous cartilage|섬유연골||
a|elastic cartilage|탄력연골||
a|intervertebral disc|척추사이원반(추간판)||
a|temporomandibular joint|턱관절||TMJ
a|atlantoaxial joint|고리중쇠관절||C1–C2
a|sacroiliac joint|엉치엉덩관절||
a|sternoclavicular joint|복장빗장관절||
a|shoulder joint|어깨관절||
a|elbow joint|팔꿉관절||
a|wrist joint|손목관절||노손목관절
a|hip joint|엉덩관절||
a|knee joint|무릎관절||
a|ankle joint|발목관절||
d|arthritis|관절염|arthr:관절+itis:염증|
*d|rheumatoid arthritis|류마티스관절염||자가면역성 만성 관절염, RA
d|degenerative arthritis|퇴행관절염||= osteoarthritis
d|gout|통풍||요산이 관절에 침착
d|gouty arthritis|통풍관절염||
d|ankylosis|관절굳음(관절강직)|ankyl:강직+osis:상태|
y|arthralgia|관절통|arthr:관절+algia:통증|
y|arthrodynia|관절통증|arthr:관절+o:결합모음+dynia:통증|
d|arthropathy|관절병증|arthr:관절+o:결합모음+pathy:질병|
d|arthrosclerosis|관절경화증|arthr:관절+o:결합모음+sclerosis:경화|
d|arthrolithiasis|관절돌증|arthr:관절+o:결합모음+lithiasis:결석증|
d|arthrochalasis|관절이완|arthr:관절+o:결합모음+chalasis:이완|
d|hemarthrosis|혈관절증|hem:혈액+arthr:관절+osis:상태|관절 안 출혈
d|hydrarthrosis|물관절증(관절수종)|hydr:물+arthr:관절+osis:상태|
d|chondritis|연골염|chondr:연골+itis:염증|
d|chondroma|연골종|chondr:연골+oma:종양|양성
d|chondrosarcoma|연골육종|chondr:연골+o:결합모음+sarcoma:육종|악성
d|bursitis|윤활주머니염|burs:윤활주머니+itis:염증|
d|synovitis|윤활막염|synov:윤활막+itis:염증|
d|tenosynovitis|힘줄윤활막염(건초염)|ten:힘줄+o:결합모음+synov:윤활막+itis:염증|
d|tendonitis|힘줄염(건염)|tendon:힘줄+itis:염증|
d|bunion|엄지건막류||엄지발가락 관절의 변형
d|carpal tunnel syndrome|손목굴증후군||정중신경 압박, CTS
d|dislocation|탈구||관절면이 어긋남
d|subluxation|아탈구||불완전 탈구
d|frozen shoulder|굳은어깨(오십견)||유착관절주머니염
d|herniated intervertebral disc|척추사이원반탈출증(추간판탈출증)||HIVD
d|sprain|삠(염좌)||인대 손상
d|strain|좌상||근육·힘줄이 늘어나거나 찢어짐
d|tennis elbow|테니스팔꿈치||가쪽위관절융기염
t|arthrocentesis|관절천자|arthr:관절+o:결합모음+centesis:천자|
t|arthroscopy|관절경검사|arthr:관절+o:결합모음+scopy:검사법|
t|arthroplasty|관절성형술|arthr:관절+o:결합모음+plasty:성형|인공관절치환술 포함
t|arthrodesis|관절고정술|arthr:관절+o:결합모음+desis:유합|
t|arthrectomy|관절절제술|arthr:관절+ectomy:절제|
t|chondrectomy|연골절제술|chondr:연골+ectomy:절제|
t|bunionectomy|엄지건막류절제술|bunion:엄지건막류+ectomy:절제|
t|meniscectomy|반달연골절제술|menisc:반달+ectomy:절제|
t|tenorrhaphy|힘줄봉합술|ten:힘줄+o:결합모음+rrhaphy:봉합|
b|RA|류마티스관절염|rheumatoid arthritis|
b|TMJ|턱관절|temporomandibular joint|
b|HIVD|추간판탈출증|herniated intervertebral disc|
b|CTS|손목굴증후군|carpal tunnel syndrome|
b|TKR|무릎관절전치환술|total knee replacement|
b|THR|엉덩관절전치환술|total hip replacement|
`
});

MT_DATA.push({
  id: 'c07', no: 7, part: '계통', title: '근육계통', en: 'Muscular System',
  intro: [
    '근육은 뼈대근(가로무늬·맘대로근), 내장근(민무늬·제대로근), 심장근으로 나뉜다.',
    '이는곳(origin)은 움직이지 않는 뼈, 닿는곳(insertion)은 움직이는 뼈에 붙는다.',
    '작용근(agonist)·대항근(antagonist)·협동근(synergist)·고정근(fixator)으로 작용을 구분한다.',
    '근육 이름은 크기·모양·작용·위치·섬유 방향·이는곳 개수 등으로 붙인다 (예: biceps = 두갈래).'
  ],
  terms: `
r|my/o, myos/o|근육|my:근육|myalgia 근육통, myositis 근염
r|muscul/o|근육|muscul:근육|muscular 근육의
r|leiomy/o|민무늬근|leiomy:민무늬근|leiomyoma 민무늬근종
r|rhabdomy/o|가로무늬근|rhabdomy:가로무늬근|rhabdomyolysis 가로무늬근융해
r|myocardi/o|심장근|myocardi:심장근|myocardial 심장근의
r|fasci/o|근막|fasci:근막|fasciectomy 근막절제술
r|sarc/o|살, 결합조직|sarc:살|sarcomere 근육원섬유마디
r|dactyl/o|손가락, 발가락|dactyl:손가락|syndactyly 합지증
r|digit/o|손가락, 발가락|digit:손가락|digital 손가락의
r|ton/o|긴장|ton:긴장|dystonia 근육긴장이상
r|kinesi/o|운동|kinesi:운동|kinesiology 운동학
s|-trophy|발육, 영양|trophy:발육|atrophy 위축, hypertrophy 비대
s|-asthenia|무력, 약함|asthenia:무력|myasthenia 근무력증
a|origin|이는곳||근육의 움직이지 않는 쪽 부착부
a|insertion|닿는곳||근육의 움직이는 쪽 부착부
a|agonist|작용근||주로 움직임을 일으키는 근육
a|antagonist|대항근||작용근과 반대로 작용
a|synergist|협동근||작용근을 돕는 근육
a|fixator|고정근||
a|fascicle|근다발||
a|muscle fiber|근섬유(근세포)||
a|myofibril|근원섬유||
a|muscle tone|근육긴장||
a|platysma|넓은목근||
*a|sternocleidomastoid|목빗근||복장뼈·빗장뼈 → 꼭지돌기
a|trapezius|등세모근||
a|latissimus dorsi|넓은등근||
a|levator scapulae|어깨올림근||
a|rhomboid|마름근||
a|erector spinae|척주세움근||
a|pectoralis major|큰가슴근||
a|serratus anterior|앞톱니근||마비 시 날개어깨뼈
a|rectus abdominis|배곧은근||
a|external oblique|배바깥빗근||
a|transverse abdominis|배가로근||
a|diaphragm|가로막(횡격막)||주된 호흡근
a|deltoid|어깨세모근||
a|supraspinatus|가시위근||돌림근띠(회전근개) 구성
a|infraspinatus|가시아래근||
a|teres minor|작은원근||
a|biceps brachii|위팔두갈래근||팔꿉 굽힘
a|triceps brachii|위팔세갈래근||팔꿉 폄
a|brachialis|위팔근||
a|brachioradialis|위팔노근||
a|pronator teres|원엎침근||
a|supinator|뒤침근||
a|iliopsoas|엉덩허리근||큰허리근 + 엉덩근
a|gluteus maximus|큰볼기근||
a|gluteus medius|중간볼기근||
a|sartorius|넙다리빗근||인체에서 가장 긴 근육
a|quadriceps femoris|넙다리네갈래근||무릎 폄
a|hamstrings|넙다리뒤근||넙다리두갈래근·반힘줄근·반막근
a|gracilis|두덩정강근||
a|tibialis anterior|앞정강근||
a|gastrocnemius|장딴지근||
a|soleus|가자미근||
a|Achilles tendon|아킬레스힘줄(발꿈치힘줄)||가장 크고 두꺼운 힘줄
a|rotator cuff|돌림근띠(회전근개)||
d|atrophy|위축|a:없음+trophy:발육|근육 크기 감소
d|hypertrophy|비대|hyper:과다+trophy:발육|
d|contracture|구축||근육이 짧아져 굳음
y|cramp|경련(쥐)||
d|dystonia|근육긴장이상|dys:나쁜+ton:긴장+ia:상태|
y|myalgia|근육통|my:근육+algia:통증|
d|fibromyalgia|섬유근육통|fibr:섬유+o:결합모음+my:근육+algia:통증|
d|myositis|근염|myos:근육+itis:염증|
y|myoclonus|근간대경련||
y|tremor|떨림||
d|myasthenia gravis|중증근무력증|my:근육+asthenia:무력|
d|muscular dystrophy|근육퇴행위축(근이영양증)|dys:나쁜+trophy:발육|
d|rhabdomyolysis|가로무늬근융해|rhabdomy:가로무늬근+o:결합모음+lysis:분해|
d|amyotrophic lateral sclerosis|근육위축가쪽경화증(루게릭병)|a:없음+my:근육+o:결합모음+troph:발육+ic:~의|ALS
d|Dupuytren's contracture|뒤퓌트랑구축||손바닥 근막의 구축
d|torticollis|기운목(사경)||
d|Achilles tendon rupture|아킬레스힘줄파열||
d|rotator cuff tear|돌림근띠파열||
d|leiomyoma|민무늬근종|leiomy:민무늬근+oma:종양|
d|rhabdomyosarcoma|가로무늬근육종|rhabdomy:가로무늬근+o:결합모음+sarcoma:육종|
t|myorrhaphy|근육봉합술|my:근육+o:결합모음+rrhaphy:봉합|
t|fasciectomy|근막절제술|fasci:근막+ectomy:절제|
t|tenotomy|힘줄절개술|ten:힘줄+o:결합모음+tomy:절개|
x|electromyography|근전도검사|electr:전기+o:결합모음+my:근육+o:결합모음+graphy:기록법|EMG
b|EMG|근전도검사|electromyography|
b|ALS|근육위축가쪽경화증|amyotrophic lateral sclerosis|
b|DTR|깊은힘줄반사|deep tendon reflex|
b|MMT|도수근력검사|manual muscle test|
`
});

MT_DATA.push({
  id: 'c08', no: 8, part: '계통', title: '신경계통', en: 'Nervous System', fig: 'brain',
  intro: [
    '신경계통은 중추신경계통(뇌·척수)과 말초신경계통(뇌신경 12쌍·척수신경 31쌍)으로 나뉜다.',
    '뇌척수막(meninges)은 바깥부터 경질막 → 거미막 → 연질막 순이다.',
    '뇌는 대뇌·사이뇌(시상·시상하부)·뇌줄기(중간뇌·다리뇌·숨뇌)·소뇌로 구성된다.',
    '자율신경계통은 교감신경(긴장·흥분)과 부교감신경(휴식·소화)으로 길항 작용한다.'
  ],
  terms: `
*r|neur/o|신경|neur:신경|neuroma 신경종, neuralgia 신경통
r|cerebr/o|대뇌|cerebr:대뇌|cerebral 대뇌의
r|cerebell/o|소뇌|cerebell:소뇌|cerebellitis 소뇌염
r|encephal/o|뇌|encephal:뇌|encephalitis 뇌염
r|mening/o|뇌척수막|mening:수막|meningitis 수막염
r|dur/o|경질막|dur:경질막|subdural 경질막밑의
r|myel/o|척수, 골수|myel:척수|myelitis 척수염
r|crani/o|머리뼈|crani:머리뼈|cranioplasty 머리뼈성형술
r|gangli/o|신경절|gangli:신경절|ganglionitis 신경절염
r|radicul/o|신경뿌리|radicul:신경뿌리|radiculitis 신경뿌리염
r|gli/o|신경아교|gli:신경아교|glioma 신경아교종
r|thalam/o|시상|thalam:시상|thalamic 시상의
r|psych/o|정신|psych:정신|psychology 심리학
s|-phasia|말하기|phasia:말|aphasia 언어상실증
s|-paresis|부분마비(불완전마비)|paresis:부분마비|hemiparesis 반신불완전마비
s|-lepsy|발작|lepsy:발작|epilepsy 뇌전증, narcolepsy 기면증
s|-taxia|조정, 협조|taxia:조정|ataxia 실조
s|-esthesia|감각|esthesia:감각|paresthesia 감각이상
*a|central nervous system|중추신경계통||뇌 + 척수, CNS
*a|peripheral nervous system|말초신경계통||뇌신경 + 척수신경, PNS
a|autonomic nervous system|자율신경계통||
a|sympathetic nerve|교감신경||
a|parasympathetic nerve|부교감신경||
a|neuron|신경세포||
a|dendrite|가지돌기||자극을 받아들임
a|axon|축삭||자극을 전달
a|myelin sheath|말이집(수초)||
a|synapse|연접(시냅스)||
a|neuroglia|신경아교세포||
a|astrocyte|별아교세포||
a|afferent neuron|들신경세포(감각신경)||
a|efferent neuron|날신경세포(운동신경)||
a|meninges|뇌척수막||
a|dura mater|경질막||가장 바깥층
a|arachnoid|거미막||중간층
a|pia mater|연질막||가장 안쪽층
a|cerebrum|대뇌||
a|cerebral cortex|대뇌겉질||
a|gyrus|이랑||
a|sulcus|고랑||
a|frontal lobe|이마엽||운동·사고
a|parietal lobe|마루엽||감각
a|temporal lobe|관자엽||청각
a|occipital lobe|뒤통수엽||시각
a|ventricle|뇌실||뇌척수액이 차 있는 공간
a|basal ganglia|바닥핵||
a|diencephalon|사이뇌||
a|thalamus|시상||감각의 중계소
a|hypothalamus|시상하부||체온·식욕·호르몬 조절
a|brain stem|뇌줄기||중간뇌·다리뇌·숨뇌
a|midbrain|중간뇌||
a|pons|다리뇌||
a|medulla oblongata|숨뇌(연수)||호흡·순환 중추
a|cerebellum|소뇌||평형·운동 조절
a|spinal cord|척수||
a|cerebrospinal fluid|뇌척수액||CSF
a|gray matter|회색질||
a|white matter|백질||
a|cranial nerves|뇌신경||12쌍
a|spinal nerves|척수신경||31쌍
a|olfactory nerve|후각신경||제1뇌신경
a|optic nerve|시각신경||제2뇌신경
a|oculomotor nerve|눈돌림신경||제3뇌신경
a|trochlear nerve|도르래신경||제4뇌신경
a|trigeminal nerve|삼차신경||제5뇌신경
a|abducens nerve|갓돌림신경||제6뇌신경
a|facial nerve|얼굴신경||제7뇌신경
a|vestibulocochlear nerve|속귀신경||제8뇌신경
a|glossopharyngeal nerve|혀인두신경||제9뇌신경
a|vagus nerve|미주신경||제10뇌신경
a|accessory nerve|더부신경||제11뇌신경
a|hypoglossal nerve|혀밑신경||제12뇌신경
d|Alzheimer's disease|알츠하이머병||
d|anencephaly|무뇌증|an:없음+encephal:뇌+y:상태|
d|aphasia|언어상실증(실어증)|a:없음+phasia:말|
d|ataxia|실조(조화운동불능)|a:없음+taxia:조정|
d|Bell's palsy|벨마비||얼굴신경마비
d|cerebral hemorrhage|뇌출혈||
d|cerebral infarction|뇌경색증||
d|cerebral palsy|뇌성마비||CP
d|stroke|뇌졸중||CVA
d|transient ischemic attack|일과성허혈발작||TIA
y|coma|혼수||
y|stupor|혼미||
d|dementia|치매||
d|encephalitis|뇌염|encephal:뇌+itis:염증|
d|meningitis|수막염|mening:수막+itis:염증|
d|epilepsy|뇌전증(간질)|epi:위+lepsy:발작|
d|hydrocephalus|물뇌증(수두증)|hydr:물+o:결합모음+cephal:머리+us:상태|
d|hemiplegia|반신마비(편마비)|hemi:반+plegia:마비|
d|paraplegia|하반신마비|para:곁+plegia:마비|
d|quadriplegia|사지마비|quadri:넷+plegia:마비|
d|multiple sclerosis|다발경화증||MS
d|Parkinson's disease|파킨슨병||
d|subdural hematoma|경질막밑혈종(경막하혈종)|sub:아래+dur:경질막+al:~의|
d|neuralgia|신경통|neur:신경+algia:통증|
d|neuropathy|신경병증|neur:신경+o:결합모음+pathy:질병|
d|glioma|신경아교종|gli:신경아교+oma:종양|
d|narcolepsy|기면증|narc:잠+o:결합모음+lepsy:발작|
y|paresthesia|감각이상|par:이상+esthesia:감각|
y|syncope|실신||
y|vertigo|현기증||
t|craniotomy|머리뼈절개술|crani:머리뼈+o:결합모음+tomy:절개|
t|cranioplasty|머리뼈성형술|crani:머리뼈+o:결합모음+plasty:성형|
t|neurorrhaphy|신경봉합술|neur:신경+o:결합모음+rrhaphy:봉합|
t|lumbar puncture|허리천자(요추천자)||뇌척수액 채취
x|cerebral angiography|뇌혈관조영술||
x|electroencephalography|뇌파검사|electr:전기+o:결합모음+encephal:뇌+o:결합모음+graphy:기록법|EEG
x|Babinski sign|바빈스키징후||상위운동신경원 손상 시 양성
x|deep tendon reflex|깊은힘줄반사||DTR
x|Glasgow coma scale|글래스고혼수척도||의식수준 평가, GCS
x|two-point discrimination|두점식별검사||
b|CNS|중추신경계통|central nervous system|
b|PNS|말초신경계통|peripheral nervous system|
b|ANS|자율신경계통|autonomic nervous system|
b|CSF|뇌척수액|cerebrospinal fluid|
b|CVA|뇌혈관사고(뇌졸중)|cerebrovascular accident|
b|TIA|일과성허혈발작|transient ischemic attack|
b|CP|뇌성마비|cerebral palsy|
b|MS|다발경화증|multiple sclerosis|
b|AD|알츠하이머병|Alzheimer's disease|
b|EEG|뇌파검사|electroencephalography|
b|GCS|글래스고혼수척도|Glasgow coma scale|
b|LP|허리천자|lumbar puncture|
b|ICP|두개내압|intracranial pressure|
`
});

export default MT_DATA;
