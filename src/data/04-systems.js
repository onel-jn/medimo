const MT_DATA = [];

MT_DATA.push({
  id: 'c14', no: 14, part: '계통', title: '내분비계통', en: 'Endocrine System',
  intro: [
    '내분비샘은 도관 없이 호르몬을 혈액으로 직접 분비한다.',
    '주요 샘: 뇌하수체, 솔방울샘, 갑상샘, 부갑상샘, 가슴샘, 이자(랑게르한스섬), 부신, 난소, 고환.',
    '혈당: 인슐린은 낮추고(포도당 → 글리코겐), 글루카곤은 올린다(글리코겐 → 포도당).',
    '혈중 칼슘: 칼시토닌은 낮추고, 부갑상샘호르몬(PTH)은 올린다.'
  ],
  terms: `
r|aden/o|샘(선)|aden:샘|adenectomy 샘절제술
r|endocrin/o|내분비|endocrin:내분비|endocrinology 내분비학
r|thyr/o, thyroid/o|갑상샘|thyroid:갑상샘|thyroidectomy 갑상샘절제술
r|parathyroid/o|부갑상샘|parathyroid:부갑상샘|hyperparathyroidism 부갑상샘항진증
r|adren/o, adrenal/o|부신(콩팥위샘)|adrenal:부신|adrenalectomy 부신절제술
r|cortic/o|겉질|cortic:겉질|corticosteroid 겉질스테로이드
r|pituitar/o|뇌하수체|pituitar:뇌하수체|hypopituitarism 뇌하수체저하증
r|hypophys/o|뇌하수체|hypophys:뇌하수체|hypophysectomy 뇌하수체절제술
r|pineal/o|솔방울샘|pineal:솔방울샘|pinealectomy 솔방울샘절제술
r|thym/o|가슴샘|thym:가슴샘|thymectomy 가슴샘절제술
r|pancreat/o|이자(췌장)|pancreat:이자|pancreatic 이자의
r|calc/o|칼슘|calc:칼슘|hypocalcemia 저칼슘혈증
r|kal/i|칼륨|kal:칼륨|hyperkalemia 고칼륨혈증
r|natr/o|나트륨|natr:나트륨|hyponatremia 저나트륨혈증
r|glyc/o|당|glyc:당|hyperglycemia 고혈당증
r|acr/o|끝, 말단|acr:말단|acromegaly 말단비대증
r|toxic/o|독|toxic:독|thyrotoxicosis 갑상샘중독증
s|-tropin|자극호르몬|tropin:자극호르몬|thyrotropin 갑상샘자극호르몬
s|-dipsia|갈증|dipsia:갈증|polydipsia 다음다갈증
a|hormone|호르몬||
a|pituitary gland|뇌하수체||hypophysis, 내분비의 지휘자
a|anterior pituitary|뇌하수체앞엽(샘뇌하수체)||
a|posterior pituitary|뇌하수체뒤엽(신경뇌하수체)||
a|growth hormone|성장호르몬||GH
a|thyroid-stimulating hormone|갑상샘자극호르몬||TSH
a|adrenocorticotropic hormone|부신겉질자극호르몬||ACTH
a|follicle-stimulating hormone|난포자극호르몬||FSH
a|luteinizing hormone|황체형성호르몬||LH
a|prolactin|젖분비호르몬(프로락틴)||
a|antidiuretic hormone|항이뇨호르몬||ADH, 콩팥에서 수분 재흡수
a|oxytocin|옥시토신||자궁수축·젖 분출
a|pineal gland|솔방울샘||멜라토닌 분비(수면 조절)
a|melatonin|멜라토닌||
a|thyroid gland|갑상샘||
a|thyroxine|티록신||T4, 신진대사 촉진
a|calcitonin|칼시토닌||혈중 칼슘 저하
a|parathyroid gland|부갑상샘||
a|parathyroid hormone|부갑상샘호르몬||PTH, 혈중 칼슘 상승
a|thymus|가슴샘||티모신, T세포 성숙
a|islets of Langerhans|랑게르한스섬(이자섬)||
a|insulin|인슐린||혈당 저하
a|glucagon|글루카곤||혈당 상승
a|adrenal gland|부신(콩팥위샘)||겉질과 속질
a|adrenal cortex|부신겉질||코티솔·알도스테론·안드로겐
a|adrenal medulla|부신속질||에피네프린·노르에피네프린
a|cortisol|코티솔||당질코르티코이드, 스트레스 호르몬
a|aldosterone|알도스테론||염류코르티코이드, 나트륨 재흡수
a|epinephrine|에피네프린(아드레날린)||심박수 증가
a|norepinephrine|노르에피네프린||혈관 수축
a|estrogen|에스트로겐||여성 2차 성징
a|progesterone|프로게스테론||임신 유지
a|testosterone|테스토스테론||남성 2차 성징
d|acromegaly|말단비대증|acr:말단+o:결합모음+megaly:비대|성인의 성장호르몬 과다
d|gigantism|거인증||소아의 성장호르몬 과다
d|dwarfism|왜소증(난쟁이증)||성장호르몬 결핍
d|diabetes insipidus|요붕증||ADH 결핍, 다량의 묽은 소변
d|diabetes mellitus|당뇨병||1형(인슐린의존) · 2형(비인슐린의존), DM
d|hyperthyroidism|갑상샘항진증|hyper:과다+thyroid:갑상샘+ism:상태|
d|Graves' disease|그레이브스병||자가면역 갑상샘항진증, 눈돌출
d|hypothyroidism|갑상샘저하증|hypo:저하+thyroid:갑상샘+ism:상태|
d|cretinism|크레틴병||선천성 갑상샘저하증
d|myxedema|점액부종||성인 갑상샘저하증
d|goiter|갑상샘종||갑상샘이 커짐
d|exophthalmos|눈알돌출증(안구돌출증)|ex:밖+ophthalm:눈|
d|hyperparathyroidism|부갑상샘항진증|hyper:과다+parathyroid:부갑상샘+ism:상태|
d|hypoparathyroidism|부갑상샘저하증|hypo:저하+parathyroid:부갑상샘+ism:상태|
d|tetany|테타니||저칼슘혈증으로 인한 근육 연축
d|Cushing's syndrome|쿠싱증후군||코티솔 과다, 달덩이얼굴
d|Addison's disease|애디슨병||부신겉질기능저하
d|pheochromocytoma|크롬친화세포종|pheo:어두운+chromo:색+cyt:세포+oma:종양|부신속질 종양, 고혈압
d|virilism|남성화||
d|obesity|비만||
y|hyperglycemia|고혈당증|hyper:과다+glyc:당+emia:혈액상태|
y|hypoglycemia|저혈당증|hypo:저하+glyc:당+emia:혈액상태|
y|polydipsia|다음다갈증|poly:많은+dipsia:갈증|
y|polyphagia|다식증|poly:많은+phagia:먹기|
y|hypocalcemia|저칼슘혈증|hypo:저하+calc:칼슘+emia:혈액상태|
y|hyperkalemia|고칼륨혈증|hyper:과다+kal:칼륨+emia:혈액상태|
y|hyponatremia|저나트륨혈증|hypo:저하+natr:나트륨+emia:혈액상태|
y|ketoacidosis|케톤산증|keto:케톤+acid:산+osis:상태|
t|thyroidectomy|갑상샘절제술|thyroid:갑상샘+ectomy:절제|
t|thyroidotomy|갑상샘절개술|thyroid:갑상샘+o:결합모음+tomy:절개|
t|parathyroidectomy|부갑상샘절제술|parathyroid:부갑상샘+ectomy:절제|
t|adrenalectomy|부신절제술|adrenal:부신+ectomy:절제|
t|hypophysectomy|뇌하수체절제술|hypophys:뇌하수체+ectomy:절제|
t|pinealectomy|솔방울샘절제술|pineal:솔방울샘+ectomy:절제|
t|thymectomy|가슴샘절제술|thym:가슴샘+ectomy:절제|
x|fasting blood sugar|공복혈당||FBS
x|glucose tolerance test|포도당부하검사||GTT
x|glycated hemoglobin|당화혈색소||HbA1c, 2–3개월 평균 혈당
x|thyroid function test|갑상샘기능검사||TFT
b|DM|당뇨병|diabetes mellitus|
b|IDDM|인슐린의존당뇨병(1형)|insulin-dependent diabetes mellitus|
b|NIDDM|비인슐린의존당뇨병(2형)|non-insulin-dependent diabetes mellitus|
b|DI|요붕증|diabetes insipidus|
b|FBS|공복혈당|fasting blood sugar|
b|GTT|포도당부하검사|glucose tolerance test|
b|HbA1c|당화혈색소|glycated hemoglobin|
b|GH|성장호르몬|growth hormone|
b|TSH|갑상샘자극호르몬|thyroid-stimulating hormone|
b|ACTH|부신겉질자극호르몬|adrenocorticotropic hormone|
b|FSH|난포자극호르몬|follicle-stimulating hormone|
b|LH|황체형성호르몬|luteinizing hormone|
b|ADH|항이뇨호르몬|antidiuretic hormone|
b|PTH|부갑상샘호르몬|parathyroid hormone|
b|T3|트리요오드티로닌|triiodothyronine|
b|T4|티록신|thyroxine|
`
});

