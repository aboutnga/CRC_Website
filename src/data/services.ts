export const services = [
  {
    slug:'fraud', icon:'shield',
    title:{ko:'사기 예방 교육과 피해 신고',en:'Fraud prevention & reporting'},
    intro:{ko:'사기 유형별 예방 교육과 피해 신고 방법을 확인하고 담당 기관을 찾아보세요.',en:'Learn the warning signs, find your type of scam and see where to report it.'},
    items:[], prepare:{ko:'',en:''}
  },
  {
    slug:'digital', icon:'monitor',
    title:{ko:'디지털 활용 교육',en:'Digital skills'},
    intro:{ko:'스마트폰과 컴퓨터로 일상에서 필요한 일을 직접 해 보세요.',en:'Practice everyday tasks on your phone or computer.'},
    items:[
      {ko:'사진을 이메일에 첨부하고 받은 파일을 저장하는 법을 익힙니다.',en:'Attach a photo to an email and find a file you downloaded.'},
      {ko:'인터넷에서 필요한 정보를 검색하고 온라인 예약 화면을 따라가 봅니다.',en:'Find information online and practice making an appointment.'},
      {ko:'개인정보를 빼고 AI에 질문하는 법과 답변을 확인하는 법을 배웁니다.',en:'Practice asking AI a question without sharing personal details and check the answer against a trusted source.'}
    ],
    prepare:{ko:'사용하시는 기기와 배우고 싶은 기능 한 가지를 알려주세요. 비밀번호는 직접 입력해 주세요.',en:'Tell us which device you use and one task you want to learn. Always enter your own passwords.'}
  },
  {
    slug:'translation',icon:'globe',
    title:{ko:'영어·한국어 번역',en:'Document translation'},
    intro:{ko:'영어나 한국어로 받은 편지와 일상생활 안내문을 이해하도록 도와드립니다.',en:'Get help understanding everyday letters and notices in Korean or English.'},
    items:[
      {ko:'공공요금 안내문이나 예약 확인서의 주요 내용을 함께 읽어 봅니다.',en:'Read through a utility notice or appointment confirmation together.'},
      {ko:'답변 기한과 연락처, 요청받은 서류를 찾아드립니다.',en:'Identify deadlines, contact information and any documents requested.'},
      {ko:'일상적인 문의나 짧은 답장을 영어 또는 한국어로 옮기는 일을 도와드립니다.',en:'Translate a short everyday question or reply between English and Korean.'}
    ],
    prepare:{ko:'먼저 문서 종류와 필요한 언어만 알려주세요. 공인 번역, 공증, 이민 서류 작성이나 법률 해석은 제공하지 않습니다.',en:'Start with the document type and language you need. CRC does not provide certified translations, notarization, immigration paperwork or legal interpretation.'}
  },
  {
    slug:'business',icon:'briefcase',
    title:{ko:'사업체·비영리단체 설립 안내',en:'Business & nonprofit basics'},
    intro:{ko:'사업체나 비영리단체 등록 절차와 고용주 식별번호(EIN) 신청 방법을 안내합니다.',en:'Learn where to register an organization and how to request an EIN.'},
    items:[
      {ko:'캘리포니아주 공식 등록 사이트에서 절차와 안내 자료를 찾는 법을 보여드립니다.',en:'Find registration instructions on California’s official business website.'},
      {ko:'비영리법인 설립과 면세 신청에 관한 안내 자료를 각각 찾아드립니다.',en:'Locate separate instructions for nonprofit incorporation and tax exemption.'},
      {ko:'연방 국세청(IRS) 사이트에서 직접 EIN 신청을 시작하는 방법을 알려드립니다.',en:'See where to start your own EIN application on the IRS website.'}
    ],
    prepare:{ko:'현재 진행 단계와 궁금한 점을 알려주세요. 법인 형태 선택, 법률·세무 자문이나 서류 작성 대행은 제공하지 않습니다.',en:'Tell us which step you have reached. CRC does not choose a business structure, prepare legal filings or provide legal or tax advice.'}
  },
  {
    slug:'benefits',icon:'users',
    title:{ko:'복지 혜택 안내',en:'Benefits navigation'},
    intro:{ko:'사회보장국(SSA) 업무와 SSI, SSDI, 캘리포니아주 SDI, 메디케어(Medicare) 신청을 한국어와 영어로 도와드립니다.',en:'We help you navigate Social Security (SSA) services and apply for SSI, SSDI, California SDI and Medicare in Korean or English.'},
    items:[
      {ko:'사회보장국(SSA)에서 받은 안내문을 함께 읽고 문의할 곳과 다음 단계를 확인합니다.',en:'Review a Social Security letter together and find out whom to contact and what to do next.'},
      {ko:'보충보장소득(SSI) 신청 방법을 함께 살펴보고 필요한 서류를 정리합니다.',en:'Review how to apply for Supplemental Security Income (SSI) and organize the documents you need.'},
      {ko:'사회보장 장애보험(SSDI) 신청 절차를 단계별로 살펴보고 사회보장국에 문의할 내용을 정리합니다.',en:'Walk through the Social Security Disability Insurance (SSDI) application steps and prepare questions for Social Security.'},
      {ko:'캘리포니아주 장애보험(SDI) 신청 방법을 함께 살펴보고 주 고용개발국(EDD)에 제출할 서류를 확인합니다.',en:'Review how to apply for California State Disability Insurance (SDI) and what documents to submit to the Employment Development Department (EDD).'},
      {ko:'메디케어(Medicare) 가입 안내를 함께 살펴보고 담당 기관에 문의할 내용을 정리합니다.',en:'Review Medicare enrollment information and prepare questions for the agency.'},
      {ko:'거주 지역에서 식료품 지원이나 시니어 식사 서비스를 찾아드립니다.',en:'Look for nearby food assistance and meal programs for seniors.'},
      {ko:'주거비나 전기·가스 요금 지원을 문의할 담당 기관을 찾아드립니다.',en:'Find the office that handles housing or energy bill assistance in your area.'},
      {ko:'기관에 전화할 때 물어볼 질문과 확인할 서류 목록을 함께 정리합니다.',en:'Make a list of questions to ask the agency and documents to check before calling.'}
    ],
    prepare:{ko:'우편번호와 필요한 지원 종류를 알려주세요. 지원 자격과 승인 여부는 담당 기관에서 결정합니다.',en:'Share your ZIP code and the kind of help you need. The agency decides eligibility and approval.'}
  },
  {
    slug:'ihss',icon:'heart',
    title:{ko:'IHSS 재가 돌봄 안내',en:'In-home support (IHSS)'},
    intro:{ko:'가정에서 돌봄을 받기 위한 신청 절차와 준비 서류, 가정 방문 평가 과정을 안내합니다.',en:'Understand the In-Home Supportive Services application, paperwork and home visit.'},
    items:[
      {ko:'신청 전에는 카운티 접수처와 신청 안내 자료를 찾아드립니다.',en:'Before applying, find your county’s IHSS office and application instructions.'},
      {ko:'신청 후에는 카운티에서 요청한 서류와 의료진에게 문의할 사항을 정리합니다.',en:'After applying, organize the county’s document requests and questions for your healthcare provider.'},
      {ko:'가정 방문 전에는 평소 도움이 필요한 일과 담당자에게 물어볼 질문을 정리합니다.',en:'Before a home visit, list daily tasks you need help with and questions for the social worker.'},
      {ko:'결과를 받은 후에는 통지서에서 연락처와 후속 절차를 확인하도록 돕습니다.',en:'After a decision, locate the contact information and next steps on the county notice.'}
    ],
    prepare:{ko:'현재 어느 단계인지 알려주세요. 의료 기록은 보내지 마세요. 승인이나 돌봄 시간을 보장하지 않습니다.',en:'Tell us which step you are on. Please do not send medical records. CRC cannot guarantee approval or a number of care hours.'}
  }
] as const;
export type Service = typeof services[number];
