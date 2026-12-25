const MT_DATA = [];

MT_DATA.push({
  id: 'c09', no: 9, part: '계통', title: '소화계통', en: 'Digestive System', fig: 'quadrant',
  intro: [
    '소화관: 입 → 인두 → 식도 → 위 → 작은창자(샘창자·빈창자·돌창자) → 큰창자 → 곧창자 → 항문.',
    '부속기관: 침샘, 간, 쓸개, 이자.',
    '큰창자: 막창자 → 오름·가로·내림잘록창자 → 구불창자 → 곧창자.',
    'chole(담즙) + cyst(주머니) = cholecyst(쓸개). 대변잠혈검사(FOBT)는 대장암 선별검사로 쓰인다.'
  ],
  terms: `
r|or/o|입|or:입|oral 입의
r|stomat/o|입|stomat:입|stomatitis 입안염(구내염)
r|labi/o|입술|labi:입술|labial 입술의
r|dent/o, odont/o|이(치아)|dent:치아|dentist 치과의사, odontology 치의학
r|gloss/o, lingu/o|혀|gloss:혀|sublingual 혀밑의, glossitis 혀염
r|gingiv/o|잇몸|gingiv:잇몸|gingivitis 잇몸염
r|palat/o|입천장|palat:입천장|palatoplasty 입천장성형술
r|uvul/o|목젖|uvul:목젖|uvulectomy 목젖절제술
r|sial/o|침|sial:침|sialadenitis 침샘염
r|esophag/o|식도|esophag:식도|esophagitis 식도염
r|gastr/o|위|gastr:위|gastritis 위염
r|pylor/o|날문(유문)|pylor:날문|pyloric stenosis 날문협착
r|duoden/o|샘창자(십이지장)|duoden:샘창자|duodenal ulcer 샘창자궤양
r|jejun/o|빈창자(공장)|jejun:빈창자|jejunostomy 빈창자창냄술
r|ile/o|돌창자(회장)|ile:돌창자|ileus 장폐색, ilium과 구별
r|enter/o|창자(소장)|enter:창자|enteritis 창자염
r|cec/o|막창자(맹장)|cec:막창자|cecal 막창자의
r|appendic/o|막창자꼬리(충수)|appendic:막창자꼬리|appendicitis 충수염
r|col/o, colon/o|잘록창자(결장)|col:잘록창자|colonoscopy 대장내시경검사
r|sigmoid/o|구불창자(S상결장)|sigmoid:구불창자|sigmoidoscopy 구불창자경검사
r|rect/o|곧창자(직장)|rect:곧창자|rectal 곧창자의
r|proct/o|항문·곧창자|proct:항문곧창자|proctology 항문학
r|an/o|항문|an:항문|anal 항문의
r|hepat/o|간|hepat:간|hepatitis 간염
r|chol/e|담즙, 쓸개즙|chole:담즙|cholelithiasis 담석증
r|cholecyst/o|쓸개(담낭)|cholecyst:쓸개|cholecystectomy 쓸개절제술
r|cholangi/o|담관|cholangi:담관|cholangitis 담관염
r|choledoch/o|온쓸개관(총담관)|choledoch:온쓸개관|choledocholithiasis 총담관돌증
r|pancreat/o|이자(췌장)|pancreat:이자|pancreatitis 이자염
r|lapar/o|배, 복벽|lapar:배|laparoscopy 복강경검사
r|herni/o|탈장|herni:탈장|herniorrhaphy 탈장봉합술
r|steat/o|지방|steat:지방|steatorrhea 지방변
r|peps/o|소화|peps:소화|peptic ulcer 소화성궤양
s|-rexia|식욕|rexia:식욕|anorexia 식욕부진
s|-chezia|배변|chezia:배변|hematochezia 혈변
a|oral cavity|입안(구강)||
a|palate|입천장||단단입천장 + 물렁입천장
a|hard palate|단단입천장||
a|soft palate|물렁입천장||
a|uvula|목젖||
a|tongue|혀||
a|gum|잇몸||gingiva
a|salivary gland|침샘||귀밑샘·턱밑샘·혀밑샘
a|parotid gland|귀밑샘||
a|submandibular gland|턱밑샘||
a|sublingual gland|혀밑샘||
a|pharynx|인두||코인두·입인두·후두인두
a|epiglottis|후두덮개||음식이 기관으로 들어가지 않게 막음
a|esophagus|식도||
a|stomach|위||들문 → 바닥 → 몸통 → 날문
a|cardia|들문(분문)||식도와 이어지는 위 입구
a|fundus|바닥(위저부)||
a|pylorus|날문(유문)||샘창자와 이어지는 위 출구
a|small intestine|작은창자(소장)||
a|duodenum|샘창자(십이지장)||
a|jejunum|빈창자(공장)||
a|ileum|돌창자(회장)||
a|villi|융모||흡수 면적을 넓힘
a|large intestine|큰창자(대장)||약 1.5 m
a|cecum|막창자(맹장)||
a|vermiform appendix|막창자꼬리(충수)||
a|ascending colon|오름잘록창자||
a|transverse colon|가로잘록창자||
a|descending colon|내림잘록창자||
a|sigmoid colon|구불창자||
a|rectum|곧창자(직장)||
a|anus|항문||
a|liver|간||
a|gallbladder|쓸개(담낭)||
a|common bile duct|온쓸개관(총담관)||
a|pancreas|이자(췌장)||
a|peristalsis|꿈틀운동(연동운동)||
a|mastication|씹기(저작)||
a|deglutition|삼킴(연하)||swallowing
a|digestion|소화||
a|absorption|흡수||
a|feces|대변||
a|bile|담즙(쓸개즙)||
y|anorexia|식욕부진|an:없음+o:결합모음+rexia:식욕|
y|nausea|구역||
y|vomiting|구토||emesis
y|hematemesis|토혈|hemat:혈액+emesis:구토|
y|melena|흑색변||위장관 상부 출혈
y|hematochezia|혈변|hemat:혈액+o:결합모음+chezia:배변|
y|constipation|변비||
y|diarrhea|설사|dia:통과+rrhea:흐름|
y|dyspepsia|소화불량|dys:나쁜+pepsia:소화|
y|dysphagia|삼킴곤란(연하곤란)|dys:어려운+phagia:삼킴|
y|flatulence|고창(가스참)||
y|jaundice|황달||icterus
y|ascites|복수||배안에 액체가 고임
y|steatorrhea|지방변|steat:지방+o:결합모음+rrhea:흐름|
d|stomatitis|입안염(구내염)|stomat:입+itis:염증|
d|gingivitis|잇몸염|gingiv:잇몸+itis:염증|
d|esophagitis|식도염|esophag:식도+itis:염증|
d|gastroesophageal reflux disease|위식도역류병||GERD
d|gastritis|위염|gastr:위+itis:염증|
d|gastric ulcer|위궤양||
d|duodenal ulcer|샘창자궤양(십이지장궤양)||
d|peptic ulcer|소화성궤양|peps:소화+tic:~의|
d|enteritis|창자염(장염)|enter:창자+itis:염증|
d|gastroenteritis|위창자염(위장염)|gastr:위+o:결합모음+enter:창자+itis:염증|
d|appendicitis|충수염(막창자꼬리염)|appendic:막창자꼬리+itis:염증|RLQ 압통
d|colitis|잘록창자염(대장염)|col:잘록창자+itis:염증|
d|Crohn's disease|크론병||
d|irritable bowel syndrome|과민대장증후군||IBS
d|ileus|창자막힘(장폐색)||
d|intussusception|창자겹침증(장중첩증)||
d|hemorrhoid|치핵(치질)||
d|hernia|탈장||
d|inguinal hernia|샅굴탈장(서혜부탈장)||
d|hepatitis|간염|hepat:간+itis:염증|
d|cirrhosis|간경화증||
d|fatty liver|지방간||
d|hepatoma|간암(간세포암)|hepat:간+oma:종양|
d|cholecystitis|쓸개염(담낭염)|cholecyst:쓸개+itis:염증|
d|cholelithiasis|쓸개돌증(담석증)|chole:담즙+lithiasis:결석증|
d|pancreatitis|이자염(췌장염)|pancreat:이자+itis:염증|
d|stomach cancer|위암||
d|colorectal cancer|대장암||
t|gastrectomy|위절제술|gastr:위+ectomy:절제|
t|gastrotomy|위절개술|gastr:위+o:결합모음+tomy:절개|
t|gastrostomy|위창냄술(위루술)|gastr:위+o:결합모음+stomy:창냄|
t|esophagectomy|식도절제술|esophag:식도+ectomy:절제|
t|esophagogastrostomy|식도위문합술|esophag:식도+o:결합모음+gastr:위+o:결합모음+stomy:창냄|
t|appendectomy|막창자꼬리절제술(충수절제술)|append:막창자꼬리+ectomy:절제|
t|colectomy|잘록창자절제술(결장절제술)|col:잘록창자+ectomy:절제|
t|colostomy|잘록창자창냄술(결장루술)|col:잘록창자+o:결합모음+stomy:창냄|
t|ileostomy|돌창자창냄술(회장루술)|ile:돌창자+o:결합모음+stomy:창냄|
t|cholecystectomy|쓸개절제술(담낭절제술)|cholecyst:쓸개+ectomy:절제|
t|hemorrhoidectomy|치핵절제술|hemorrhoid:치핵+ectomy:절제|
t|herniorrhaphy|탈장봉합술|herni:탈장+o:결합모음+rrhaphy:봉합|
t|anastomosis|연결(문합)||
t|gastric lavage|위세척||
t|palatoplasty|입천장성형술|palat:입천장+o:결합모음+plasty:성형|
x|gastroscopy|위내시경검사|gastr:위+o:결합모음+scopy:검사법|
x|colonoscopy|대장내시경검사|colon:잘록창자+o:결합모음+scopy:검사법|
x|esophagoscopy|식도경검사|esophag:식도+o:결합모음+scopy:검사법|
x|laparoscopy|복강경검사|lapar:배+o:결합모음+scopy:검사법|
*x|fecal occult blood test|대변잠혈검사||눈에 보이지 않는 대변 속 혈액 검사, FOBT
x|upper gastrointestinal series|위장관조영술||바륨 삼킴 후 X선
x|barium enema|바륨관장조영술||
x|liver function test|간기능검사||LFT
b|GI|위장관|gastrointestinal|
b|UGI|상부위장관(조영술)|upper gastrointestinal|
b|GERD|위식도역류병|gastroesophageal reflux disease|
b|IBS|과민대장증후군|irritable bowel syndrome|
b|FOBT|대변잠혈검사|fecal occult blood test|
b|EGD|식도위샘창자내시경|esophagogastroduodenoscopy|
b|LFT|간기능검사|liver function test|
b|NG tube|코위관|nasogastric tube|
b|BE|바륨관장|barium enema|
b|HBV|B형간염바이러스|hepatitis B virus|
`
});

