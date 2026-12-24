/* MOMORA SPA VIETNAM 전용 제안 (비공개)
 * - 이 파일은 공개 홈페이지에 올라가지 않습니다. 서버(api/partner.js)가 비밀번호 확인 후에만 화면으로 만들어 보냅니다.
 * - 주소: https://www.bracademy.co.kr/partners/momora   (접속 코드: Vercel 환경변수 PARTNER_PASS_MOMORA)
 * - 아래 가격은 MOMORA에 제안하기 위한 내부 검토 가격입니다. 계약 체결·합의 완료로 표시하지 않습니다.
 * - 기존 계약의 무상지원 내역과 추정 참고가치는 여기에 넣지 않습니다.
 * - 가격·조건을 바꾸려면 이 파일의 숫자·문장만 고치면 됩니다. (3개 언어 모두)
 */
module.exports = {
  slug: 'momora',
  // 코드 없이 링크만으로 여는 비밀 주소: https://www.bracademy.co.kr/partners/momora/<linkKey>
  // 링크가 새면 이 값을 바꾸면 됩니다(예전 링크는 바로 막힘). 빈 값('')이면 링크 열기 끔.
  linkKey: 'L6k7aTrAN27AYcd6mVVP3SvE',
  partner: 'MOMORA SPA VIETNAM',
  langs: ['en', 'vi', 'ko'],
  showPlans: false,               // 연간 플랜(ADVISORY·DIGITAL·INTEGRATED) 숨김 (2026-12-18 결정 — 공개 /global-partnership 에는 유지)
  // 현장교육 리포트: 비밀 링크 뒤에 /<id> 로 열림 (예: /partners/momora/<linkKey>/day1). 리포트 내용은 private/partners/reports/
  reports: [
    { id: 'day1', html: require('./reports/momora-day1.js'), title: { en: 'Day 1 · Prenatal care', vi: 'Ngày 1 · Chăm sóc trước sinh', ko: '1일차 · 산전케어' }, date: { en: '18 Dec 2026', vi: '18/12/2026', ko: '2026.12.18' } },
    { id: 'day2', html: require('./reports/momora-day2.js'), title: { en: 'Day 2 · Postnatal care', vi: 'Ngày 2 · Chăm sóc sau sinh', ko: '2일차 · 산후케어' }, date: { en: '18 Dec 2026', vi: '18/12/2026', ko: '2026.12.18' } },
    { id: 'day3', html: require('./reports/momora-day3.js'), title: { en: 'Day 3 · Scrubbing · Devices · Pelvis', vi: 'Ngày 3 · Scrubbing · Thiết bị · Vùng chậu', ko: '3일차 · 스크러빙 · 기기 · 골반' }, date: { en: '19 Dec 2026', vi: '19/12/2026', ko: '2026.12.19' } },
    { id: 'day4', html: require('./reports/momora-day4.js'), title: { en: 'Day 4 · Head Spa 1', vi: 'Ngày 4 · Head Spa 1', ko: '4일차 · 헤드스파 1일차' }, date: { en: '21 Dec 2026', vi: '21/12/2026', ko: '2026.12.21' } },
    { id: 'day5', html: require('./reports/momora-day5.js'), title: { en: 'Day 5 · Head Spa 2', vi: 'Ngày 5 · Head Spa 2', ko: '5일차 · 헤드스파 2일차' }, date: { en: '22 Dec 2026', vi: '22/12/2026', ko: '2026.12.22' } },
    { id: 'day6', html: require('./reports/momora-day6.js'), title: { en: 'Day 6 · Head Spa 3', vi: 'Ngày 6 · Head Spa 3', ko: '6일차 · 헤드스파 3일차' }, date: { en: '23 Dec 2026', vi: '23/12/2026', ko: '2026.12.23' } }   // html: null 이면 '준비 중'으로 표시
  ],
  reportText: {
    en: { eyebrow: 'ON-SITE TRAINING REPORTS', title: 'On-site training reports', desc: 'Daily reports from the BR ACADEMY on-site training in Hanoi (Korean · Vietnamese).', btn: 'View report', nav: 'TRAINING REPORT', soon: 'Coming soon', back: 'MOMORA main page' },
    vi: { eyebrow: 'ON-SITE TRAINING REPORTS', title: 'Báo cáo đào tạo tại chỗ', desc: 'Báo cáo hằng ngày từ buổi đào tạo tại chỗ của BR ACADEMY tại Hà Nội.', btn: 'Xem báo cáo', nav: 'BÁO CÁO ĐÀO TẠO', soon: 'Sắp có', back: 'Trang chính MOMORA' },
    ko: { eyebrow: 'ON-SITE TRAINING REPORTS', title: '현장교육 리포트', desc: '하노이 현장교육 일일 리포트입니다 (한국어 · 베트남어).', btn: '리포트 보기', nav: '교육 리포트', soon: '준비 중', back: '모모라 메인' }
  },
      // 영어 · 베트남어 우선
  defaultLang: 'en',
  year: '2027',
  recommend: null,                 // 추천 표시 없음 (연간 플랜은 선택 사항으로 아래에 둠)
  prices: [                        // ADVISORY · DIGITAL · INTEGRATED (연간, USD)
    { amount: 'USD 6,000', monthly: '' },
    { amount: 'USD 4,800', monthly: 'USD 400' },
    { amount: 'USD 9,600', monthly: 'USD 800' }
  ],

  text: {
    en: {
      topline: 'PRIVATE PROPOSAL · MOMORA SPA VIETNAM',
      title: 'MOMORA TRAINING REPORT & PARTNERSHIP',
      local: '',
      prepared: 'Prepared for MOMORA SPA VIETNAM',
      meta: 'BR ACADEMY · December 2026',
      intro: 'Thank you for opening and growing together with BR ACADEMY. This proposal outlines how we can continue to support MOMORA in 2027 — keeping service quality consistent, adding new programs and preparing for the next stage of growth.',
      status: 'This is a proposal for review and discussion. Final scope, schedule and terms will be confirmed in a separate written agreement.',
      plansEyebrow: 'OPTIONAL ANNUAL PLANS',
      plansTitle: 'Optional annual plans',
      plansNote: 'Only if MOMORA prefers regular monthly support. Scope and terms are agreed separately.',
      perYear: '/ Year',
      monthly: 'Equivalent to {x} per month',
      rec: 'Recommended',
      planBullets: [
        ['Monthly online consulting, 2 hours per session', '12 sessions · 24 hours per year', 'Annual prepayment', 'Saves USD 1,200 a year compared with on-demand consulting'],
        ['License to use the Digital Spa Operation System', 'Client and treatment data management', 'Detailed scope and localization terms agreed separately'],
        ['ADVISORY + DIGITAL together', 'Regular advisory and the digital operation system in one', 'Saves USD 1,200 a year compared with separate contracts']
      ],
      compareTitle: 'What each plan includes',
      feeLabel: 'Annual fee',
      addEyebrow: 'ADDITIONAL PROFESSIONAL SERVICES',
      addTitle: 'Additional professional services',
      addDesc: 'Available whenever MOMORA needs them.\nEach request is quoted and agreed before work begins.',
      addOnGroups: [
        { t: 'On-site training (in Hanoi)', items: ['New therapist training', 'Refresher training for current staff', 'New therapy program development & training'] },
        { t: 'Online', items: ['Aesthetic operation software', 'Director-level expert consulting (per hour)'] }
      ],
      addOnPrice: 'Pricing to be discussed',
      condTitle: 'Conditions',
      conditions: [
        'To request support, please send a short written request (topic, goal, preferred dates).',
        'Director-level expert consulting is held online and charged by the hour.',
        'Travel expenses for on-site work are charged separately at cost.',
        'Final quotes depend on training duration, number of trainees and scope.',
        'The software’s standard license fee is separate from any custom development costs.'
      ],
      termsEyebrow: 'CONTRACT & SERVICE TERMS',
      termsTitle: 'Contract and service terms',
      terms: [
        'Additional research, document preparation, product sourcing, protocol development and other support beyond the agreed scope are quoted and agreed in advance.',
        'Work already included in our current agreement that has not yet been completed will be delivered under that agreement and will not be charged again.',
        'The paper consultation chart and web form provided under the current agreement are separate from the ongoing Digital Spa Operation System license proposed here.'
      ],
      nextEyebrow: 'NEXT STEP',
      nextTitle: 'Let’s review it together',
      next: 'We would be glad to walk through this proposal with you during our visit in December 2026 and tailor the scope to MOMORA’s plans for 2027.',
      details: 'View service details',
      logout: 'Sign out',
      privateNote: 'Private page for MOMORA SPA VIETNAM. Please do not share this link or access code.'
    },

    vi: {
      topline: 'ĐỀ XUẤT RIÊNG · MOMORA SPA VIETNAM',
      title: 'MOMORA TRAINING REPORT & PARTNERSHIP',
      local: 'Báo cáo đào tạo & hợp tác MOMORA',
      prepared: 'Dành riêng cho MOMORA SPA VIETNAM',
      meta: 'BR ACADEMY · Tháng 12/2026',
      intro: 'Cảm ơn MOMORA đã cùng BR ACADEMY khai trương và phát triển. Đề xuất này trình bày cách chúng tôi tiếp tục đồng hành cùng MOMORA trong năm 2027: duy trì chất lượng dịch vụ ổn định, bổ sung chương trình mới và chuẩn bị cho giai đoạn tăng trưởng tiếp theo.',
      status: 'Đây là đề xuất để xem xét và trao đổi. Phạm vi, lịch trình và điều khoản cuối cùng sẽ được xác nhận trong hợp đồng bằng văn bản riêng.',
      plansEyebrow: 'OPTIONAL ANNUAL PLANS',
      plansTitle: 'Gói thường niên (tùy chọn)',
      plansNote: 'Chỉ áp dụng khi MOMORA muốn được hỗ trợ định kỳ hằng tháng. Phạm vi và điều khoản được thỏa thuận riêng.',
      perYear: '/ năm',
      monthly: 'Tương đương {x}/tháng',
      rec: 'Khuyến nghị',
      planBullets: [
        ['Tư vấn trực tuyến mỗi tháng 1 lần, 2 giờ/buổi', '12 buổi · tổng 24 giờ/năm', 'Thanh toán trước theo năm', 'Tiết kiệm USD 1,200/năm so với tư vấn theo giờ'],
        ['Quyền sử dụng Hệ thống vận hành spa kỹ thuật số', 'Quản lý dữ liệu khách hàng và liệu trình', 'Phạm vi chi tiết và điều kiện bản địa hóa được thỏa thuận riêng'],
        ['Kết hợp ADVISORY + DIGITAL', 'Tư vấn định kỳ và hệ thống vận hành số trong một gói', 'Tiết kiệm USD 1,200/năm so với ký riêng từng gói']
      ],
      compareTitle: 'Nội dung từng gói',
      feeLabel: 'Phí hằng năm',
      addEyebrow: 'ADDITIONAL PROFESSIONAL SERVICES',
      addTitle: 'Dịch vụ chuyên môn bổ sung',
      addDesc: 'Sẵn sàng hỗ trợ bất cứ khi nào MOMORA cần.\nMỗi yêu cầu được báo giá và thống nhất trước khi thực hiện.',
      addOnGroups: [
        { t: 'Đào tạo tại chỗ (tại Hà Nội)', items: ['Đào tạo chuyên viên trị liệu mới', 'Đào tạo nâng cao cho nhân viên hiện tại', 'Phát triển và đào tạo chương trình trị liệu mới'] },
        { t: 'Trực tuyến', items: ['Phần mềm vận hành spa thẩm mỹ', 'Tư vấn với chuyên gia cấp giám đốc (theo giờ)'] }
      ],
      addOnPrice: 'Giá sẽ được trao đổi sau',
      condTitle: 'Điều kiện',
      conditions: [
        'Để yêu cầu hỗ trợ, vui lòng gửi yêu cầu ngắn bằng văn bản (nội dung, mục tiêu, thời gian mong muốn).',
        'Tư vấn với chuyên gia cấp giám đốc được thực hiện trực tuyến và tính phí theo giờ.',
        'Chi phí đi lại cho công việc tại chỗ được tính riêng theo thực tế.',
        'Báo giá cuối cùng tùy theo thời gian đào tạo, số học viên và phạm vi đào tạo.',
        'Phí sử dụng cơ bản của phần mềm được tách riêng với chi phí phát triển theo yêu cầu.'
      ],
      termsEyebrow: 'CONTRACT & SERVICE TERMS',
      termsTitle: 'Điều khoản hợp đồng và dịch vụ',
      terms: [
        'Các công việc bổ sung như nghiên cứu, soạn thảo tài liệu, tìm nguồn sản phẩm, phát triển quy trình (protocol) và các hỗ trợ ngoài phạm vi đã thống nhất sẽ được báo giá và thống nhất trước.',
        'Các hạng mục đã có trong hợp đồng hiện tại nhưng chưa hoàn thành sẽ được thực hiện theo hợp đồng đó và không tính phí lại.',
        'Phiếu tư vấn giấy và biểu mẫu web trong hợp đồng hiện tại được tách biệt với quyền sử dụng lâu dài Hệ thống vận hành spa kỹ thuật số trong đề xuất này.'
      ],
      nextEyebrow: 'NEXT STEP',
      nextTitle: 'Cùng trao đổi',
      next: 'Chúng tôi rất mong được trực tiếp trình bày đề xuất này trong chuyến thăm vào tháng 12/2026 và điều chỉnh phạm vi phù hợp với kế hoạch năm 2027 của MOMORA.',
      details: 'Xem chi tiết dịch vụ',
      logout: 'Đăng xuất',
      privateNote: 'Trang riêng dành cho MOMORA SPA VIETNAM. Vui lòng không chia sẻ đường dẫn hoặc mã truy cập.'
    },

    ko: {
      topline: '비공개 제안 · MOMORA SPA VIETNAM',
      title: 'MOMORA TRAINING REPORT & PARTNERSHIP',
      local: '모모라 교육 리포트 & 파트너십',
      prepared: 'MOMORA SPA VIETNAM 전용',
      meta: 'BR ACADEMY · 2026년 12월',
      intro: 'BR ACADEMY와 함께 오픈하고 성장해 온 MOMORA에 감사드립니다. 이 제안서는 2027년에도 서비스 품질을 일관되게 유지하고, 새로운 프로그램을 더하며, 다음 성장 단계를 준비할 수 있도록 BR ACADEMY가 지원하는 방식을 정리한 것입니다.',
      status: '검토와 협의를 위한 제안입니다. 최종 범위, 일정과 조건은 별도 서면 계약으로 확정합니다.',
      plansEyebrow: 'OPTIONAL ANNUAL PLANS',
      plansTitle: '선택형 연간 플랜',
      plansNote: 'MOMORA가 매달 정기 지원을 원하실 경우에만 해당합니다. 범위와 조건은 별도로 협의합니다.',
      perYear: '/ 연',
      monthly: '월 환산 {x}',
      rec: '추천',
      planBullets: [
        ['월 1회, 회당 2시간 온라인 컨설팅', '연간 12회, 총 24시간', '연간 선결제', '개별 자문 대비 연간 USD 1,200 절감'],
        ['디지털 스파 운영 시스템 사용권', '고객 및 관리 데이터 관리', '세부 제공 범위와 현지화 조건은 별도 협의'],
        ['ADVISORY + DIGITAL 통합 제공', '정기 운영 자문과 디지털 운영 시스템을 함께 운영', '개별 계약 대비 연간 USD 1,200 절감']
      ],
      compareTitle: '플랜별 포함 내용',
      feeLabel: '연간 비용',
      addEyebrow: 'ADDITIONAL PROFESSIONAL SERVICES',
      addTitle: '추가 전문 서비스',
      addDesc: 'MOMORA가 필요할 때 요청하시면 됩니다.\n요청마다 견적을 확인하고 합의한 뒤 진행합니다.',
      addOnGroups: [
        { t: '현지 출장 교육', items: ['신규 테라피스트 교육', '기존 직원 보수교육', '신규 테라피 프로그램 개발 및 교육'] },
        { t: '온라인 교육', items: ['에스테틱 운영 소프트웨어', '원장급 전문가 컨설팅 (시간당)'] }
      ],
      addOnPrice: '가격 별도 협의',
      condTitle: '추가 조건',
      conditions: [
        '지원이 필요하시면 요청 내용(주제, 목표, 희망 일정)을 서면으로 보내 주세요.',
        '원장급 전문가 컨설팅은 온라인으로 진행하며 시간 단위로 산정합니다.',
        '현장 출장 실비는 별도입니다.',
        '교육 기간, 인원 및 교육 범위에 따라 최종 견적을 산정합니다.',
        '소프트웨어 기본 사용료와 별도 맞춤 개발 비용은 구분합니다.'
      ],
      termsEyebrow: 'CONTRACT & SERVICE TERMS',
      termsTitle: '계약 및 서비스 제공 조건',
      terms: [
        '별도의 조사, 문서 제작, 제품 소싱, 프로토콜 개발 등 합의된 범위 밖의 추가 지원 업무는 별도 견적 및 사전 합의에 따라 진행합니다.',
        '기존 계약에 포함된 미완료 업무는 기존 계약에 따라 진행하며 중복 청구하지 않습니다.',
        '기존 계약에서 제공하기로 한 종이 상담차트 및 웹폼은 이 제안의 디지털 스파 운영 시스템 사용권과 별개입니다.'
      ],
      nextEyebrow: 'NEXT STEP',
      nextTitle: '함께 검토하겠습니다',
      next: '2026년 12월 방문 때 이 제안을 함께 살펴보고, MOMORA의 2027년 계획에 맞춰 범위를 조정하겠습니다.',
      details: '서비스 상세 보기',
      logout: '로그아웃',
      privateNote: 'MOMORA SPA VIETNAM 전용 비공개 페이지입니다. 링크와 접속 코드를 외부에 공유하지 말아 주세요.'
    }
  }
};