MT_DATA.push({
  id: 'c15', no: 15, part: '계통', title: '외피계통 (피부)', en: 'Integumentary System',
  intro: [
    '피부는 표피(epidermis) – 진피(dermis) – 피부밑조직(subcutaneous tissue)으로 구성된다.',
    '표피는 바깥부터 각질층 → 투명층 → 과립층 → 가시층 → 바닥층(멜라닌세포).',
    '부속기관: 털, 손발톱, 땀샘(에크린·아포크린), 피부기름샘(피지샘).',
    '피부 병변: 반점(macule)은 편평한 색 변화, 구진(papule)은 솟은 작은 병변.'
  ],
  terms: `
r|derm/o, dermat/o|피부|dermat:피부|dermatology 피부과학
r|cutane/o|피부|cutane:피부|subcutaneous 피부밑의
r|kerat/o|각질, 각막|kerat:각질|keratosis 각화증
r|onych/o|손발톱|onych:손발톱|onychomycosis 손발톱진균증
r|ungu/o|손발톱|ungu:손발톱|subungual 손발톱밑의
r|trich/o, pil/o|털|trich:털|trichorrhexis 털갈라짐증
r|seb/o|피지|seb:피지|seborrhea 지루
r|hidr/o|땀|hidr:땀|anhidrosis 땀없음증
r|myc/o|진균(곰팡이)|myc:진균|mycosis 진균증
r|rhytid/o|주름|rhytid:주름|rhytidectomy 주름절제술
r|xer/o|건조한|xer:건조한|xerosis 피부건조증
r|xanth/o|노란|xanth:노란|xanthoma 황색종
r|melan/o|검은|melan:검은|melanocyte 멜라닌세포
r|leuk/o|흰|leuk:흰|leukonychia 손발톱백색증
r|lip/o|지방|lip:지방|lipoma 지방종
r|hist/o|조직|hist:조직|histology 조직학
a|skin|피부||
a|epidermis|표피||
a|stratum corneum|각질층||
a|stratum lucidum|투명층||손바닥·발바닥에만
a|stratum granulosum|과립층||
a|stratum spinosum|가시층||
a|stratum basale|바닥층||멜라닌세포가 있음
a|dermis|진피||콜라겐·엘라스틴
a|papillary layer|유두층||
a|reticular layer|그물층||
a|subcutaneous tissue|피부밑조직(피하조직)||
a|melanocyte|멜라닌세포||
a|keratin|케라틴(각질)||
a|collagen|콜라겐||
a|eccrine sweat gland|에크린땀샘||온몸, 체온 조절
a|apocrine sweat gland|아포크린땀샘||겨드랑이 등, 체취
a|sebaceous gland|피부기름샘(피지샘)||피지(sebum) 분비
a|hair follicle|털주머니(모낭)||
a|nail|손발톱||
a|lunula|손발톱반달||
a|cuticle|손발톱큐티클(손발톱위허물)||eponychium
y|macule|반점||편평한 색 변화 (1 cm 미만)
y|patch|반||편평한 색 변화 (1 cm 이상)
y|papule|구진||솟은 단단한 병변 (1 cm 미만)
y|nodule|결절||
y|vesicle|소수포(물집)||
y|bulla|대수포||
y|pustule|농포||고름이 찬 물집
y|wheal|팽진||두드러기
y|ulcer|궤양||
y|erosion|미란||
y|fissure|균열||
y|pruritus|가려움증(소양증)||
y|erythema|홍반|erythem:붉음+a:상태|
y|petechiae|점상출혈||
y|ecchymosis|반상출혈(멍)||
y|cyanosis|청색증|cyan:푸른+osis:상태|
y|jaundice|황달||
y|alopecia|탈모증||
y|anhidrosis|땀없음증(무한증)|an:없음+hidr:땀+osis:상태|
y|hyperhidrosis|다한증|hyper:과다+hidr:땀+osis:상태|
d|dermatitis|피부염|dermat:피부+itis:염증|
d|atopic dermatitis|아토피피부염||
d|eczema|습진||
d|urticaria|두드러기||
d|psoriasis|건선||
d|acne|여드름||
d|impetigo|농가진||
d|cellulitis|봉와직염(연조직염)||
d|herpes zoster|대상포진||
d|tinea|백선(무좀)||
d|onychomycosis|손발톱진균증|onych:손발톱+o:결합모음+myc:진균+osis:상태|
d|scabies|옴||
d|verruca|사마귀||wart
d|vitiligo|백반증||
d|albinism|백색증|albin:흰+ism:상태|
d|burn|화상||1–3도
d|decubitus ulcer|욕창||pressure ulcer
d|keloid|켈로이드||
d|lipoma|지방종|lip:지방+oma:종양|
d|xanthoma|황색종|xanth:노란+oma:종양|
d|malignant melanoma|악성흑색종||
d|basal cell carcinoma|바닥세포암||
d|squamous cell carcinoma|편평세포암||
d|scleroderma|피부경화증|sclero:단단한+derma:피부|
d|xeroderma|피부건조증|xero:건조한+derma:피부|
d|leukonychia|손발톱백색증|leuk:흰+onych:손발톱+ia:상태|
t|debridement|괴사조직제거술(변연절제)||
t|skin graft|피부이식||
t|dermabrasion|피부박피술||
t|cryosurgery|냉동수술|cry:차가운+o:결합모음+surgery:수술|
t|rhytidectomy|주름살절제술(안면거상술)|rhytid:주름+ectomy:절제|
t|excision|절제||
t|incision and drainage|절개배농||I&D
x|skin biopsy|피부생검||
x|patch test|첩포검사||알레르기 원인 확인
x|Wood's lamp examination|우드등검사||
b|Bx|생검|biopsy|
b|I&D|절개배농|incision and drainage|
b|SC, SQ|피하|subcutaneous|
b|ID|피내|intradermal|
b|BCC|바닥세포암|basal cell carcinoma|
b|SCC|편평세포암|squamous cell carcinoma|
`
});