MT_DATA.push({
  id: 'c10', no: 10, part: '계통', title: '호흡계통', en: 'Respiratory System', fig: 'lung',
  intro: [
    '상기도: 코·인두·후두 / 하기도: 기관·기관지·폐·가슴막.',
    '공기 경로: 코 → 인두 → 후두 → 기관 → 기관지 → 세기관지 → 허파꽈리(가스교환).',
    '오른폐는 3엽, 왼폐는 2엽이다.',
    '호흡 접미사 -pnea: apnea(무호흡) · dyspnea(호흡곤란) · tachypnea(빠른호흡) · orthopnea(기좌호흡).'
  ],
  terms: `
r|nas/o, rhin/o|코|nas:코|nasal 코의, rhinitis 코염
r|sinus/o|굴(부비동)|sinus:굴|sinusitis 굴염(부비동염)
r|pharyng/o|인두|pharyng:인두|pharyngitis 인두염
r|tonsill/o|편도|tonsill:편도|tonsillitis 편도염
r|laryng/o|후두|laryng:후두|laryngitis 후두염
r|trache/o|기관|trache:기관|tracheostomy 기관창냄술
r|bronch/o, bronchi/o|기관지|bronch:기관지|bronchitis 기관지염
r|bronchiol/o|세기관지|bronchiol:세기관지|bronchiolitis 세기관지염
r|pulmon/o|폐, 허파|pulmon:폐|pulmonary 폐의
r|pneum/o, pneumon/o|폐, 공기|pneum:폐|pneumonia 폐렴
r|alveol/o|허파꽈리(폐포)|alveol:허파꽈리|alveolitis 허파꽈리염
r|pleur/o|가슴막(흉막)|pleur:가슴막|pleurisy 가슴막염
r|thorac/o|가슴|thorac:가슴|thoracentesis 가슴천자
r|spir/o|호흡|spir:호흡|spirometry 폐활량측정법
r|ox/o|산소|ox:산소|hypoxia 저산소증
r|phren/o|가로막, 정신|phren:가로막|phrenic nerve 가로막신경
r|orth/o|곧은|orth:곧은|orthopnea 기좌호흡
s|-pnea|호흡|pnea:호흡|apnea 무호흡
s|-capnia|이산화탄소|capnia:이산화탄소|hypercapnia 고탄산혈증
s|-ptysis|뱉음|ptysis:뱉음|hemoptysis 객혈
s|-thorax|가슴|thorax:가슴|pneumothorax 공기가슴증
a|upper respiratory tract|상기도||코·인두·후두
a|lower respiratory tract|하기도||기관·기관지·폐
a|nose|코||
a|nasal cavity|코안(비강)||
a|nasal septum|코중격(코사이막)||
a|nasal concha|코선반(비갑개)||
a|paranasal sinus|코곁굴(부비동)||위턱굴·이마굴·벌집굴·나비굴
a|cilia|섬모||
a|larynx|후두||성대가 있는 발성기관
a|vocal cords|성대||
a|thyroid cartilage|방패연골||
a|glottis|성대문(성문)||
a|trachea|기관||
a|carina|기관용골(기관갈림)||
a|bronchus|기관지||
a|bronchiole|세기관지||
a|alveolus|허파꽈리(폐포)||가스교환이 일어나는 곳
a|lung|폐(허파)||오른폐 3엽, 왼폐 2엽
a|hilum|허파문||기관지·혈관이 드나드는 곳
a|pleura|가슴막(흉막)||내장쪽·벽쪽 가슴막
a|pleural cavity|가슴막안||
a|mediastinum|세로칸(종격)||양쪽 폐 사이 공간
a|diaphragm|가로막(횡격막)||
a|respiration|호흡||
a|inspiration|들숨(흡기)||
a|expiration|날숨(호기)||
a|ventilation|환기||
y|apnea|무호흡|a:없음+pnea:호흡|
y|eupnea|정상호흡|eu:좋은+pnea:호흡|
y|dyspnea|호흡곤란|dys:어려운+pnea:호흡|
y|tachypnea|빠른호흡|tachy:빠른+pnea:호흡|
y|bradypnea|느린호흡|brady:느린+pnea:호흡|
*y|orthopnea|기좌호흡(앉아숨쉬기)|orth:곧은+o:결합모음+pnea:호흡|누우면 숨이 차서 앉아야 편한 호흡
y|hyperventilation|과다환기(과호흡)|hyper:과다+ventilation:환기|
y|Cheyne-Stokes respiration|체인-스토크스호흡||무호흡과 과호흡이 주기적으로 반복
y|hypoxia|저산소증|hyp:저하+ox:산소+ia:상태|
y|anoxia|무산소증|an:없음+ox:산소+ia:상태|
y|hypercapnia|고탄산혈증|hyper:과다+capnia:이산화탄소|
y|asphyxia|질식||
y|cough|기침||
y|sputum|가래(객담)||
y|hemoptysis|객혈|hem:혈액+o:결합모음+ptysis:뱉음|
y|epistaxis|코피(비출혈)|epi:위+staxis:출혈|
y|hiccup|딸꾹질||hiccough
y|wheezing|쌕쌕거림(천명)||
y|rales|수포음||crackles
y|aphonia|소리못냄증(발성불능)|a:없음+phonia:발성|
y|anosmia|후각상실|an:없음+osmia:후각|
d|rhinitis|코염(비염)|rhin:코+itis:염증|
d|sinusitis|굴염(부비동염)|sinus:굴+itis:염증|
d|pharyngitis|인두염|pharyng:인두+itis:염증|
d|tonsillitis|편도염|tonsill:편도+itis:염증|
d|laryngitis|후두염|laryng:후두+itis:염증|
d|bronchitis|기관지염|bronch:기관지+itis:염증|
d|asthma|천식||
d|pneumonia|폐렴|pneumon:폐+ia:상태|
d|pulmonary tuberculosis|폐결핵||TB, 치즈화괴사(caseation)
d|emphysema|폐공기증(폐기종)||
d|chronic obstructive pulmonary disease|만성폐쇄폐질환||COPD
d|atelectasis|무기폐(허파확장부전)|atel:불완전+ectasis:확장|
d|bronchiectasis|기관지확장증|bronchi:기관지+ectasis:확장|
d|pulmonary edema|폐부종||
d|pulmonary embolism|폐색전증||
d|pneumothorax|공기가슴증(기흉)|pneum:공기+o:결합모음+thorax:가슴|
d|hemothorax|혈액가슴증(혈흉)|hem:혈액+o:결합모음+thorax:가슴|
d|empyema|고름가슴증(농흉)||
d|pleurisy|가슴막염(흉막염)||pleuritis
d|acute respiratory distress syndrome|급성호흡곤란증후군||ARDS
d|influenza|인플루엔자(독감)||
d|laryngeal cancer|후두암||
d|lung cancer|폐암||
t|tracheostomy|기관창냄술(기관절개술)|trache:기관+o:결합모음+stomy:창냄|
t|tracheotomy|기관절개|trache:기관+o:결합모음+tomy:절개|
t|endotracheal intubation|기관내삽관|endo:안+trache:기관+al:~의|
t|thoracentesis|가슴천자(흉강천자)|thorac:가슴+centesis:천자|
t|lobectomy|폐엽절제술|lob:엽+ectomy:절제|
t|pneumonectomy|폐절제술|pneumon:폐+ectomy:절제|
t|rhinoplasty|코성형술|rhin:코+o:결합모음+plasty:성형|
t|tonsillectomy|편도절제술|tonsill:편도+ectomy:절제|
t|bronchodilator|기관지확장제|bronch:기관지+o:결합모음+dilator:확장제|
x|spirometry|폐활량측정법|spir:호흡+o:결합모음+metry:측정법|
x|bronchoscopy|기관지경검사|bronch:기관지+o:결합모음+scopy:검사법|
x|arterial blood gas|동맥혈가스분석||ABG
x|pulse oximetry|맥박산소측정법|ox:산소+i:결합모음+metry:측정법|
b|URI|상기도감염|upper respiratory infection|
b|COPD|만성폐쇄폐질환|chronic obstructive pulmonary disease|
b|ARDS|급성호흡곤란증후군|acute respiratory distress syndrome|
b|TB|결핵|tuberculosis|
b|ABG|동맥혈가스분석|arterial blood gas|
b|PFT|폐기능검사|pulmonary function test|
b|SOB|숨참|shortness of breath|
b|RR|호흡수|respiratory rate|
b|O₂|산소|oxygen|
b|CO₂|이산화탄소|carbon dioxide|
b|SpO₂|산소포화도|saturation of peripheral oxygen|
`
});

