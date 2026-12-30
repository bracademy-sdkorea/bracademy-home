/* BR ACADEMY · Global Partnership 공개 문구 (한국어 · English · Tiếng Việt)
 * - 공개 페이지(/global-partnership)와 파트너 전용 페이지(/partners/*)가 함께 씁니다.
 * - 이 파일은 공개됩니다. 가격·고객사별 계약 정보는 절대 넣지 마세요. (그런 정보는 private/partners/ 에만)
 * - 공개 문구에는 '마사지' 대신 케어·관리·테라피·릴렉싱을 씁니다.
 * - 디지털 기능 상태: avail = 제공 중, dev = 준비 중, talk = 도입 협의 (실제 개발 상황이 바뀌면 여기만 고치면 됨)
 */
(function (root) {
  var IMG = {
    hero: '/images/hero.jpg',
    training: '/images/practice-6.jpg',
    advisory: '/images/practice-3.jpg',
    digital: '/images/startup/app/chartb-booking.jpg',   // 베트남어 화면 (예시 데이터)
    development: '/images/startup/pkg-d-protocol.jpg',
    record: {
      parcbr: ['/images/partnership/parcbr-headspa.jpg', '/images/partnership/parcbr-care.jpg'],
      msl: ['/images/partnership/msl-display.jpg', '/images/partnership/msl-entrance.jpg'],
      hannam: ['/images/partnership/hannam-sign.jpg', '/images/partnership/hannam-entrance.jpg'],
      seolhaewon: ['/images/partnership/seolhaewon-spa-booth.jpg', '/images/partnership/seolhaewon-spa-hall.jpg']
    }
  };

  // 플랜 비교표: [그룹, 항목키, ADVISORY, DIGITAL, INTEGRATED]
  var MATRIX = [
    ['adv', 'r1', 1, 0, 1],
    ['adv', 'r2', 1, 0, 1],
    ['adv', 'r3', 1, 0, 1],
    ['dig', 'r4', 0, 1, 1],
    ['dig', 'r5', 0, 1, 1],
    ['dig', 'r6', 0, 1, 1],
    ['dig', 'r7', 0, 1, 1],
    ['dig', 'r8', 0, 1, 1]
  ];
  // 디지털 기능별 상태 (services.s3.items 순서와 같음)
  var DIGITAL_STATUS = ['dev', 'avail', 'avail', 'avail', 'talk'];
  // 앱 화면 (services.shots.caps 순서와 같음) · w: wide = 넓게, phone = 휴대폰 화면
  var SHOTS = [
    { src: '/images/startup/app/chartb-checkout.jpg' },
    { src: '/images/startup/app/chartb-customer.jpg' },
    { src: '/images/startup/app/chartb-mobile.jpg', w: 'phone' },
    { src: '/images/startup/app/chartb-survey.jpg', w: 'phone' }
  ];

  var T = {
    ko: {
      htmlLang: 'ko',
      title: 'Global Partnership · 운영 및 성장 파트너십 | BR ACADEMY',
      desc: '스파 오픈과 전문 교육 이후에도 BR ACADEMY가 함께합니다. 전문 인력 교육, 정기 운영 자문, 디지털 스파 운영 시스템, 신규 프로그램 개발과 지점 확장을 지원하는 연간 파트너십.',
      nav: { home: 'BR ACADEMY 홈', startup: '창업패키지', plans: '플랜 비교', contact: '파트너십 문의' },
      hero: {
        eyebrow: 'GLOBAL PARTNERSHIP · 운영 및 성장 파트너십',
        tag: 'Beyond Opening, Towards Sustainable Growth.',
        tagLocal: '오픈을 넘어, 지속 가능한 성장으로.',
        p1: 'BR ACADEMY는 스파의 성공적인 오픈부터 안정적인 운영과 지속적인 성장까지 함께합니다.',
        p2: '2014년부터 한국에서 직접 스파를 운영하며 축적한 실무 경험을 바탕으로 전문 인력 교육, 운영 자문, 디지털 시스템 및 사업 확장을 지원합니다.',
        btn1: '파트너십 문의하기', btn2: '플랜 비교 보기',
        caption: 'PARC BR · CHEONGDAM, SEOUL',
        imgAlt: '파크비알 청담 매장 외관',
        facts: [['2014', '한국에서 직접 스파 운영을 시작한 해'], ['3', '서울·분당의 스파비알·파크비알 매장'], ['12', '오픈을 지원한 매장']]
      },
      record: { eyebrow: 'OPENING RECORD', title: '오픈을 함께한 매장', p: 'BR ACADEMY 원장들이 오픈 준비를 도운 매장들입니다. 공간 동선, 운영 인력, 메뉴와 서비스 흐름처럼 문을 열기까지 필요한 부분을 함께 준비했습니다.',
        placesLabel: '오픈을 도운 곳', trainLabel: '교육을 진행한 곳',
        trainings: ['미국 하와이', '일본 도쿄', 'UAE 두바이', '베트남 호찌민', '베트남 하노이', '태국 방콕', '캐나다 몬트리올', '서울 잠실', '부산'],
        places: ['서울 청담', '서울 청담', '서울 영등포', '서울 노원', '서울 한남', '서울 잠실', '분당 정자', '인천 송도', '제주', '강원 양양', '베트남 하노이'],
        map: { open: '오픈 지원', train: '교육', wTitle: '해외 · 오픈 지원 1곳 · 교육 7곳', krTitle: '대한민국 · 오픈 지원 9곳', krNote: '서울: 청담 2곳 · 영등포 · 노원 · 한남 · 잠실(오픈·교육)',
          names: { korea: ['대한민국', '오픈 9곳'], tokyo: ['도쿄', ''], shanghai: ['상하이', ''], romania: ['루마니아', ''], hanoi: ['하노이', '오픈 · 교육'], hcmc: ['호찌민', ''], bangkok: ['방콕', ''], dubai: ['두바이', ''],
            seoul: ['서울 6곳', ''], bundang: ['분당 정자', ''], songdo: ['인천 송도', ''], yangyang: ['강원 양양', '교육'], jeju: ['제주', ''], busan: ['부산', '교육'] } },
        cases: [{ title: '파크비알 청담', sub: '서울 청담 · 오픈 지원', imgs: 'parcbr', caps: ['헤드스파 룸', '케어 룸'] }, { title: '메디스킨 라운지', sub: '오픈 지원', imgs: 'msl', caps: ['제품 진열', '입구'] }, { title: '웰니스 더 한남', sub: '서울 한남 · 오픈 지원', imgs: 'hannam', caps: ['매장 사인', '입구 라운지'] }, { title: '설해원 면역공방', sub: '강원 양양 · 교육', imgs: 'seolhaewon', caps: ['스파 부스', '스파 부스 복도'] }] },
      about: {
        eyebrow: 'WHY PARTNERSHIP',
        title: '오픈 이후에도,\n전문가의 경험이 함께합니다.',
        p1: 'BR ACADEMY와 스파 오픈 또는 전문 교육을 함께한 파트너사를 위한 연간 협력 프로그램입니다.',
        p2: '직원의 변화에도 일관된 서비스 품질을 유지하고, 변화하는 고객의 요구에 맞춰 새로운 프로그램을 도입하며, 안정적으로 사업을 확장할 수 있도록 지원합니다.',
        journey: [['01', 'OPENING', '스파 오픈 컨설팅'], ['02', 'TRAINING', '전문 테라피스트 교육'], ['03', 'PARTNERSHIP', '연간 운영 · 성장 파트너십']],
        journeyNote: '스파 오픈 또는 전문 교육을 BR ACADEMY와 함께한 파트너사가 대상입니다.'
      },
      services: {
        eyebrow: 'WHAT WE SUPPORT',
        title: '파트너십 서비스 영역',
        desc: '실제 매장을 운영하는 원장들이 교육부터 운영, 시스템, 확장까지 단계별로 함께합니다.',
        list: [
          { no: '01', en: 'PROFESSIONAL TRAINING', kr: '전문 인력 교육 및 역량 관리', d: '직원의 변화에도 일관된 서비스 품질을 유지할 수 있도록 체계적인 전문 교육을 제공합니다.', items: ['신규 테라피스트 교육', '기존 직원 보수교육', '테크닉 숙련도 평가 및 피드백', '전문 제품 및 장비 활용 교육'], img: 'training', alt: 'BR ACADEMY 1:1 실습 교육 현장' },
          { no: '02', en: 'BUSINESS ADVISORY', kr: '정기 운영 및 경영 자문', d: '실제 스파 운영 경험을 바탕으로 현장에서 발생하는 다양한 운영 과제를 함께 해결합니다.', items: ['정기 온라인 컨설팅', '서비스 품질 및 고객 경험 개선', '프로그램 구성 및 매출 전략 자문', '직원 운영 및 고객관리 자문'], img: 'advisory', alt: 'BR ACADEMY 김수진 대표원장 강의 현장' },
          { no: '03', en: 'DIGITAL SOLUTIONS', kr: '디지털 스파 운영 시스템 · Chart B(차트비)', d: '고객의 첫 상담부터 관리 이력과 테라피스트의 업무 기록까지 체계적으로 관리할 수 있는 디지털 운영 환경을 제공합니다.', items: ['디지털 고객 등록 및 상담차트', '고객별 관리 이력', '프로그램 및 관리 기록', '테라피스트별 업무 기록', '운영 데이터 관리 및 분석'], img: 'digital', alt: '실제 매장에서 쓰는 운영 시스템 예약 화면', tablet: true },
          { no: '04', en: 'BUSINESS DEVELOPMENT', kr: '신규 프로그램 개발 및 사업 확장', d: '파트너사의 시장 환경과 사업 성장 단계에 따라 새로운 서비스와 확장 전략을 제안합니다.', items: ['신규 테라피 프로그램 도입', '전문 제품 및 장비 선정 자문', '신규 지점 오픈 컨설팅', '서비스 및 운영 표준화 지원'], img: 'development', alt: '스파비알 페이셜 케어 장면', arch: true }
        ],
        status: { avail: '제공 중', dev: '준비 중', talk: '도입 협의' },
        tabletCap: '베트남어 화면 · 예시 데이터',
        digitalNote: '실제 매장에서 사용 중인 기능을 기준으로 표시했습니다. 한국어·베트남어 화면을 제공하며(금액 ₫ · 24시간 표기), 다른 언어와 현지화 범위는 도입 시 협의합니다.',
        shots: { eyebrow: 'APP SCREENS', title: '운영 관리 앱 Chart B(차트비) 미리보기', note: '화면은 예시 데이터입니다. 실제 고객 정보는 매장별로 따로 보관됩니다.',
          caps: ['계산 · 동(₫) 금액, 횟수권·정액권 차감', '고객 카드 · 결제·차트·예약 기록을 한곳에', '휴대폰 예약표', '고객 휴대폰으로 보내는 방문 전 설문'] }
      },
      plans: {
        eyebrow: 'PARTNERSHIP PLANS',
        title: '사업의 성장 단계에 맞는 파트너십',
        desc: '세 가지 연간 파트너십을 비교해 보세요. 파트너사의 운영 상황에 맞춰 범위를 함께 정합니다.',
        corner: 'INCLUDED',
        names: [['ADVISORY', '정기 운영 자문', '정기 온라인 자문으로 운영 과제를 함께 풀어 갑니다.'], ['DIGITAL', '디지털 운영 시스템', '고객과 관리 기록을 디지털로 관리합니다.'], ['INTEGRATED', '통합 파트너십', '정기 자문과 디지털 시스템을 함께 운영합니다.']],
        groups: { adv: 'ADVISORY', dig: 'DIGITAL' },
        rows: {
          r1: ['월 1회 온라인 정기 컨설팅', '회당 2시간 · 연간 총 24시간'],
          r2: ['서비스 및 운영 자문'],
          r3: ['프로그램 구성 및 매출 전략 자문'],
          r4: ['디지털 고객 상담차트'],
          r5: ['고객 관리 이력'],
          r6: ['테라피스트 업무 기록'],
          r7: ['프로그램 관리'],
          r8: ['운영 데이터 분석']
        },
        yes: '포함', no: '미포함',
        term: ['계약 단위', '연간'],
        fee: ['비용', '상담 후 제안'],
        integratedNote: '정기 운영 자문과 디지털 운영 시스템 통합 제공',
        note: '신규 직원 교육, 보수교육, 신규 프로그램 개발 및 신규 지점 확장 컨설팅은 파트너사의 요청에 따라 별도로 구성됩니다.',
        btn: '파트너십 문의하기', btnEn: ''
      },
      process: {
        eyebrow: 'HOW IT STARTS',
        title: '파트너십 진행 절차',
        steps: [['상담 신청', '메신저나 이메일로 현재 매장 상황을 알려주세요.'], ['운영 진단', '직원 구성, 메뉴, 고객 관리 방식을 함께 확인합니다.'], ['맞춤 제안', '플랜과 추가 서비스 범위를 파트너사별로 제안합니다.'], ['연간 협력 시작', '정해진 일정에 맞춰 자문과 시스템 지원을 시작합니다.']]
      },
      contact: {
        eyebrow: 'PARTNERSHIP INQUIRY',
        title: '파트너십 문의하기',
        p: '현재 매장 상황과 관심 있는 플랜을 알려주시면, 파트너사에 맞는 범위를 제안해 드립니다.',
        msg: '[BR ACADEMY Global Partnership] 안녕하세요, 파트너십에 대해 문의드립니다.',
        kakao: '카카오톡 문의', whatsapp: 'WhatsApp 문의', line: 'LINE 문의', ig: 'Instagram DM', email: '이메일 문의',
        showKakao: true
      },
      footer: { home: '홈', startup: '창업패키지', education: '교육과정' }
    },

    en: {
      htmlLang: 'en',
      title: 'Global Partnership · Operation & Growth Partnership | BR ACADEMY',
      desc: 'BR ACADEMY stays with you after opening and training — professional staff training, regular operation advisory, a digital spa operation system, new program development and branch expansion in one annual partnership.',
      nav: { home: 'BR ACADEMY Home', startup: 'Startup Package', plans: 'Plans', contact: 'Inquire' },
      hero: {
        eyebrow: 'GLOBAL PARTNERSHIP · Operation & Growth',
        tag: 'Beyond Opening, Towards Sustainable Growth.',
        tagLocal: '',
        p1: 'BR ACADEMY stays with you from a successful spa opening to stable operation and continued growth.',
        p2: 'Drawing on hands-on experience from running our own spas in Korea since 2014, we support professional training, operational advisory, digital systems and business expansion.',
        btn1: 'Partnership Inquiry', btn2: 'Compare Plans',
        caption: 'PARC BR · CHEONGDAM, SEOUL',
        imgAlt: 'PARC BR Cheongdam spa exterior',
        facts: [['2014', 'The year we began running our own spas in Korea'], ['3', 'SPA BR and PARC BR locations in Seoul and Bundang'], ['12', 'Spas we have helped open']]
      },
      record: { eyebrow: 'OPENING RECORD', title: 'Spas we have helped open', p: 'Spas our directors have helped prepare for opening — working together on space flow, staffing, menus and the service journey, everything needed before the doors open.',
        placesLabel: 'Openings we supported', trainLabel: 'Where we have trained',
        trainings: ['Hawaii, USA', 'Tokyo, Japan', 'Dubai, UAE', 'Ho Chi Minh City, Vietnam', 'Hanoi, Vietnam', 'Bangkok, Thailand', 'Montreal, Canada', 'Jamsil, Seoul', 'Busan'],
        places: ['Cheongdam, Seoul', 'Cheongdam, Seoul', 'Yeongdeungpo, Seoul', 'Nowon, Seoul', 'Hannam, Seoul', 'Jamsil, Seoul', 'Jeongja, Bundang', 'Songdo, Incheon', 'Jeju', 'Yangyang, Gangwon', 'Hanoi, Vietnam'],
        map: { open: 'Opening support', train: 'Training', wTitle: 'Overseas · 1 opening · 7 training sites', krTitle: 'Korea · 9 openings', krNote: 'Seoul: Cheongdam (2) · Yeongdeungpo · Nowon · Hannam · Jamsil (opening & training)',
          names: { korea: ['Korea', '9 openings'], tokyo: ['Tokyo', ''], shanghai: ['Shanghai', ''], romania: ['Romania', ''], hanoi: ['Hanoi', 'Opening · training'], hcmc: ['Ho Chi Minh City', ''], bangkok: ['Bangkok', ''], dubai: ['Dubai', ''],
            seoul: ['Seoul · 6', ''], bundang: ['Jeongja, Bundang', ''], songdo: ['Songdo, Incheon', ''], yangyang: ['Yangyang', 'Training'], jeju: ['Jeju', ''], busan: ['Busan', 'Training'] } },
        cases: [{ title: 'PARC BR Cheongdam', sub: 'Cheongdam, Seoul · Opening support', imgs: 'parcbr', caps: ['Head spa room', 'Treatment room'] }, { title: 'MEDI SKIN LOUNGE', sub: 'Opening support', imgs: 'msl', caps: ['Product display', 'Entrance'] }, { title: 'Wellness, the Hannam', sub: 'Hannam, Seoul · Opening support', imgs: 'hannam', caps: ['Signage', 'Entrance lounge'] }, { title: 'Myeonyeok Gongbang at Seolhaewon', sub: 'Yangyang, Gangwon · Training', imgs: 'seolhaewon', caps: ['Spa booths', 'Spa booth corridor'] }] },
      about: {
        eyebrow: 'WHY PARTNERSHIP',
        title: 'Beyond the opening,\nexpert experience stays with you.',
        p1: 'An annual partnership program for spas that opened with BR ACADEMY or completed our professional training.',
        p2: 'We help you keep service quality consistent through staff changes, introduce new programs as client needs evolve, and expand your business with confidence.',
        journey: [['01', 'OPENING', 'Spa opening consulting'], ['02', 'TRAINING', 'Professional therapist training'], ['03', 'PARTNERSHIP', 'Annual operation & growth partnership']],
        journeyNote: 'Available to partners who opened their spa or trained with BR ACADEMY.'
      },
      services: {
        eyebrow: 'WHAT WE SUPPORT',
        title: 'Partnership Services',
        desc: 'Directors who run real spas every day work with you step by step — from training and operation to systems and expansion.',
        list: [
          { no: '01', en: 'PROFESSIONAL TRAINING', kr: 'Professional training & skill management', d: 'Structured professional training that keeps service quality consistent, even as your team changes.', items: ['Training for new therapists', 'Refresher training for current staff', 'Technique assessment and feedback', 'Training on professional products and devices'], img: 'training', alt: 'Hands-on 1:1 training at BR ACADEMY' },
          { no: '02', en: 'BUSINESS ADVISORY', kr: 'Regular operation & business advisory', d: 'Based on real spa operating experience, we work through the operational challenges that arise on site, together.', items: ['Regular online consulting', 'Service quality and client experience improvement', 'Program structure and sales strategy advice', 'Staff management and client care advice'], img: 'advisory', alt: 'Director Sujin Kim lecturing at BR ACADEMY' },
          { no: '03', en: 'DIGITAL SOLUTIONS', kr: 'Digital spa operation system · Chart B', d: 'A digital operating environment that organizes everything from a client’s first consultation to treatment history and therapist work records.', items: ['Digital client registration & consultation chart', 'Treatment history by client', 'Program and treatment records', 'Work records by therapist', 'Operating data management & analysis'], img: 'digital', alt: 'Booking screen of the operation system used in our spas', tablet: true },
          { no: '04', en: 'BUSINESS DEVELOPMENT', kr: 'New program development & business expansion', d: 'We propose new services and expansion strategies suited to your market and your stage of growth.', items: ['Introducing new therapy programs', 'Advice on selecting professional products and devices', 'New branch opening consulting', 'Service and operation standardization'], img: 'development', alt: 'Facial care at SPA BR', arch: true }
        ],
        status: { avail: 'Available', dev: 'In development', talk: 'On request' },
        tabletCap: 'VIETNAMESE SCREEN · SAMPLE DATA',
        digitalNote: 'Status reflects the features in use at our own spas today. Korean and Vietnamese screens are available (VND ₫ pricing, 24-hour time); other languages and localization scope are agreed at implementation.',
        shots: { eyebrow: 'APP SCREENS', title: 'Chart B — spa operation app preview', note: 'Screens show sample data. Each spa’s client data is stored separately.',
          caps: ['Checkout · VND pricing with session and prepaid package deductions', 'Client card · payments, charts and bookings in one place', 'Booking board on mobile', 'Pre-visit survey sent to the client’s phone'] }
      },
      plans: {
        eyebrow: 'PARTNERSHIP PLANS',
        title: 'A partnership for every stage of growth',
        desc: 'Compare our three annual partnership plans. We set the scope together based on how your spa operates.',
        corner: 'INCLUDED',
        names: [['ADVISORY', 'Regular Operation Advisory', 'Regular online advisory to solve operational challenges together.'], ['DIGITAL', 'Digital Operation System', 'Manage clients and treatment records digitally.'], ['INTEGRATED', 'Integrated Partnership', 'Regular advisory and the digital system, together.']],
        groups: { adv: 'ADVISORY', dig: 'DIGITAL' },
        rows: {
          r1: ['Monthly online consulting', '2 hours per session · 24 hours per year'],
          r2: ['Service and operation advice'],
          r3: ['Program structure and sales strategy advice'],
          r4: ['Digital client consultation chart'],
          r5: ['Client treatment history'],
          r6: ['Therapist work records'],
          r7: ['Program management'],
          r8: ['Operating data analysis']
        },
        yes: 'Included', no: 'Not included',
        term: ['Term', 'Annual'],
        fee: ['Fee', 'Proposed after consultation'],
        integratedNote: 'Regular advisory and the digital operation system in one',
        note: 'New staff training, refresher training, new program development and new branch opening consulting are arranged separately at the partner’s request.',
        btn: 'Partnership Inquiry', btnEn: ''
      },
      process: {
        eyebrow: 'HOW IT STARTS',
        title: 'How the partnership begins',
        steps: [['Inquiry', 'Tell us about your spa by messenger or email.'], ['Operation review', 'We look at your team, menu and client care together.'], ['Tailored proposal', 'We propose a plan and any additional services for your spa.'], ['Annual partnership', 'Advisory and system support begin on an agreed schedule.']]
      },
      contact: {
        eyebrow: 'PARTNERSHIP INQUIRY',
        title: 'Partnership Inquiry',
        p: 'Tell us about your spa and the plan you are interested in, and we will propose a scope that fits.',
        msg: "[BR ACADEMY Global Partnership] Hello, I'd like to ask about the partnership program.",
        kakao: 'KakaoTalk', whatsapp: 'WhatsApp', line: 'LINE', ig: 'Instagram DM', email: 'Email',
        showKakao: false
      },
      footer: { home: 'Home', startup: 'Startup Package', education: 'Programs' }
    },

    vi: {
      htmlLang: 'vi',
      title: 'Global Partnership · Hợp tác vận hành & phát triển | BR ACADEMY',
      desc: 'BR ACADEMY tiếp tục đồng hành sau khai trương và đào tạo: đào tạo nhân sự chuyên môn, tư vấn vận hành định kỳ, hệ thống vận hành spa kỹ thuật số, phát triển chương trình mới và mở rộng chi nhánh.',
      nav: { home: 'Trang chủ BR ACADEMY', startup: 'Gói khởi nghiệp', plans: 'Các gói', contact: 'Liên hệ' },
      hero: {
        eyebrow: 'GLOBAL PARTNERSHIP · Hợp tác vận hành & phát triển',
        tag: 'Beyond Opening, Towards Sustainable Growth.',
        tagLocal: 'Vượt qua ngày khai trương, hướng tới tăng trưởng bền vững.',
        p1: 'BR ACADEMY đồng hành cùng spa của bạn từ ngày khai trương thành công đến vận hành ổn định và phát triển lâu dài.',
        p2: 'Dựa trên kinh nghiệm thực tế tự vận hành spa tại Hàn Quốc từ năm 2014, chúng tôi hỗ trợ đào tạo nhân sự chuyên môn, tư vấn vận hành, hệ thống số và mở rộng kinh doanh.',
        btn1: 'Liên hệ hợp tác', btn2: 'So sánh các gói',
        caption: 'PARC BR · CHEONGDAM, SEOUL',
        imgAlt: 'Mặt tiền PARC BR Cheongdam',
        facts: [['2014', 'Năm chúng tôi bắt đầu tự vận hành spa tại Hàn Quốc'], ['3', 'Cơ sở SPA BR và PARC BR tại Seoul và Bundang'], ['12', 'Spa đã được chúng tôi hỗ trợ khai trương']]
      },
      record: { eyebrow: 'OPENING RECORD', title: 'Các spa chúng tôi đã đồng hành khai trương', p: 'Các spa mà đội ngũ giám đốc của BR ACADEMY đã hỗ trợ chuẩn bị khai trương — cùng làm luồng di chuyển, nhân sự, thực đơn dịch vụ và trải nghiệm khách hàng, mọi thứ cần thiết trước ngày mở cửa.',
        placesLabel: 'Hỗ trợ khai trương', trainLabel: 'Nơi chúng tôi đã đào tạo',
        trainings: ['Hawaii, Mỹ', 'Tokyo, Nhật Bản', 'Dubai, UAE', 'TP. Hồ Chí Minh, Việt Nam', 'Hà Nội, Việt Nam', 'Bangkok, Thái Lan', 'Montreal, Canada', 'Jamsil, Seoul', 'Busan'],
        places: ['Cheongdam, Seoul', 'Cheongdam, Seoul', 'Yeongdeungpo, Seoul', 'Nowon, Seoul', 'Hannam, Seoul', 'Jamsil, Seoul', 'Jeongja, Bundang', 'Songdo, Incheon', 'Jeju', 'Yangyang, Gangwon', 'Hà Nội, Việt Nam'],
        map: { open: 'Hỗ trợ khai trương', train: 'Đào tạo', wTitle: 'Nước ngoài · 1 spa khai trương · 7 nơi đào tạo', krTitle: 'Hàn Quốc · 9 spa khai trương', krNote: 'Seoul: Cheongdam (2) · Yeongdeungpo · Nowon · Hannam · Jamsil (khai trương & đào tạo)',
          names: { korea: ['Hàn Quốc', '9 spa khai trương'], tokyo: ['Tokyo', ''], shanghai: ['Thượng Hải', ''], romania: ['Romania', ''], hanoi: ['Hà Nội', 'Khai trương · đào tạo'], hcmc: ['TP. Hồ Chí Minh', ''], bangkok: ['Bangkok', ''], dubai: ['Dubai', ''],
            seoul: ['Seoul · 6', ''], bundang: ['Jeongja, Bundang', ''], songdo: ['Songdo, Incheon', ''], yangyang: ['Yangyang', 'Đào tạo'], jeju: ['Jeju', ''], busan: ['Busan', 'Đào tạo'] } },
        cases: [{ title: 'PARC BR Cheongdam', sub: 'Cheongdam, Seoul · Hỗ trợ khai trương', imgs: 'parcbr', caps: ['Phòng gội đầu dưỡng sinh', 'Phòng chăm sóc'] }, { title: 'MEDI SKIN LOUNGE', sub: 'Hỗ trợ khai trương', imgs: 'msl', caps: ['Kệ sản phẩm', 'Lối vào'] }, { title: 'Wellness, the Hannam', sub: 'Hannam, Seoul · Hỗ trợ khai trương', imgs: 'hannam', caps: ['Biển hiệu', 'Sảnh lối vào'] }, { title: 'Myeonyeok Gongbang tại Seolhaewon', sub: 'Yangyang, Gangwon · Đào tạo', imgs: 'seolhaewon', caps: ['Khu spa riêng', 'Hành lang khu spa'] }] },
      about: {
        eyebrow: 'WHY PARTNERSHIP',
        title: 'Sau ngày khai trương,\nkinh nghiệm chuyên gia vẫn luôn đồng hành.',
        p1: 'Chương trình hợp tác thường niên dành cho các đối tác đã khai trương spa hoặc tham gia đào tạo chuyên môn cùng BR ACADEMY.',
        p2: 'Chúng tôi giúp bạn duy trì chất lượng dịch vụ ổn định ngay cả khi nhân sự thay đổi, đưa vào chương trình mới theo nhu cầu khách hàng và mở rộng kinh doanh một cách vững chắc.',
        journey: [['01', 'OPENING', 'Tư vấn khai trương spa'], ['02', 'TRAINING', 'Đào tạo chuyên viên trị liệu'], ['03', 'PARTNERSHIP', 'Hợp tác vận hành & phát triển hằng năm']],
        journeyNote: 'Dành cho đối tác đã khai trương spa hoặc tham gia đào tạo cùng BR ACADEMY.'
      },
      services: {
        eyebrow: 'WHAT WE SUPPORT',
        title: 'Các lĩnh vực hợp tác',
        desc: 'Những giám đốc đang trực tiếp vận hành spa đồng hành cùng bạn theo từng bước: từ đào tạo, vận hành đến hệ thống và mở rộng.',
        list: [
          { no: '01', en: 'PROFESSIONAL TRAINING', kr: 'Đào tạo & quản lý năng lực nhân sự', d: 'Đào tạo chuyên môn bài bản giúp duy trì chất lượng dịch vụ ổn định, kể cả khi đội ngũ thay đổi.', items: ['Đào tạo chuyên viên trị liệu mới', 'Đào tạo nâng cao cho nhân viên hiện tại', 'Đánh giá tay nghề và góp ý', 'Đào tạo sử dụng sản phẩm và thiết bị chuyên dụng'], img: 'training', alt: 'Buổi thực hành 1:1 tại BR ACADEMY' },
          { no: '02', en: 'BUSINESS ADVISORY', kr: 'Tư vấn vận hành & kinh doanh định kỳ', d: 'Dựa trên kinh nghiệm vận hành spa thực tế, chúng tôi cùng bạn giải quyết các vấn đề phát sinh tại cơ sở.', items: ['Tư vấn trực tuyến định kỳ', 'Nâng cao chất lượng dịch vụ và trải nghiệm khách hàng', 'Tư vấn cấu trúc chương trình và chiến lược doanh thu', 'Tư vấn quản lý nhân sự và chăm sóc khách hàng'], img: 'advisory', alt: 'Giám đốc Kim Sujin giảng dạy tại BR ACADEMY' },
          { no: '03', en: 'DIGITAL SOLUTIONS', kr: 'Hệ thống vận hành spa kỹ thuật số · Chart B', d: 'Môi trường vận hành số giúp quản lý có hệ thống từ buổi tư vấn đầu tiên, lịch sử chăm sóc đến hồ sơ công việc của chuyên viên.', items: ['Đăng ký khách hàng & phiếu tư vấn điện tử', 'Lịch sử chăm sóc theo từng khách hàng', 'Hồ sơ chương trình và liệu trình', 'Hồ sơ công việc theo từng chuyên viên', 'Quản lý và phân tích dữ liệu vận hành'], img: 'digital', alt: 'Màn hình đặt lịch của hệ thống đang dùng tại spa', tablet: true },
          { no: '04', en: 'BUSINESS DEVELOPMENT', kr: 'Phát triển chương trình mới & mở rộng kinh doanh', d: 'Chúng tôi đề xuất dịch vụ mới và chiến lược mở rộng phù hợp với thị trường và giai đoạn phát triển của đối tác.', items: ['Đưa vào chương trình trị liệu mới', 'Tư vấn lựa chọn sản phẩm và thiết bị chuyên dụng', 'Tư vấn khai trương chi nhánh mới', 'Hỗ trợ chuẩn hóa dịch vụ và vận hành'], img: 'development', alt: 'Chăm sóc da mặt tại SPA BR', arch: true }
        ],
        status: { avail: 'Đang cung cấp', dev: 'Đang phát triển', talk: 'Theo thỏa thuận' },
        tabletCap: 'GIAO DIỆN TIẾNG VIỆT · DỮ LIỆU MẪU',
        digitalNote: 'Trạng thái dựa trên các chức năng đang được sử dụng tại spa của chúng tôi. Hiện có giao diện tiếng Hàn và tiếng Việt (giá theo ₫, giờ 24h); các ngôn ngữ khác và phạm vi bản địa hóa được thỏa thuận khi triển khai.',
        shots: { eyebrow: 'APP SCREENS', title: 'Xem trước ứng dụng vận hành Chart B', note: 'Màn hình sử dụng dữ liệu mẫu. Dữ liệu khách hàng của mỗi spa được lưu trữ riêng.',
          caps: ['Thanh toán · giá theo ₫, trừ thẻ liệu trình và thẻ trả trước', 'Hồ sơ khách hàng · thanh toán, biểu đồ chăm sóc và lịch hẹn ở một nơi', 'Bảng lịch hẹn trên điện thoại', 'Phiếu khảo sát trước khi đến gửi tới điện thoại khách'] }
      },
      plans: {
        eyebrow: 'PARTNERSHIP PLANS',
        title: 'Hình thức hợp tác theo từng giai đoạn phát triển',
        desc: 'So sánh ba gói hợp tác thường niên. Phạm vi được xác định cùng đối tác dựa trên tình hình vận hành thực tế.',
        corner: 'BAO GỒM',
        names: [['ADVISORY', 'Tư vấn vận hành định kỳ', 'Tư vấn trực tuyến định kỳ để cùng giải quyết các vấn đề vận hành.'], ['DIGITAL', 'Hệ thống vận hành số', 'Quản lý khách hàng và hồ sơ chăm sóc bằng kỹ thuật số.'], ['INTEGRATED', 'Hợp tác toàn diện', 'Kết hợp tư vấn định kỳ và hệ thống số.']],
        groups: { adv: 'ADVISORY', dig: 'DIGITAL' },
        rows: {
          r1: ['Tư vấn trực tuyến mỗi tháng 1 lần', '2 giờ/buổi · 24 giờ/năm'],
          r2: ['Tư vấn dịch vụ và vận hành'],
          r3: ['Tư vấn cấu trúc chương trình và chiến lược doanh thu'],
          r4: ['Phiếu tư vấn khách hàng điện tử'],
          r5: ['Lịch sử chăm sóc khách hàng'],
          r6: ['Hồ sơ công việc của chuyên viên'],
          r7: ['Quản lý chương trình'],
          r8: ['Phân tích dữ liệu vận hành']
        },
        yes: 'Bao gồm', no: 'Không bao gồm',
        term: ['Thời hạn', 'Hằng năm'],
        fee: ['Chi phí', 'Đề xuất sau khi tư vấn'],
        integratedNote: 'Tư vấn vận hành định kỳ và hệ thống vận hành số trong một gói',
        note: 'Đào tạo nhân viên mới, đào tạo nâng cao, phát triển chương trình mới và tư vấn khai trương chi nhánh mới được thiết kế riêng theo yêu cầu của đối tác.',
        btn: 'Liên hệ hợp tác', btnEn: ''
      },
      process: {
        eyebrow: 'HOW IT STARTS',
        title: 'Quy trình bắt đầu hợp tác',
        steps: [['Gửi yêu cầu', 'Cho chúng tôi biết về spa của bạn qua tin nhắn hoặc email.'], ['Đánh giá vận hành', 'Cùng xem xét đội ngũ, thực đơn dịch vụ và cách chăm sóc khách hàng.'], ['Đề xuất riêng', 'Đề xuất gói hợp tác và dịch vụ bổ sung phù hợp với spa của bạn.'], ['Bắt đầu hợp tác', 'Bắt đầu tư vấn và hỗ trợ hệ thống theo lịch đã thống nhất.']]
      },
      contact: {
        eyebrow: 'PARTNERSHIP INQUIRY',
        title: 'Liên hệ hợp tác',
        p: 'Hãy cho chúng tôi biết tình hình spa và gói bạn quan tâm, chúng tôi sẽ đề xuất phạm vi phù hợp.',
        msg: '[BR ACADEMY Global Partnership] Xin chào, tôi muốn tìm hiểu về chương trình hợp tác.',
        kakao: 'KakaoTalk', whatsapp: 'WhatsApp', line: 'LINE', ig: 'Instagram DM', email: 'Email',
        showKakao: false
      },
      footer: { home: 'Trang chủ', startup: 'Gói khởi nghiệp', education: 'Chương trình đào tạo' }
    }
  };

  // 오픈 실적 지도 — 아시아 + 한국 확대 (svg 위 % 좌표 · 점: open = 오픈 지원(+교육), train = 교육 · 이름표: r 오른쪽 · l 왼쪽 · t 위 · b 아래)
  var MAP = {
    world: { src: '/images/partnership/asia.svg', ratio: '900 / 433',
      pts: { korea: [85.19, 30.31], tokyo: [94.5, 31.73], shanghai: [80.8, 38.7], hanoi: [69.06, 54.64], hcmc: [69.67, 70.66], bangkok: [65.04, 66.02], dubai: [31.03, 48.12], romania: [9.1, 18.08] },
      marks: [['korea', 'open', 'l'], ['tokyo', 'train', 't'], ['shanghai', 'train', 'r'], ['hanoi', 'open', 'r'], ['hcmc', 'train', 'r'], ['bangkok', 'train', 'l'], ['dubai', 'train', 'r'], ['romania', 'train', 'r']] },
    korea: { src: '/images/partnership/korea.svg', ratio: '360 / 460',
      pts: { seoul: [25.13, 23.72], bundang: [26.99, 26.89], songdo: [19.21, 26.55], yangyang: [52.52, 15.01], jeju: [17.18, 90.87], busan: [60.13, 62.67] },
      marks: [['seoul', 'open', 't'], ['bundang', 'open', 'r'], ['songdo', 'open', 'b'], ['yangyang', 'train', 'r'], ['jeju', 'open', 'r'], ['busan', 'train', 'r']] }
  };

  var CONTACT = {
    whatsapp: '821054319782',
    line: '@125uwzpo',
    instagram: 'spabr_global',
    kakao: 'https://pf.kakao.com/_xdExdgxj/chat',
    email: 'inc.sdkorea@gmail.com'
  };

  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };

  /* ── 공용 조각 (공개 페이지 · 파트너 페이지에서 함께 사용) ── */
  function planTable(L, opt) {
    opt = opt || {};
    var P = L.plans;
    var mark = function (v) { return v ? '<span class="gp-dot" aria-hidden="true"></span><span class="sr">' + esc(P.yes) + '</span>' : '<span class="gp-dash" aria-hidden="true"></span><span class="sr">' + esc(P.no) + '</span>'; };
    var head = '<thead><tr><th scope="col">' + esc(P.corner) + '</th>' + P.names.map(function (n, i) {
      var rec = (opt.recommend === i) ? '<span class="rec">' + esc(opt.recLabel || 'RECOMMENDED') + '</span><br>' : '';
      return '<th scope="col"' + (i === 2 ? ' class="col-i"' : '') + '>' + rec + '<span class="pn"><span class="pnum">PLAN 0' + (i + 1) + ' · </span>' + esc(n[0]) + '</span><span class="pt">' + esc(n[1]) + '</span><span class="ps">' + esc(n[2]) + '</span></th>';
    }).join('') + '</tr></thead>';
    var body = '', grp = '';
    MATRIX.forEach(function (m) {
      if (m[0] !== grp) { grp = m[0]; body += '<tr class="grp"><td>' + esc(P.groups[grp]) + '</td><td></td><td></td><td class="col-i"></td></tr>'; }
      var r = P.rows[m[1]];
      body += '<tr><td>' + esc(r[0]) + (r[1] ? '<small>' + esc(r[1]) + '</small>' : '') + '</td><td>' + mark(m[2]) + '</td><td>' + mark(m[3]) + '</td><td class="col-i">' + mark(m[4]) + '</td></tr>';
    });
    var foot = '<tfoot>';
    if (opt.prices) {
      foot += '<tr><td>' + esc(opt.priceLabel) + '</td>' + opt.prices.map(function (p, i) { return '<td' + (i === 2 ? ' class="col-i"' : '') + '><span class="price">' + esc(p[0]) + '<small>' + esc(p[1] || '') + '</small></span></td>'; }).join('') + '</tr>';
    } else {
      // 세 플랜 모두 같은 값이라 한 칸으로 합침 (휴대폰에서 글자가 세로로 쪼개지지 않게)
      foot += '<tr><td>' + esc(P.term[0]) + '</td><td colspan="3" class="all">' + esc(P.term[1]) + '</td></tr>';
      foot += '<tr><td>' + esc(P.fee[0]) + '</td><td colspan="3" class="all">' + esc(P.fee[1]) + '</td></tr>';
    }
    foot += '</tfoot>';
    return '<div class="gp-plans"><table class="gp-table">' + head + '<tbody>' + body + '</tbody>' + foot + '</table></div>';
  }

  function msgLinks(L) {
    var C = L.contact, m = encodeURIComponent(C.msg), out = [];
    out.push('<a href="https://wa.me/' + CONTACT.whatsapp + '?text=' + m + '" target="_blank" rel="noopener"><b>' + esc(C.whatsapp) + '</b><small>+82 10-5431-9782 ↗</small></a>');
    if (C.showKakao) out.unshift('<a href="' + CONTACT.kakao + '" target="_blank" rel="noopener"><b>' + esc(C.kakao) + '</b><small>비알아카데미 ↗</small></a>');
    out.push('<a href="https://line.me/R/oaMessage/' + encodeURIComponent(CONTACT.line) + '/?' + m + '" target="_blank" rel="noopener"><b>' + esc(C.line) + '</b><small>' + esc(CONTACT.line) + ' ↗</small></a>');
    out.push('<a href="https://ig.me/m/' + CONTACT.instagram + '" target="_blank" rel="noopener"><b>' + esc(C.ig) + '</b><small>@' + esc(CONTACT.instagram) + ' ↗</small></a>');
    out.push('<a href="mailto:' + CONTACT.email + '?subject=' + encodeURIComponent('BR ACADEMY Global Partnership') + '"><b>' + esc(C.email) + '</b><small>' + esc(CONTACT.email) + ' ↗</small></a>');
    return '<div class="gp-msgs">' + out.join('') + '</div>';
  }

  var API = { T: T, IMG: IMG, MAP: MAP, MATRIX: MATRIX, DIGITAL_STATUS: DIGITAL_STATUS, SHOTS: SHOTS, CONTACT: CONTACT, esc: esc, planTable: planTable, msgLinks: msgLinks, LANGS: ['ko', 'en', 'vi'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.BR_GP = API;
})(this);