MT_DATA.push({
  id: 'c16', no: 16, part: '계통', title: '감각기관 (눈·귀)', en: 'Eye & Ear', fig: 'ear',
  intro: [
    '귀: 바깥귀(귓바퀴·바깥귀길) | 고막 | 가운데귀(망치뼈·모루뼈·등자뼈) | 속귀(달팽이·안뜰·반고리관).',
    '달팽이는 청각, 안뜰은 위치감각(평형), 반고리관은 회전감각을 담당한다.',
    '눈알의 벽: 섬유막(각막·공막) – 혈관막(홍채·섬모체·맥락막) – 신경막(망막).',
    '안압측정법(tonometry)은 녹내장 진단에 사용되며 자주 출제된다.'
  ],
  terms: `
r|ot/o, aur/i|귀|ot:귀|otitis 귀염, otalgia 귀통증
r|audi/o|청각, 청력|audi:청각|audiometry 청력검사
r|tympan/o, myring/o|고막|tympan:고막|tympanoplasty 고막성형술, myringotomy 고막절개술
r|cerumin/o|귀지|cerumin:귀지|ceruminolysis 귀지용해
r|labyrinth/o|미로(속귀)|labyrinth:미로|labyrinthitis 미로염
r|cochle/o|달팽이|cochle:달팽이|cochlear implant 인공와우
r|staped/o|등자뼈|staped:등자뼈|stapedectomy 등자뼈절제술
r|ophthalm/o, ocul/o|눈|ophthalm:눈|ophthalmology 안과학
r|opt/o|시각, 눈|opt:시각|optometry 시력측정
r|blephar/o|눈꺼풀|blephar:눈꺼풀|blepharitis 눈꺼풀염
r|conjunctiv/o|결막|conjunctiv:결막|conjunctivitis 결막염
r|lacrim/o, dacry/o|눈물|lacrim:눈물|lacrimal gland 눈물샘
r|kerat/o, corne/o|각막|kerat:각막|keratitis 각막염
r|scler/o|공막|scler:공막|scleritis 공막염
r|ir/o, irid/o|홍채|irid:홍채|iridectomy 홍채절제술
r|cor/o, core/o, pupill/o|동공|core:동공|anisocoria 동공부등
r|choroid/o|맥락막|choroid:맥락막|choroiditis 맥락막염
r|retin/o|망막|retin:망막|retinopathy 망막병증
r|phak/o|수정체|phak:수정체|aphakia 무수정체증
r|vitre/o|유리체|vitre:유리체|vitrectomy 유리체절제술
r|ton/o|압력, 긴장|ton:압력|tonometry 안압측정법
s|-opia|시각, 시력|opia:시력|myopia 근시
s|-acusis|청각|acusis:청각|presbyacusis 노인성난청
r|presby/o|노인, 노화|presby:노화|presbyopia 노안
a|external ear|바깥귀(외이)||
a|auricle|귓바퀴||pinna
a|external auditory meatus|바깥귀길(외이도)||
a|tympanic membrane|고막||
a|middle ear|가운데귀(중이)||
a|auditory ossicles|귓속뼈(이소골)||망치뼈·모루뼈·등자뼈
a|malleus|망치뼈||
a|incus|모루뼈||
a|stapes|등자뼈||인체에서 가장 작은 뼈
a|eustachian tube|귀관(유스타키오관)||가운데귀와 인두 연결
a|oval window|안뜰창(난원창)||
a|inner ear|속귀(내이)||
a|cochlea|달팽이(와우)||청각
a|vestibule|안뜰(전정)||위치감각·평형
a|semicircular canals|반고리관||회전감각
a|organ of Corti|나선기관(코르티기관)||청각 수용기
a|eyeball|눈알(안구)||
a|orbit|눈확(안와)||
a|eyelid|눈꺼풀(안검)||
a|conjunctiva|결막||
a|lacrimal gland|눈물샘||
a|cornea|각막||
a|sclera|공막||흰자위
a|iris|홍채||
a|pupil|동공||
a|ciliary body|섬모체(모양체)||
a|choroid|맥락막||
a|lens|수정체||
a|retina|망막||막대세포(어두운 곳)·원뿔세포(밝은 곳·색)
a|macula lutea|황반||중심 시력
a|optic disc|시각신경원반(시신경유두)||맹점
a|vitreous body|유리체||
a|aqueous humor|방수||
a|visual acuity|시력||
a|visual field|시야||
y|otalgia|귀통증|ot:귀+algia:통증|
y|otorrhea|귀고름(이루)|ot:귀+o:결합모음+rrhea:흐름|
y|tinnitus|귀울림(이명)||
y|vertigo|현기증||
y|presbyacusis|노인성난청|presby:노화+acusis:청각|
y|diplopia|복시|dipl:둘+opia:시각|
y|photophobia|눈부심(광선공포증)|photo:빛+phobia:공포|
y|nystagmus|눈떨림(안진)||
d|otitis media|가운데귀염(중이염)|ot:귀+itis:염증|
d|otitis externa|바깥귀염(외이염)|ot:귀+itis:염증|
d|Meniere's disease|메니에르병||현기증·이명·난청
d|otosclerosis|귀경화증|ot:귀+o:결합모음+sclerosis:경화|
d|labyrinthitis|미로염(내이염)|labyrinth:미로+itis:염증|
d|deafness|난청, 청력상실||
d|myopia|근시|my:닫다+opia:시력|
d|hyperopia|원시|hyper:과다+opia:시력|
d|astigmatism|난시|a:없음+stigmat:점+ism:상태|
d|presbyopia|노안|presby:노화+opia:시력|
d|strabismus|사시||
d|cataract|백내장||수정체 혼탁
d|glaucoma|녹내장||안압 상승
d|conjunctivitis|결막염|conjunctiv:결막+itis:염증|
d|blepharitis|눈꺼풀염|blephar:눈꺼풀+itis:염증|
d|blepharoptosis|눈꺼풀처짐(안검하수)|blephar:눈꺼풀+o:결합모음+ptosis:처짐|
d|keratitis|각막염|kerat:각막+itis:염증|
d|retinopathy|망막병증|retin:망막+o:결합모음+pathy:질병|당뇨망막병증
d|retinal detachment|망막박리||
d|macular degeneration|황반변성||
d|hordeolum|다래끼||
d|aphakia|무수정체증|a:없음+phak:수정체+ia:상태|
t|myringotomy|고막절개술|myring:고막+o:결합모음+tomy:절개|
t|tympanoplasty|고막성형술|tympan:고막+o:결합모음+plasty:성형|
t|stapedectomy|등자뼈절제술|staped:등자뼈+ectomy:절제|
t|cochlear implant|인공와우이식||
t|blepharoplasty|눈꺼풀성형술|blephar:눈꺼풀+o:결합모음+plasty:성형|
t|keratoplasty|각막이식술(각막성형술)|kerat:각막+o:결합모음+plasty:성형|
t|iridectomy|홍채절제술|irid:홍채+ectomy:절제|
t|phacoemulsification|수정체유화술||백내장 수술
t|vitrectomy|유리체절제술|vitre:유리체+ectomy:절제|
t|LASIK|라식(레이저각막절삭성형술)||
x|otoscopy|귀보개검사(이경검사)|ot:귀+o:결합모음+scopy:검사법|
x|audiometry|청력검사|audi:청각+o:결합모음+metry:측정법|
*x|tonometry|안압측정법|ton:압력+o:결합모음+metry:측정법|녹내장 진단
x|ophthalmoscopy|검안경검사(안저검사)|ophthalm:눈+o:결합모음+scopy:검사법|
x|slit lamp examination|세극등검사||
x|visual acuity test|시력검사||
b|OD|오른눈|oculus dexter|
b|OS|왼눈|oculus sinister|
b|OU|양눈|oculus uterque|
b|IOP|안압|intraocular pressure|
b|VA|시력|visual acuity|
b|ENT|이비인후과|ear, nose, throat|
b|AD (ear)|오른귀|auris dextra|
b|AS|왼귀|auris sinistra|
b|EENT|안이비인후과|eye, ear, nose, throat|
`
});