MT_DATA.push({
  id: 'c11', no: 11, part: '계통', title: '심장혈관·혈액·림프계통', en: 'Cardiovascular, Blood & Lymph', fig: 'heart',
  intro: [
    '온몸순환(체순환): 왼심실 → 대동맥 → 온몸 → 대정맥 → 오른심방.',
    '폐순환: 오른심실 → 허파동맥 → 폐 → 허파정맥 → 왼심방.',
    '전도계: 굴심방결절(심박조율기) → 방실결절 → 방실다발 → 푸르킨예섬유.',
    '심장의 어근: cardi/o · 혈관: angi/o, vas/o · 동맥: arteri/o · 정맥: phleb/o, ven/o.'
  ],
  terms: `
*r|cardi/o|심장|cardi:심장|cardiology 심장학
r|angi/o|혈관|angi:혈관|angiography 혈관조영술
r|vas/o|혈관, 관|vas:혈관|vasoconstriction 혈관수축
r|arteri/o|동맥|arteri:동맥|arteriosclerosis 동맥경화증
r|aort/o|대동맥|aort:대동맥|aortic 대동맥의
r|phleb/o|정맥|phleb:정맥|phlebitis 정맥염
r|ven/o|정맥|ven:정맥|venous 정맥의
r|atri/o|심방|atri:심방|atrial 심방의
r|ventricul/o|심실, 뇌실|ventricul:심실|ventricular 심실의
r|valvul/o|판막|valvul:판막|valvuloplasty 판막성형술
r|coron/o|관(심장동맥)|coron:관|coronary 심장동맥의
r|ather/o|죽(죽상)|ather:죽|atherosclerosis 죽상경화증
r|thromb/o|혈전|thromb:혈전|thrombosis 혈전증
r|embol/o|색전|embol:색전|embolism 색전증
r|hem/o, hemat/o|혈액|hem:혈액|hemorrhage 출혈
r|sphygm/o|맥박|sphygm:맥박|sphygmomanometer 혈압계
r|varic/o|정맥류|varic:정맥류|varicose vein 정맥류
r|granul/o|과립|granul:과립|granulocyte 과립백혈구
r|neutr/o|중성|neutr:중성|neutropenia 호중구감소증
r|lymph/o|림프|lymph:림프|lymphoma 림프종
r|lymphaden/o|림프절|lymphaden:림프절|lymphadenopathy 림프절병증
r|splen/o|지라(비장)|splen:지라|splenomegaly 지라비대
r|thym/o|가슴샘|thym:가슴샘|thymoma 가슴샘종
r|isch/o|억제, 막음|isch:억제|ischemia 허혈
s|-emia|혈액 상태|emia:혈액상태|anemia 빈혈
s|-cytosis|세포 증가|cytosis:세포증가|leukocytosis 백혈구증가증
a|heart|심장||
a|atrium|심방||
a|ventricle|심실||
a|right atrium|오른심방||대정맥에서 정맥혈을 받음
a|left ventricle|왼심실||대동맥으로 혈액을 내보냄
a|septum|사이막(중격)||
a|endocardium|심장속막||
a|myocardium|심장근육층||
a|pericardium|심장막||
a|tricuspid valve|삼첨판||오른심방–오른심실
a|mitral valve|승모판(이첨판)||왼심방–왼심실, bicuspid valve
a|pulmonary valve|폐동맥판||
a|aortic valve|대동맥판||
a|coronary artery|심장동맥(관상동맥)||심장근육에 혈액 공급
a|aorta|대동맥||
a|superior vena cava|위대정맥||
a|inferior vena cava|아래대정맥||
a|pulmonary artery|허파동맥||정맥혈을 폐로
a|pulmonary vein|허파정맥||동맥혈을 심장으로
a|portal vein|문맥(간문맥)||
a|artery|동맥||
a|arteriole|세동맥||
a|capillary|모세혈관||
a|vein|정맥||
a|venule|세정맥||
a|sinoatrial node|굴심방결절||심박조율기(pacemaker)
a|atrioventricular node|방실결절||
a|bundle of His|방실다발(히스다발)||
a|Purkinje fibers|푸르킨예섬유||
*a|systemic circulation|온몸순환(체순환)||왼심실 → 온몸 → 오른심방
*a|pulmonary circulation|폐순환||오른심실 → 폐 → 왼심방
a|systole|수축기||
a|diastole|확장기||
a|blood pressure|혈압||
a|erythrocyte|적혈구||RBC
a|hemoglobin|혈색소(헤모글로빈)||
a|leukocyte|백혈구||WBC
a|neutrophil|호중구||
a|eosinophil|호산구||알레르기·기생충
a|basophil|호염기구||히스타민·헤파린 분비
a|lymphocyte|림프구||
a|monocyte|단핵구||
a|platelet|혈소판||thrombocyte, 혈액응고
a|plasma|혈장||
a|serum|혈청||
a|lymph|림프||
a|lymph node|림프절||
a|thoracic duct|가슴림프관||
a|spleen|지라(비장)||
a|thymus|가슴샘(흉선)||
y|arrhythmia|부정맥|a:없음+rrhythm:리듬+ia:상태|
y|bradycardia|느린맥(서맥)|brady:느린+card:심장+ia:상태|
y|tachycardia|빠른맥(빈맥)|tachy:빠른+card:심장+ia:상태|
y|palpitation|두근거림(심계항진)||
y|murmur|잡음(심잡음)||
y|cyanosis|청색증|cyan:푸른+osis:상태|
y|edema|부종||
y|congestion|울혈||
y|ischemia|허혈|isch:억제+emia:혈액상태|
d|hypertension|고혈압|hyper:과다+tension:압력|HTN
d|hypotension|저혈압|hypo:저하+tension:압력|
*d|cardiomegaly|심장비대|cardi:심장+o:결합모음+megaly:비대|
d|cardiomyopathy|심장근육병증|cardi:심장+o:결합모음+my:근육+o:결합모음+pathy:질병|
d|angina pectoris|협심증||
d|myocardial infarction|심근경색증||MI
d|myocarditis|심근염|my:근육+o:결합모음+card:심장+itis:염증|
d|endocarditis|심장속막염(심내막염)|endo:안+card:심장+itis:염증|
d|pericarditis|심장막염|peri:주위+card:심장+itis:염증|
d|congestive heart failure|울혈심부전||CHF
d|coronary artery disease|심장동맥질환||CAD
d|mitral regurgitation|승모판역류||
d|valvular stenosis|판막협착||
d|atrial fibrillation|심방세동||AF
d|aneurysm|동맥류(동맥자루)||
d|arteriosclerosis|동맥경화증|arteri:동맥+o:결합모음+sclerosis:경화|
d|atherosclerosis|죽상경화증|ather:죽+o:결합모음+sclerosis:경화|
d|thrombus|혈전||
d|thrombosis|혈전증|thromb:혈전+osis:상태|
d|embolus|색전||
d|embolism|색전증|embol:색전+ism:상태|
d|infarction|경색증||
d|varicose vein|정맥류||
d|phlebitis|정맥염|phleb:정맥+itis:염증|
d|deep vein thrombosis|심부정맥혈전증||DVT
d|anemia|빈혈|an:없음+emia:혈액상태|
d|leukemia|백혈병|leuk:흰+emia:혈액상태|
d|hemophilia|혈우병|hem:혈액+o:결합모음+philia:친화|
d|leukocytosis|백혈구증가증|leuk:흰+o:결합모음+cytosis:세포증가|
d|lymphocytopenia|림프구감소증|lymph:림프+o:결합모음+cyt:세포+o:결합모음+penia:감소|
d|thrombocytopenia|혈소판감소증|thromb:혈전+o:결합모음+cyt:세포+o:결합모음+penia:감소|
d|lymphadenopathy|림프절병증|lymphaden:림프절+o:결합모음+pathy:질병|
d|splenomegaly|지라비대(비장비대)|splen:지라+o:결합모음+megaly:비대|
d|hemolysis|용혈|hem:혈액+o:결합모음+lysis:분해|
t|cardiopulmonary resuscitation|심폐소생술||CPR
t|defibrillation|제세동||
t|catheterization|카테터삽입(도관삽입)||
t|percutaneous transluminal coronary angioplasty|경피경혈관심장동맥성형술||PTCA
t|coronary artery bypass graft|심장동맥우회로이식술||CABG
t|pacemaker implantation|인공심박조율기삽입||
t|heart transplantation|심장이식||
t|embolectomy|색전제거술|embol:색전+ectomy:절제|
t|aneurysmectomy|동맥류절제술|aneurysm:동맥류+ectomy:절제|
t|arteriotomy|동맥절개술|arteri:동맥+o:결합모음+tomy:절개|
t|angioplasty|혈관성형술|angi:혈관+o:결합모음+plasty:성형|
t|splenectomy|지라절제술|splen:지라+ectomy:절제|
t|transfusion|수혈|trans:통과+fusion:붓기|
t|bone marrow transplantation|골수이식||BMT
x|electrocardiography|심전도검사|electr:전기+o:결합모음+cardi:심장+o:결합모음+graphy:기록법|ECG, EKG
x|echocardiography|심장초음파검사|ech:음향+o:결합모음+cardi:심장+o:결합모음+graphy:기록법|
x|angiography|혈관조영술|angi:혈관+o:결합모음+graphy:기록법|
x|Holter monitoring|홀터감시(24시간 심전도)||
x|complete blood count|전혈구계산||CBC
x|sphygmomanometry|혈압측정법|sphygm:맥박+o:결합모음+mano:압력+metry:측정법|
x|lymphangiography|림프관조영술|lymph:림프+angi:혈관+o:결합모음+graphy:기록법|
b|BP|혈압|blood pressure|
b|HR|심박수|heart rate|
b|ECG, EKG|심전도|electrocardiogram|
b|CPR|심폐소생술|cardiopulmonary resuscitation|
b|MI|심근경색증|myocardial infarction|
b|CHF|울혈심부전|congestive heart failure|
b|CAD|심장동맥질환|coronary artery disease|
b|HTN|고혈압|hypertension|
b|AF|심방세동|atrial fibrillation|
b|DVT|심부정맥혈전증|deep vein thrombosis|
b|CABG|심장동맥우회로이식술|coronary artery bypass graft|
b|PTCA|경피경혈관심장동맥성형술|percutaneous transluminal coronary angioplasty|
b|SA node|굴심방결절|sinoatrial node|
b|AV node|방실결절|atrioventricular node|
b|CBC|전혈구계산|complete blood count|
b|RBC|적혈구|red blood cell|
b|WBC|백혈구|white blood cell|
b|Hb|혈색소|hemoglobin|
b|Hct|적혈구용적률|hematocrit|
b|PLT|혈소판|platelet|
`
});

MT_DATA.push({
  id: 'c12', no: 12, part: '계통', title: '비뇨계통', en: 'Urinary System',
  intro: [
    '비뇨계통: 콩팥(2) → 요관(2) → 방광 → 요도.',
    '콩팥의 기능 단위는 콩팥단위(nephron) = 토리(사구체) + 보우만주머니 + 세관.',
    '콩팥의 어근 nephr/o(그리스어) · ren/o(라틴어), 방광은 cyst/o · vesic/o.',
    '-uria: anuria(무뇨) · oliguria(핍뇨) · polyuria(다뇨) · hematuria(혈뇨) · dysuria(배뇨곤란).'
  ],
  terms: `
*r|nephr/o|콩팥(신장)|nephr:콩팥|nephrectomy 신장절제술
r|ren/o|콩팥(신장)|ren:콩팥|renal 콩팥의
r|glomerul/o|토리(사구체)|glomerul:토리|glomerulonephritis 토리콩팥염
r|pyel/o|콩팥깔때기(신우)|pyel:신우|pyelonephritis 신우신염
r|cali/o, calic/o|콩팥잔(신배)|cali:콩팥잔|caliectasis 콩팥잔확장
r|ureter/o|요관|ureter:요관|ureterolithiasis 요관돌증
r|cyst/o|방광, 주머니|cyst:방광|cystitis 방광염
r|vesic/o|방광|vesic:방광|vesicostomy 방광창냄술
r|urethr/o|요도|urethr:요도|urethritis 요도염
r|meat/o|구멍(요도구)|meat:구멍|meatotomy 요도구절개술
r|ur/o, urin/o|소변, 오줌|ur:소변|urology 비뇨의학
r|azot/o|질소, 요소|azot:질소|azotemia 질소혈증
r|lith/o|돌, 결석|lith:돌|lithotripsy 쇄석술
r|olig/o|적은|olig:적은|oliguria 핍뇨
*s|-uria|소변 상태|uria:소변|hematuria 혈뇨
a|kidney|콩팥(신장)||배막뒤기관(후복막기관)
a|renal cortex|콩팥겉질||
a|renal medulla|콩팥속질||
a|renal pyramid|콩팥피라미드||
a|renal pelvis|콩팥깔때기(신우)||
a|calyx|콩팥잔(신배)||
a|hilum|콩팥문||
a|nephron|콩팥단위(네프론)||
a|glomerulus|토리(사구체)||
a|Bowman's capsule|보우만주머니||
a|renal tubule|콩팥세관||
a|loop of Henle|헨레고리||
a|collecting duct|집합관||
a|ureter|요관||콩팥 → 방광
a|urinary bladder|방광||
a|trigone|방광삼각||
a|urethra|요도||
a|urinary meatus|요도구멍||
a|urine|소변(오줌)||
a|micturition|배뇨||urination, voiding
y|uremia|요독증|ur:소변+emia:혈액상태|
y|enuresis|유뇨증(야뇨증)||
y|diuresis|이뇨||
y|urinary incontinence|요실금||
y|urinary retention|요저류(요폐)||
y|dysuria|배뇨곤란(배뇨통)|dys:어려운+uria:소변|
*y|anuria|무뇨증|an:없음+uria:소변|
y|oliguria|핍뇨(소변감소증)|olig:적은+uria:소변|
*y|polyuria|다뇨증|poly:많은+uria:소변|
y|hematuria|혈뇨|hemat:혈액+uria:소변|
y|pyuria|농뇨|py:고름+uria:소변|
y|proteinuria|단백뇨|protein:단백질+uria:소변|
y|glycosuria|당뇨|glycos:당+uria:소변|
y|nocturia|야간뇨|noct:밤+uria:소변|
y|albuminuria|알부민뇨|albumin:알부민+uria:소변|
y|azotemia|질소혈증|azot:질소+emia:혈액상태|
d|bladder cancer|방광암||
d|cystitis|방광염|cyst:방광+itis:염증|
d|chronic kidney disease|만성콩팥병(만성신부전)||CKD
d|renal failure|콩팥기능상실(신부전)||
d|glomerulonephritis|토리콩팥염(사구체신염)|glomerul:토리+o:결합모음+nephr:콩팥+itis:염증|
d|pyelonephritis|신우신염|pyel:신우+o:결합모음+nephr:콩팥+itis:염증|
d|nephrolithiasis|콩팥돌증(신석증)|nephr:콩팥+o:결합모음+lithiasis:결석증|
d|nephrosclerosis|콩팥경화증(신경화증)|nephr:콩팥+o:결합모음+sclerosis:경화|
d|nephrotic syndrome|콩팥증후군(신증후군)||심한 단백뇨·부종
d|hydronephrosis|물콩팥증(수신증)|hydr:물+o:결합모음+nephr:콩팥+osis:상태|
d|nephromegaly|콩팥비대|nephr:콩팥+o:결합모음+megaly:비대|
d|renal cell carcinoma|콩팥세포암||
d|urethritis|요도염|urethr:요도+itis:염증|
d|urethral stricture|요도협착||
d|meatal stenosis|요도구협착||
d|cystocele|방광탈출증|cyst:방광+o:결합모음+cele:탈출|
d|caliectasis|콩팥잔확장|cali:콩팥잔+ectasis:확장|
d|urinary tract infection|요로감염||UTI
*t|nephrectomy|콩팥절제술(신장절제술)|nephr:콩팥+ectomy:절제|
t|nephrotomy|콩팥절개술|nephr:콩팥+o:결합모음+tomy:절개|
t|nephrostomy|콩팥창냄술(신루술)|nephr:콩팥+o:결합모음+stomy:창냄|
t|nephropexy|콩팥고정술|nephr:콩팥+o:결합모음+pexy:고정|
t|nephrolithotomy|콩팥돌제거술|nephr:콩팥+o:결합모음+lith:돌+o:결합모음+tomy:절개|
t|cystectomy|방광절제술|cyst:방광+ectomy:절제|
t|cystostomy|방광창냄술|cyst:방광+o:결합모음+stomy:창냄|
t|lithotripsy|쇄석술(돌분쇄술)|lith:돌+o:결합모음+tripsy:분쇄|
t|extracorporeal shock wave lithotripsy|체외충격파쇄석술||ESWL
t|dialysis|투석|dia:통과+lysis:분리|
t|hemodialysis|혈액투석|hem:혈액+o:결합모음+dialysis:투석|
t|peritoneal dialysis|복막투석||
t|renal transplantation|콩팥이식||
t|urinary catheterization|요도카테터삽입(도뇨)||
t|meatotomy|요도구절개술|meat:구멍+o:결합모음+tomy:절개|
x|urinalysis|소변검사|urin:소변+alysis:분석|UA
x|cystoscopy|방광경검사|cyst:방광+o:결합모음+scopy:검사법|
*x|intravenous pyelography|정맥신우조영술(정맥요로조영술)|intra:안+ven:정맥+ous:~의|IVP, 조영제를 정맥주사 후 콩팥·요관·방광 촬영
x|kidney ureter bladder|콩팥요관방광 단순촬영||KUB
x|renal angiography|콩팥혈관조영술||
x|voiding cystourethrography|배뇨방광요도조영술||VCUG
x|renal biopsy|콩팥생검||
x|blood urea nitrogen|혈액요소질소||BUN
b|UA|소변검사|urinalysis|
b|UTI|요로감염|urinary tract infection|
b|KUB|콩팥·요관·방광 단순촬영|kidney, ureter, bladder|
b|IVP|정맥신우조영술|intravenous pyelography|
b|VCUG|배뇨방광요도조영술|voiding cystourethrography|
b|BUN|혈액요소질소|blood urea nitrogen|
b|Cr|크레아티닌|creatinine|
b|CKD|만성콩팥병|chronic kidney disease|
b|ESRD|말기콩팥병|end-stage renal disease|
b|ARF|급성콩팥기능상실|acute renal failure|
b|HD|혈액투석|hemodialysis|
b|PD|복막투석|peritoneal dialysis|
b|ESWL|체외충격파쇄석술|extracorporeal shock wave lithotripsy|
b|GFR|토리여과율|glomerular filtration rate|
`
});