MT_DATA.push({
  id: 'c17', no: 17, part: '계통', title: '정신건강의학', en: 'Psychiatry',
  intro: [
    'psych/o(정신) + iatry(치료) = psychiatry(정신의학).',
    '불안장애·기분장애·조현병·성격장애 등의 진단용어가 출제된다.',
    '-phobia(공포), -phoria(기분), -mania(광적 집착), -mnesia(기억), -somnia(수면).',
    '조현병(schizophrenia): schiz/o(분열) + phren(정신) + ia(상태).'
  ],
  terms: `
r|psych/o|정신, 마음|psych:정신|psychiatry 정신의학
r|ment/o|정신, 마음|ment:정신|mental 정신의
r|schiz/o|분열|schiz:분열|schizophrenia 조현병
r|phren/o|정신, 가로막|phren:정신|schizophrenia 조현병
r|somn/o, hypn/o|잠, 수면|somn:잠|insomnia 불면증, hypnotic 수면제
r|neur/o|신경|neur:신경|neurosis 신경증
s|-phobia|공포|phobia:공포|claustrophobia 폐소공포증
s|-phoria|기분|phoria:기분|euphoria 다행감, dysphoria 불쾌감
s|-mania|광적 집착, 조증|mania:광|kleptomania 도벽, pyromania 방화광
s|-mnesia|기억|mnesia:기억|amnesia 기억상실증
s|-somnia|수면|somnia:수면|insomnia 불면증
s|-thymia|기분, 정서|thymia:기분|dysthymia 기분저하증
s|-lalia|말|lalia:말|echolalia 반향언어
a|psychiatry|정신의학|psych:정신+iatry:치료|
a|psychiatrist|정신건강의학과 의사||
a|psychologist|심리학자||
a|psychotherapy|정신치료(정신요법)||
a|psychoanalysis|정신분석||
a|mental health|정신건강||
*d|anxiety disorder|불안장애||
d|generalized anxiety disorder|범불안장애||GAD
d|panic disorder|공황장애||
d|phobia|공포증||
d|agoraphobia|광장공포증|agora:광장+phobia:공포|
d|claustrophobia|폐소공포증|claustro:닫힌곳+phobia:공포|
d|acrophobia|고소공포증|acro:높은곳+phobia:공포|
d|social phobia|사회공포증||
d|obsessive-compulsive disorder|강박장애||OCD
d|post-traumatic stress disorder|외상후스트레스장애||PTSD
d|major depressive disorder|주요우울장애||
d|bipolar disorder|양극성장애(조울증)||
d|dysthymia|기분저하증|dys:나쁜+thymia:기분|
d|schizophrenia|조현병(정신분열병)|schiz:분열+o:결합모음+phren:정신+ia:상태|
d|delusion|망상||
d|hallucination|환각||
d|psychosis|정신병||
d|neurosis|신경증|neur:신경+osis:상태|
d|personality disorder|성격장애||
d|attention deficit hyperactivity disorder|주의력결핍과잉행동장애||ADHD
d|autism spectrum disorder|자폐스펙트럼장애||
d|intellectual disability|지적장애||(구) mental retardation 정신지체
d|anorexia nervosa|신경성식욕부진증||
d|bulimia nervosa|신경성폭식증||
d|insomnia|불면증|in:아님+somnia:수면|
d|somnambulism|몽유병|somn:잠+ambul:걷다+ism:상태|
d|amnesia|기억상실증|a:없음+mnesia:기억|
d|dementia|치매||
d|delirium|섬망||
d|alcoholism|알코올중독||
d|substance abuse|물질남용||
d|kleptomania|도벽|klepto:훔치다+mania:광|
d|pyromania|방화광|pyro:불+mania:광|
y|euphoria|다행감(황홀감)|eu:좋은+phoria:기분|
y|dysphoria|불쾌감|dys:나쁜+phoria:기분|
y|apathy|무감동||
y|echolalia|반향언어|echo:메아리+lalia:말|
t|antidepressant|항우울제|anti:대항+depressant:우울|
t|antipsychotic|항정신병약|anti:대항+psychotic:정신병의|
t|anxiolytic|항불안제|anxio:불안+lytic:분해의|
t|hypnotic|수면제|hypn:잠+otic:~의|
t|electroconvulsive therapy|전기경련요법||ECT
t|cognitive behavioral therapy|인지행동치료||CBT
x|Mini-Mental State Examination|간이정신상태검사||MMSE, 치매 선별
b|OCD|강박장애|obsessive-compulsive disorder|
b|PTSD|외상후스트레스장애|post-traumatic stress disorder|
b|ADHD|주의력결핍과잉행동장애|attention deficit hyperactivity disorder|
b|GAD|범불안장애|generalized anxiety disorder|
b|MDD|주요우울장애|major depressive disorder|
b|ECT|전기경련요법|electroconvulsive therapy|
b|CBT|인지행동치료|cognitive behavioral therapy|
b|MMSE|간이정신상태검사|Mini-Mental State Examination|
b|DSM|정신질환진단통계편람|Diagnostic and Statistical Manual of Mental Disorders|
`
});