MT_DATA.push({
  id: 'c13', no: 13, part: '계통', title: '생식계통 (남성·여성·산과)', en: 'Reproductive System',
  intro: [
    '남성: 고환 → 부고환 → 정관 → 사정관 → 요도, 부속샘은 정낭·전립샘·망울요도샘.',
    '여성: 난소 → 자궁관(난관) → 자궁 → 질, 외부생식기는 음문(외음).',
    '산과 용어: gravida(임신 횟수), para(분만 횟수), primi-(처음), multi-(많은), nulli-(없음).',
    '잠복고환(cryptorchidism): crypt(숨은) + orchid(고환) + ism(상태).'
  ],
  terms: `
r|orchi/o, orchid/o|고환|orchi:고환|orchitis 고환염
r|test/o|고환|test:고환|testosterone 테스토스테론
r|epididym/o|부고환|epididym:부고환|epididymitis 부고환염
r|vas/o|정관|vas:정관|vasectomy 정관절제술
r|prostat/o|전립샘|prostat:전립샘|prostatitis 전립샘염
r|andr/o|남성|andr:남성|androgen 남성호르몬
r|sperm/o, spermat/o|정자|spermat:정자|azoospermia 무정자증
r|balan/o|음경귀두|balan:귀두|balanitis 귀두염
r|phall/o|음경|phall:음경|phalloplasty 음경성형술
r|crypt/o|숨은|crypt:숨은|cryptorchidism 잠복고환증
r|gonad/o|생식샘|gonad:생식샘|gonadotropin 생식샘자극호르몬
r|oophor/o, ovari/o|난소|oophor:난소|oophorectomy 난소절제술
r|salping/o|자궁관(난관)|salping:난관|salpingectomy 난관절제술
r|hyster/o, metr/o, uter/o|자궁|hyster:자궁|hysterectomy 자궁절제술
r|cervic/o|자궁목(자궁경부)|cervic:자궁목|cervicitis 자궁목염
r|colp/o, vagin/o|질|colp:질|colposcopy 질확대경검사, vaginitis 질염
r|vulv/o, episi/o|음문(외음)|episi:외음|episiotomy 회음절개술
r|perine/o|회음|perine:회음|perineorrhaphy 회음봉합술
r|mamm/o, mast/o|유방|mamm:유방|mammography 유방촬영술
r|men/o|월경|men:월경|menorrhagia 월경과다
r|gynec/o|여성|gynec:여성|gynecology 부인과학
r|ov/o, o/o|난자|ov:난자|ovulation 배란
r|amni/o|양막|amni:양막|amniocentesis 양수천자
r|chori/o|융모막|chori:융모막|choriocarcinoma 융모막암종
r|nat/o|출생|nat:출생|neonatal 신생아의
r|gravid/o|임신|gravid:임신|primigravida 첫임신부
s|-para|분만한 여성|para:분만|primipara 초산부, multipara 다산부, nullipara 미분만부
s|-gravida|임신한 여성|gravida:임신부|primigravida 첫임신부
s|-tocia|분만|tocia:분만|dystocia 난산
s|-arche|시작|arche:시작|menarche 초경
a|testis|고환||정자·테스토스테론 생산
a|scrotum|음낭||
a|seminiferous tubule|정세관||
a|epididymis|부고환||
a|vas deferens|정관||
a|seminal vesicle|정낭||
a|ejaculatory duct|사정관||
a|prostate gland|전립샘||
a|bulbourethral gland|망울요도샘||
a|spermatic cord|정삭||
a|penis|음경||
a|glans penis|음경귀두||
a|prepuce|음경꺼풀(포피)||
a|semen|정액||
a|sperm|정자||spermatozoon
a|ovary|난소||에스트로겐·프로게스테론 분비
a|fallopian tube|자궁관(난관)||uterine tube
a|uterus|자궁||
a|endometrium|자궁속막(자궁내막)||
a|myometrium|자궁근육층||
a|cervix|자궁목(자궁경부)||
a|vagina|질||
a|vulva|음문(외음)||
a|labia majora|대음순||
a|labia minora|소음순||
a|clitoris|음핵||
a|Bartholin's gland|큰질어귀샘(바르톨린샘)||
a|perineum|샅(회음)||
a|mammary gland|젖샘(유선)||
a|ovulation|배란||
a|menstruation|월경||
a|fertilization|수정||
a|implantation|착상||
a|embryo|배아||수정 후 8주까지
a|fetus|태아||8주부터 출생까지
a|placenta|태반||
a|umbilical cord|탯줄||
a|amnion|양막||
a|amniotic fluid|양수||
a|chorion|융모막||
a|gestation|임신기간||
a|menarche|초경|men:월경+arche:시작|
a|menopause|폐경|men:월경+o:결합모음+pause:멈춤|
d|orchitis|고환염|orchi:고환+itis:염증|
d|epididymitis|부고환염|epididym:부고환+itis:염증|
d|prostatitis|전립샘염|prostat:전립샘+itis:염증|
d|benign prostatic hyperplasia|양성전립샘비대증||BPH
d|prostate cancer|전립샘암||
*d|cryptorchidism|잠복고환증|crypt:숨은+orchid:고환+ism:상태|고환이 음낭으로 내려오지 않음
d|hydrocele|음낭수종|hydr:물+o:결합모음+cele:탈장|
d|varicocele|정계정맥류|varic:정맥류+o:결합모음+cele:탈장|
d|azoospermia|무정자증|a:없음+zoo:생물+sperm:정자+ia:상태|
d|erectile dysfunction|발기부전||ED
d|balanitis|귀두염|balan:귀두+itis:염증|
d|sexually transmitted disease|성매개감염병||STD
d|amenorrhea|무월경|a:없음+men:월경+o:결합모음+rrhea:흐름|
d|dysmenorrhea|월경통(월경곤란증)|dys:어려운+men:월경+o:결합모음+rrhea:흐름|
d|menorrhagia|월경과다|men:월경+o:결합모음+rrhagia:출혈|
d|endometriosis|자궁내막증|endo:안+metri:자궁+osis:상태|
d|uterine myoma|자궁근종||leiomyoma
d|cervical cancer|자궁목암(자궁경부암)||
d|ovarian cyst|난소낭종||
d|vaginitis|질염|vagin:질+itis:염증|
d|salpingitis|난관염|salping:난관+itis:염증|
d|mastitis|젖샘염(유방염)|mast:유방+itis:염증|
d|breast cancer|유방암||
d|ectopic pregnancy|자궁외임신(딴곳임신)|ec:밖+top:장소+ic:~의|eccyesis
d|abortion|유산||
d|placenta previa|전치태반||
d|preeclampsia|전자간증||
d|dystocia|난산|dys:어려운+tocia:분만|
d|choriocarcinoma|융모막암종|chori:융모막+o:결합모음+carcinoma:암종|
d|pseudocyesis|거짓임신(상상임신)|pseudo:거짓+cyesis:임신|
d|infertility|불임||
t|orchiectomy|고환절제술|orchi:고환+ectomy:절제|
t|orchiopexy|고환고정술|orchi:고환+o:결합모음+pexy:고정|잠복고환 치료
t|vasectomy|정관절제술|vas:정관+ectomy:절제|
t|circumcision|포경수술|circum:주위+cision:자름|
t|prostatectomy|전립샘절제술|prostat:전립샘+ectomy:절제|
t|transurethral resection of the prostate|경요도전립샘절제술||TURP
t|hysterectomy|자궁절제술|hyster:자궁+ectomy:절제|
t|oophorectomy|난소절제술|oophor:난소+ectomy:절제|
t|salpingectomy|난관절제술|salping:난관+ectomy:절제|
t|tubal ligation|난관결찰술||
t|dilatation and curettage|자궁목확장소파술||D&C
t|episiotomy|회음절개술|episi:외음+o:결합모음+tomy:절개|
t|perineorrhaphy|회음봉합술|perine:회음+o:결합모음+rrhaphy:봉합|
t|cesarean section|제왕절개술||C-section
t|mastectomy|유방절제술|mast:유방+ectomy:절제|
t|amniocentesis|양수천자|amni:양막+o:결합모음+centesis:천자|
t|amniotomy|양막절개술|amni:양막+o:결합모음+tomy:절개|
x|Papanicolaou smear|자궁목세포검사(팝도말검사)||Pap smear
x|colposcopy|질확대경검사|colp:질+o:결합모음+scopy:검사법|
x|mammography|유방촬영술|mamm:유방+o:결합모음+graphy:기록법|
x|hysterosalpingography|자궁난관조영술|hyster:자궁+o:결합모음+salping:난관+o:결합모음+graphy:기록법|HSG
x|prostate-specific antigen|전립샘특이항원||PSA
b|BPH|양성전립샘비대증|benign prostatic hyperplasia|
b|TURP|경요도전립샘절제술|transurethral resection of the prostate|
b|PSA|전립샘특이항원|prostate-specific antigen|
b|STD|성매개감염병|sexually transmitted disease|
b|ED|발기부전|erectile dysfunction|
b|D&C|확장소파술|dilatation and curettage|
b|C-section|제왕절개술|cesarean section|
b|HSG|자궁난관조영술|hysterosalpingography|
b|LMP|마지막 월경일|last menstrual period|
b|EDC|분만예정일|expected date of confinement|
b|G|임신 횟수|gravida|
b|P|분만 횟수|para|
b|OB|산과|obstetrics|
b|GYN|부인과|gynecology|
b|IVF|체외수정|in vitro fertilization|
`
});

export default MT_DATA;