MT_DATA.push({
  id: 'c18', no: 18, part: '계통', title: '종양학', en: 'Oncology',
  intro: [
    '종양(tumor)의 국제 용어는 신생물(neoplasm)이며 양성(benign)과 악성(malignant)이 있다.',
    '암종(carcinoma)은 상피조직, 육종(sarcoma)은 결합조직(비상피성)에서 기원한 악성종양.',
    '전이 경로: 림프성(암종에 흔함) · 혈관성(육종에 전형적) · 파종성.',
    'TNM 병기: T(원발종양 크기) · N(림프절 침범) · M(원격전이).'
  ],
  terms: `
r|onc/o|종양|onc:종양|oncology 종양학
r|carcin/o|암|carcin:암|carcinogen 발암물질
r|sarc/o|살, 결합조직|sarc:살|sarcoma 육종
r|blast/o|싹, 미성숙세포|blast:모세포|neuroblastoma 신경모세포종
r|cac/o|나쁜|cac:나쁜|cachexia 악액질
r|mut/a|변화|muta:변화|mutation 돌연변이
r|plas/o|형성|plas:형성|anaplasia 역형성
r|ple/o|많은, 다양한|ple:다양한|pleomorphism 다형성
r|scirrh/o|단단한|scirrh:단단한|scirrhous carcinoma 경성암
r|chem/o|화학, 약물|chem:화학|chemotherapy 화학요법
r|radi/o|방사선|radi:방사선|radiotherapy 방사선치료
r|pharmac/o|약|pharmac:약|pharmacology 약리학
s|-oma|종양|oma:종양|lipoma 지방종
s|-genesis|생성, 발생|genesis:발생|oncogenesis 종양발생
a|neoplasm|신생물(종양)|neo:새로운+plasm:형성물|
a|tumor|종양||
a|benign|양성||피막 있음, 전이 없음
a|malignant|악성||침윤·전이
a|metastasis|전이|meta:변화+stasis:정지|
a|differentiation|분화||
a|anaplasia|역형성(탈분화)|ana:거꾸로+plasia:형성|
a|carcinoma in situ|상피내암||
a|carcinogen|발암물질|carcin:암+o:결합모음+gen:생성|
a|oncogene|종양유전자||
a|mutation|돌연변이||
a|grading|등급(분화도)||Grade I–IV
a|staging|병기결정||TNM
a|TNM staging|TNM 병기분류||T·N·M
d|carcinoma|암종|carcin:암+oma:종양|상피성 악성종양
d|adenocarcinoma|샘암종|aden:샘+o:결합모음+carcinoma:암종|
d|squamous cell carcinoma|편평세포암종||
d|sarcoma|육종|sarc:살+oma:종양|비상피성 악성종양
d|osteosarcoma|뼈육종(골육종)|oste:뼈+o:결합모음+sarcoma:육종|
d|Ewing's sarcoma|유잉육종||
d|chondrosarcoma|연골육종|chondr:연골+o:결합모음+sarcoma:육종|
d|liposarcoma|지방육종|lip:지방+o:결합모음+sarcoma:육종|
d|fibrosarcoma|섬유육종|fibr:섬유+o:결합모음+sarcoma:육종|
d|angiosarcoma|혈관육종|angi:혈관+o:결합모음+sarcoma:육종|
d|leiomyosarcoma|민무늬근육종|leiomy:민무늬근+o:결합모음+sarcoma:육종|
d|rhabdomyosarcoma|가로무늬근육종|rhabdomy:가로무늬근+o:결합모음+sarcoma:육종|
d|leukemia|백혈병|leuk:흰+emia:혈액상태|
d|multiple myeloma|다발골수종|myel:골수+oma:종양|
d|lymphoma|림프종|lymph:림프+oma:종양|
d|Hodgkin's disease|호지킨병||
d|non-Hodgkin's lymphoma|비호지킨림프종||
d|Burkitt's lymphoma|버킷림프종||
d|neuroblastoma|신경모세포종|neur:신경+o:결합모음+blast:모세포+oma:종양|
d|astrocytoma|별아교세포종|astro:별+cyt:세포+oma:종양|
d|glioblastoma|아교모세포종|gli:아교+o:결합모음+blast:모세포+oma:종양|
d|Wilms' tumor|윌름스종양(신장모세포종)||소아 콩팥 종양
d|retinoblastoma|망막모세포종|retin:망막+o:결합모음+blast:모세포+oma:종양|
d|melanoma|흑색종|melan:검은+oma:종양|
d|mixed tumor|혼합종양||
y|cachexia|악액질|cac:나쁜+hexia:상태|만성질환에 따른 전신 쇠약
y|alopecia|탈모||항암치료 부작용
t|excisional biopsy|절제생검||종양 전체 제거
t|incisional biopsy|절개생검||일부 조직 채취
t|en bloc resection|일괄절제||
t|exenteration|장기적출술||광범위 절제
t|radical mastectomy|근치유방절제술||
t|radiation therapy|방사선치료||radiotherapy
t|fractionation|분할조사||
t|chemotherapy|화학요법(항암화학치료)|chem:화학+o:결합모음+therapy:치료|
*t|antineoplastic agent|항암제(항종양제)|anti:대항+neo:새로운+plastic:형성의|
t|alkylating agent|알킬화제||
t|antimetabolite|항대사제||
t|immunotherapy|면역치료|immun:면역+o:결합모음+therapy:치료|
t|biological response modifier|생물학적반응조절물질||인터페론·인터루킨 등
t|interferon|인터페론||
t|monoclonal antibody|단클론항체||
t|palliative care|완화치료||
x|Pap smear|팝도말검사(자궁목세포검사)||
x|tumor marker|종양표지자||CEA, AFP, PSA 등
x|frozen section|동결절편검사||
b|CA|암|cancer, carcinoma|
b|TNM|TNM 병기분류|tumor, node, metastasis|
b|mets|전이|metastases|
b|CIS|상피내암|carcinoma in situ|
b|NHL|비호지킨림프종|non-Hodgkin's lymphoma|
b|CEA|암배아항원|carcinoembryonic antigen|
b|AFP|알파태아단백|alpha-fetoprotein|
b|RT|방사선치료|radiation therapy|
b|BRM|생물학적반응조절물질|biological response modifier|
b|ALL|급성림프모구백혈병|acute lymphoblastic leukemia|
b|AML|급성골수성백혈병|acute myeloid leukemia|
b|CML|만성골수성백혈병|chronic myeloid leukemia|
`
});

export default MT_DATA;
