/* ==========================================================================
   VISIT STAY — 비짓스테이 풀빌라 제주한림점
   Language toggle (KO/EN), header, mobile nav, scroll reveal, lightbox, copy
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Translation dictionary ---------- */
  var I18N = {
    ko: {
      /* meta */
      'meta.title': '비짓스테이 풀빌라 제주한림점 | 제주 한림 동굴 콘셉트 독채 풀빌라 · 사계절 온수풀',
      'meta.desc': '제주 한림읍 귀덕리, 동굴 콘셉트의 프라이빗 독채 풀빌라 비짓스테이. 사계절 무료 온수풀과 풀사이드 시네마, 야외 바비큐와 화목난로 불멍을 갖춘 제주 서부 감성 숙소. 기준 2인·최대 3인, 반려견 동반, 무료 주차.',

      /* a11y */
      'a11y.skip': '본문으로 건너뛰기',
      'a11y.logo': '비짓스테이 홈',
      'a11y.mainNav': '주요 메뉴',
      'a11y.mobileNav': '모바일 메뉴',
      'a11y.langGroup': '언어 선택',
      'a11y.menuOpen': '메뉴 열기',
      'a11y.menuClose': '메뉴 닫기',
      'a11y.hero': '비짓스테이 소개',
      'a11y.facts': '한눈에 보는 비짓스테이',
      'a11y.scroll': '아래로 스크롤',
      'a11y.footerLinks': '바로가기',
      'a11y.locCard': '위치 요약',
      'a11y.mobileCta': '빠른 예약',
      'lang.koTitle': '한국어로 보기',
      'lang.enTitle': 'View in English',

      /* nav */
      'nav.space': '공간 이야기',
      'nav.signature': '시그니처',
      'nav.gallery': '갤러리',
      'nav.stay': '이용 안내',
      'nav.location': '오시는 길',
      'nav.reserve': '예약',
      'nav.book': '예약하기',

      /* hero */
      'hero.alt': '별이 쏟아지는 밤, 온수풀 벽면에 영화가 비치는 비짓스테이의 풀사이드 시네마',
      'hero.title1': '동굴 속에 스며든,',
      'hero.title2': '영화 같은 밤',
      'hero.sub': '제주 한림, 사계절 온수풀을 품은 프라이빗 독채 풀빌라 — 비짓스테이',
      'hero.badge1': '사계절 온수풀 무료',
      'hero.badge2': '풀사이드 시네마',
      'hero.badge3': '프라이빗 독채',
      'hero.ctaBook': '네이버로 예약하기',
      'hero.ctaExplore': '공간 둘러보기',
      'hero.scroll': 'SCROLL',

      /* facts */
      'facts.1t': '프라이빗 독채',
      'facts.1d': '우리만의 공간, 독립된 구조',
      'facts.2t': '사계절 온수풀',
      'facts.2d': '365일 무료 이용',
      'facts.3t': '풀사이드 시네마',
      'facts.3d': '대형 벽면 빔프로젝터',
      'facts.4t': '곽지해변 5분',
      'facts.4d': '한담해변 인근 · 한림 귀덕리',

      /* story */
      'story.eyebrow': 'THE SPACE',
      'story.title1': '동굴의 고요함과',
      'story.title2': '시네마의 낭만이 만나는 곳',
      'story.alt': '동굴 질감의 벽면과 간접 조명이 어우러진 비짓스테이 침실',
      'story.p1': '제주 한림읍 귀덕리, 고즈넉한 마을 안길 끝. 거친 바위의 질감을 그대로 살린 동굴 콘셉트의 프라이빗 독채 풀빌라, 비짓스테이입니다.',
      'story.p2': '높은 층고와 은은한 간접 조명, 시크한 블랙 톤의 공간에서 일상의 소음을 잠시 내려놓으세요. 침대에 누워 바라보는 통창 너머로 사계절 따뜻한 온수풀이 펼쳐지고, 밤이 되면 수영장 벽면 가득 영화가 흐릅니다.',
      'story.quote': '가장 고요한 곳에서, 가장 시네마틱한 밤을.',
      'story.detailsT': 'PREMIUM DETAILS',
      'story.d1': '다이슨 헤어드라이어',
      'story.d2': '스마트 변기',
      'story.d3': '구스 침구',
      'story.d4': '감성 간접 조명',

      /* signature */
      'sig.eyebrow': 'SIGNATURE',
      'sig.title': '이곳에서만 누리는 네 가지',
      'sig.1t': '풀사이드 시네마',
      'sig.1d': '수영장 벽면을 가득 채우는 대형 빔프로젝터. 침대에 누워서, 또는 온수풀 안에서 프라이빗 영화관을 즐겨 보세요.',
      'sig.2t': '사계절 온수풀',
      'sig.2d': '날씨와 상관없이 사계절 내내 따뜻한 전용 야외 온수풀. 이용료는 무료입니다.',
      'sig.3t': '야외 다이닝 & 바비큐',
      'sig.3d': '테라스 전용 다이닝 공간에 전기그릴과 인덕션을 준비했습니다. 바비큐 셋업은 무료(식자재 제외)입니다.',
      'sig.4t': '화목난로 불멍',
      'sig.4d': '밤의 깊이를 더하는 화목난로와 장작 불멍. 고요한 마을의 밤을 따뜻하게 채워 보세요.',

      /* gallery */
      'gal.eyebrow': 'GALLERY',
      'gal.title': '빛과 밤이 머무는 공간',
      'gal.note': '사진을 누르면 크게 볼 수 있습니다.',
      'gal.cap1': '별이 내리는 풀사이드 시네마',
      'gal.cap2': '김 모락모락, 사계절 온수풀',
      'gal.cap3': '동굴을 닮은 아늑한 침실',
      'gal.cap4': '침대에서 온수풀로 이어지는 밤',
      'gal.aria1': '사진 크게 보기: 별이 내리는 풀사이드 시네마',
      'gal.aria2': '사진 크게 보기: 김 모락모락, 사계절 온수풀',
      'gal.aria3': '사진 크게 보기: 동굴을 닮은 아늑한 침실',
      'gal.aria4': '사진 크게 보기: 침대에서 온수풀로 이어지는 밤',
      'gal.alt1': '별이 내리는 밤, 온수풀 벽면에 영화가 투사되는 풀사이드 시네마',
      'gal.alt2': '김이 모락모락 피어오르는 야외 온수풀과 동굴 콘셉트의 휴식 공간 외경',
      'gal.alt3': '동굴 질감의 벽면과 간접 조명이 어우러진 아늑한 침실',
      'gal.alt4': '침대에서 바라본 별이 빛나는 밤의 온수풀과 동굴 콘셉트 침실',
      'gal.zoom': '사진 크게 보기',
      'gal.close': '닫기',
      'gal.prev': '이전 사진',
      'gal.next': '다음 사진',
      'gal.lightbox': '사진 보기',

      /* stay guide */
      'stay.eyebrow': 'STAY GUIDE',
      'stay.title': '이용 안내',
      'stay.sub': '편안한 휴식을 위한 기본 정보입니다.',
      'stay.c1t': '체크인',
      'stay.c2t': '체크아웃',
      'stay.c3t': '기준 인원',
      'stay.c3v': '기준 2인 · 최대 3인',
      'stay.c3n': '1인 추가 시 30,000원',
      'stay.c4t': '반려견 동반',
      'stay.c4v': '동반 가능',
      'stay.c4n': '반려견과 함께 머무를 수 있습니다',
      'stay.c5t': '주차',
      'stay.c5v': '무료',
      'stay.c5n': '숙소 앞 전용 주차 공간',
      'stay.c6t': '위치',
      'stay.c6v': '곽지해변 차로 5분',
      'stay.c6n': '한담해변 인근 · 한림 귀덕리',
      'stay.amenT': '편의시설',
      'stay.a1': '사계절 온수풀',
      'stay.a2': '대형 벽면 빔프로젝터',
      'stay.a3': '개별 바비큐 (전기그릴·인덕션)',
      'stay.a4': '화목난로 · 불멍',
      'stay.a5': 'OTT · 무선 인터넷',
      'stay.a6': '다이슨 헤어드라이어',
      'stay.a7': '스마트 변기',
      'stay.a8': '독채 프라이빗 구조',
      'stay.a9': '반려견 동반',
      'stay.a10': '무료 전용 주차',
      'stay.note': '요금과 예약 가능 일정은 네이버 예약에서 실시간으로 확인하실 수 있습니다.',

      /* location */
      'loc.eyebrow': 'LOCATION',
      'loc.title': '오시는 길',
      'loc.p': '에메랄드빛 곽지해변에서 차로 5분, 한담해변과 인접한 고즈넉한 귀덕리 마을 안길에 있습니다. 숙소 바로 앞에 전용 주차 공간이 마련되어 있습니다.',
      'loc.addrLabel': '주소',
      'loc.addr': '제주특별자치도 제주시 한림읍 귀덕로 <span class="nowrap">240-78</span>',
      'loc.copy': '주소 복사',
      'loc.copyAria': '주소 복사',
      'loc.copied': '주소가 복사되었습니다',
      'loc.naverMap': '네이버 지도',
      'loc.googleMap': '구글 지도',
      'loc.naverPlace': '네이버 플레이스에서 보기',
      'loc.tip': '마을 안길은 주민들의 생활 공간입니다. 진입 시 서행해 주세요.',
      'loc.chip1': '곽지해변 차로 5분',
      'loc.chip2': '한담해변 인근',
      'loc.chip3': '숙소 앞 무료 주차',

      /* reservation */
      'book.eyebrow': 'RESERVATION',
      'book.title': '지금, 당신만을 위해 비워 둔 케이브',
      'book.p': '실시간 요금과 예약 가능한 날짜는 네이버 예약에서 확인하실 수 있습니다.',
      'book.cta': '네이버로 예약하기',
      'book.call': '전화 문의',
      'mobile.call': '전화 문의',
      'mobile.book': '네이버 예약',

      /* footer */
      'footer.tagline': '제주 한림의 동굴 콘셉트 프라이빗 독채 풀빌라',
      'footer.linksT': '바로가기',
      'footer.l1': '네이버 플레이스 · 예약',
      'footer.l3': '네이버 지도',
      'footer.l4': '구글 지도',
      'footer.infoT': '사업자 정보',
      'footer.bizName': '상호',
      'footer.bizNameV': '비짓스테이 풀빌라 제주한림점',
      'footer.ceo': '대표자',
      'footer.ceoV': '송창희',
      'footer.reg': '사업자등록번호',
      'footer.farm': '농어촌민박 신고번호',
      'footer.farmV': '한림읍 제1086호',
      'footer.addr': '주소',
      'footer.addrV': '제주특별자치도 제주시 한림읍 귀덕로 <span class="nowrap">240-78</span>',
      'footer.tel': '전화',
      'footer.email': '이메일',
      'footer.copyName': '비짓스테이 풀빌라 제주한림점',
      'footer.disclaimer': '본 페이지의 이미지는 실제 공간을 바탕으로 제작된 연출 이미지입니다.'
    },

    en: {
      /* meta */
      'meta.title': 'VISIT STAY · Jeju Hallim Cave Pool Villa | Private Warm Pool & Poolside Cinema',
      'meta.desc': 'VISIT STAY is a private cave-concept pool villa in Hallim, Jeju. A warm outdoor pool free all year, poolside cinema, outdoor BBQ and wood-fire evenings. 2–3 guests, pets welcome, free parking.',

      /* a11y */
      'a11y.skip': 'Skip to content',
      'a11y.logo': 'VISIT STAY — home',
      'a11y.mainNav': 'Main menu',
      'a11y.mobileNav': 'Mobile menu',
      'a11y.langGroup': 'Choose language',
      'a11y.menuOpen': 'Open menu',
      'a11y.menuClose': 'Close menu',
      'a11y.hero': 'About VISIT STAY',
      'a11y.facts': 'VISIT STAY at a glance',
      'a11y.scroll': 'Scroll down',
      'a11y.footerLinks': 'Quick links',
      'a11y.locCard': 'Location summary',
      'a11y.mobileCta': 'Quick booking',
      'lang.koTitle': 'View in Korean',
      'lang.enTitle': 'View in English',

      /* nav */
      'nav.space': 'The Villa',
      'nav.signature': 'Highlights',
      'nav.gallery': 'Gallery',
      'nav.stay': 'Stay Guide',
      'nav.location': 'Location',
      'nav.reserve': 'Reserve',
      'nav.book': 'Book Now',

      /* hero */
      'hero.alt': 'Poolside cinema at VISIT STAY — a film glowing on the pool wall beneath a star-filled night sky',
      'hero.title1': 'A cinematic night,',
      'hero.title2': 'tucked in a cave',
      'hero.sub': 'A private cave-concept pool villa in Hallim, Jeju — with a warm outdoor pool all year round.',
      'hero.badge1': 'Warm pool, free all year',
      'hero.badge2': 'Poolside cinema',
      'hero.badge3': 'Private villa',
      'hero.ctaBook': 'Book on Naver',
      'hero.ctaExplore': 'Explore the villa',
      'hero.scroll': 'SCROLL',

      /* facts */
      'facts.1t': 'Private Villa',
      'facts.1d': 'Your own space, entirely yours',
      'facts.2t': 'Warm Pool, All Year',
      'facts.2d': 'Free to use, 365 days',
      'facts.3t': 'Poolside Cinema',
      'facts.3d': 'Big-screen wall projector',
      'facts.4t': '5 min to Gwakji Beach',
      'facts.4d': 'Near Handam Beach · Gwideok-ri, Hallim',

      /* story */
      'story.eyebrow': 'THE SPACE',
      'story.title1': 'Where the quiet of a cave',
      'story.title2': 'meets the romance of cinema',
      'story.alt': 'The cave-textured bedroom at VISIT STAY, lit by warm indirect light',
      'story.p1': 'At the end of a quiet village lane in Gwideok-ri, Hallim-eup, Jeju. VISIT STAY is a private cave-concept pool villa that keeps the raw texture of stone.',
      'story.p2': 'High ceilings, soft indirect light and sleek black tones let the noise of everyday life fade away. Through the wide window lies a warm outdoor pool in every season — and after dark, a film spills across the pool wall.',
      'story.quote': 'The quietest place, the most cinematic night.',
      'story.detailsT': 'PREMIUM DETAILS',
      'story.d1': 'Dyson hair dryer',
      'story.d2': 'Smart toilet',
      'story.d3': 'Goose-down bedding',
      'story.d4': 'Warm mood lighting',

      /* signature */
      'sig.eyebrow': 'SIGNATURE',
      'sig.title': 'Four things you’ll only find here',
      'sig.1t': 'Poolside Cinema',
      'sig.1d': 'A large projector turns the pool wall into a private screen. Watch from bed, or from inside the warm pool.',
      'sig.2t': 'Warm Pool, All Year',
      'sig.2d': 'A private outdoor pool kept warm in every season. Use of the warm pool is free.',
      'sig.3t': 'Outdoor Dining & BBQ',
      'sig.3d': 'A separate terrace dining space with an electric grill and induction cooktop. BBQ setup is free (ingredients not included).',
      'sig.4t': 'Wood-Fire Nights',
      'sig.4d': 'A wood stove and crackling fire to round off the night. Simple, warm, and entirely yours.',

      /* gallery */
      'gal.eyebrow': 'GALLERY',
      'gal.title': 'Where light and night linger',
      'gal.note': 'Tap a photo to view it larger.',
      'gal.cap1': 'Poolside cinema under the stars',
      'gal.cap2': 'Steam rising from the warm pool',
      'gal.cap3': 'A bedroom shaped like a cave',
      'gal.cap4': 'From bed to pool on a winter night',
      'gal.aria1': 'View larger photo: Poolside cinema under the stars',
      'gal.aria2': 'View larger photo: Steam rising from the warm pool',
      'gal.aria3': 'View larger photo: A bedroom shaped like a cave',
      'gal.aria4': 'View larger photo: From bed to pool on a winter night',
      'gal.alt1': 'Poolside cinema — a film projected onto the pool wall under a starry night',
      'gal.alt2': 'Steam rising from the outdoor warm pool beside the cave-concept villa',
      'gal.alt3': 'A cosy bedroom with cave-textured walls and warm indirect lighting',
      'gal.alt4': 'Night view from bed toward the starry pool and cave-concept bedroom',
      'gal.zoom': 'View larger photo',
      'gal.close': 'Close',
      'gal.prev': 'Previous photo',
      'gal.next': 'Next photo',
      'gal.lightbox': 'Photo viewer',

      /* stay guide */
      'stay.eyebrow': 'STAY GUIDE',
      'stay.title': 'Stay Information',
      'stay.sub': 'The essentials for a comfortable stay.',
      'stay.c1t': 'Check-in',
      'stay.c2t': 'Check-out',
      'stay.c3t': 'Occupancy',
      'stay.c3v': '2 guests · up to 3',
      'stay.c3n': 'Extra guest: ₩30,000',
      'stay.c4t': 'Pets',
      'stay.c4v': 'Welcome',
      'stay.c4n': 'Your dog is welcome to stay with you',
      'stay.c5t': 'Parking',
      'stay.c5v': 'Free',
      'stay.c5n': 'Private parking right in front',
      'stay.c6t': 'Location',
      'stay.c6v': '5 min to Gwakji Beach',
      'stay.c6n': 'Near Handam Beach · Gwideok-ri, Hallim',
      'stay.amenT': 'Amenities',
      'stay.a1': 'Warm outdoor pool',
      'stay.a2': 'Large wall projector',
      'stay.a3': 'Private BBQ (electric grill & induction)',
      'stay.a4': 'Wood stove & fire pit',
      'stay.a5': 'OTT & Wi-Fi',
      'stay.a6': 'Dyson hair dryer',
      'stay.a7': 'Smart toilet',
      'stay.a8': 'Entire private villa',
      'stay.a9': 'Pets welcome',
      'stay.a10': 'Free private parking',
      'stay.note': 'Live rates and available dates are shown on Naver Booking.',

      /* location */
      'loc.eyebrow': 'LOCATION',
      'loc.title': 'Finding Us',
      'loc.p': 'Five minutes by car from the emerald waters of Gwakji Beach, in a quiet lane in Gwideok-ri near Handam Beach. Private parking is right in front of the villa.',
      'loc.addrLabel': 'Address',
      'loc.addr': '<span class="nowrap">240-78</span> Gwideok-ro, Hallim-eup, Jeju-si, Jeju-do 63025, Republic of Korea',
      'loc.copy': 'Copy address',
      'loc.copyAria': 'Copy address',
      'loc.copied': 'Address copied',
      'loc.naverMap': 'Naver Map',
      'loc.googleMap': 'Google Maps',
      'loc.naverPlace': 'View on Naver Place',
      'loc.tip': 'The lane is a quiet residential street — please drive slowly.',
      'loc.chip1': '5 min by car to Gwakji Beach',
      'loc.chip2': 'Near Handam Beach',
      'loc.chip3': 'Free parking in front',

      /* reservation */
      'book.eyebrow': 'RESERVATION',
      'book.title': 'The cave is waiting — just for you',
      'book.p': 'Check live rates and open dates on Naver Booking.',
      'book.cta': 'Book on Naver',
      'book.call': 'Call us',
      'mobile.call': 'Call',
      'mobile.book': 'Book on Naver',

      /* footer */
      'footer.tagline': 'A private cave-concept pool villa in Hallim, Jeju',
      'footer.linksT': 'Links',
      'footer.l1': 'Naver Place · Booking',
      'footer.l3': 'Naver Map',
      'footer.l4': 'Google Maps',
      'footer.infoT': 'Business Information',
      'footer.bizName': 'Business',
      'footer.bizNameV': 'VISIT STAY Pool Villa — Jeju Hallim',
      'footer.ceo': 'Representative',
      'footer.ceoV': 'Song Chang-hee',
      'footer.reg': 'Business Registration No.',
      'footer.farm': 'Rural Guesthouse Reg. No.',
      'footer.farmV': 'Hallim-eup No. 1086',
      'footer.addr': 'Address',
      'footer.addrV': '<span class="nowrap">240-78</span> Gwideok-ro, Hallim-eup, Jeju-si, Jeju-do 63025, Korea',
      'footer.tel': 'Phone',
      'footer.email': 'Email',
      'footer.copyName': 'VISIT STAY Pool Villa Jeju Hallim',
      'footer.disclaimer': 'Images on this page are stylised renderings based on the real space.'
    }
  };

  var root = document.documentElement;
  var currentLang = root.dataset.lang === 'en' ? 'en' : 'ko';

  function t(key) {
    return (I18N[currentLang] && I18N[currentLang][key]) || I18N.ko[key] || '';
  }

  function setMeta(selector, content) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  }

  /* ---------- Language ---------- */
  function applyLanguage(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'ko';
    root.lang = currentLang;
    root.dataset.lang = currentLang;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n'));
      if (v) el.textContent = v;
    });
    /* Values below are our own static copy that include a <span class="nowrap"> wrapper. */
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-html'));
      if (v) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-aria'));
      if (v) el.setAttribute('aria-label', v);
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-alt'));
      if (v) el.setAttribute('alt', v);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var v = t(el.getAttribute('data-i18n-title'));
      if (v) el.setAttribute('title', v);
    });

    document.title = t('meta.title');
    setMeta('meta[name="description"]', t('meta.desc'));
    setMeta('meta[property="og:title"]', t('meta.title'));
    setMeta('meta[property="og:description"]', t('meta.desc'));
    setMeta('meta[property="og:image:alt"]', I18N[currentLang]['hero.alt']);
    setMeta('meta[name="twitter:title"]', t('meta.title'));
    setMeta('meta[name="twitter:description"]', t('meta.desc'));

    document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-set-lang') === currentLang ? 'true' : 'false');
    });

    if (menuToggle) {
      menuToggle.setAttribute('aria-label', t(navOpen ? 'a11y.menuClose' : 'a11y.menuOpen'));
    }
    if (lightbox && lightbox.open) renderLightbox();

    if (persist) {
      try { localStorage.setItem('visitstay-lang', currentLang); } catch (e) {}
    }
  }

  document.querySelectorAll('[data-set-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var lang = btn.getAttribute('data-set-lang');
      if (lang !== currentLang) applyLanguage(lang, true);
    });
  });

  /* ---------- Header scroll state ---------- */
  var header = document.getElementById('siteHeader');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  var menuToggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');
  var navOpen = false;

  function setNav(open) {
    if (!mobileNav || !menuToggle) return;
    navOpen = open;
    mobileNav.classList.toggle('is-open', open);
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', t(open ? 'a11y.menuClose' : 'a11y.menuOpen'));
    if (header) header.classList.toggle('nav-open', open);
    document.body.classList.toggle('nav-open', open);
  }

  if (menuToggle && mobileNav) {
    mobileNav.removeAttribute('hidden');
    menuToggle.addEventListener('click', function () { setNav(!navOpen); });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setNav(false); });
    });
    var desktopMq = window.matchMedia('(min-width: 1024px)');
    var onMq = function (e) { if (e.matches && navOpen) setNav(false); };
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onMq);
    else if (desktopMq.addListener) desktopMq.addListener(onMq);
  }

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Lightbox ---------- */
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var lbCount = document.getElementById('lbCount');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');
  var galleryData = [
    { src: 'images/visit-01-cave-cinema-night.jpg', capKey: 'gal.cap1', altKey: 'gal.alt1' },
    { src: 'images/visit-02-warm-pool-steam.jpg', capKey: 'gal.cap2', altKey: 'gal.alt2' },
    { src: 'images/visit-03-cave-bedroom-warm.jpg', capKey: 'gal.cap3', altKey: 'gal.alt3' },
    { src: 'images/visit-04-bedroom-pool-night.jpg', capKey: 'gal.cap4', altKey: 'gal.alt4' }
  ];
  var lbIndex = 0;
  var lbTrigger = null;

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  function renderLightbox() {
    var item = galleryData[lbIndex];
    if (!item || !lbImg) return;
    lbImg.src = item.src;
    lbImg.alt = t(item.altKey);
    lbCap.textContent = t(item.capKey);
    lbCount.textContent = pad2(lbIndex + 1) + ' / ' + pad2(galleryData.length);
  }

  function openLightbox(index, trigger) {
    if (!lightbox) return;
    lbIndex = index;
    lbTrigger = trigger || document.activeElement;
    renderLightbox();
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
    document.body.classList.add('lb-open');
  }

  function closeLightbox() {
    if (!lightbox) return;
    if (typeof lightbox.close === 'function') lightbox.close();
    else { lightbox.removeAttribute('open'); document.body.classList.remove('lb-open'); }
  }

  if (lightbox) {
    document.querySelectorAll('[data-lightbox]').forEach(function (el) {
      el.addEventListener('click', function () {
        openLightbox(parseInt(el.getAttribute('data-lightbox'), 10) || 0, el);
      });
    });
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () {
      lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length;
      renderLightbox();
    });
    if (lbNext) lbNext.addEventListener('click', function () {
      lbIndex = (lbIndex + 1) % galleryData.length;
      renderLightbox();
    });
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
    lightbox.addEventListener('close', function () {
      document.body.classList.remove('lb-open');
      if (lbTrigger && typeof lbTrigger.focus === 'function') lbTrigger.focus();
    });
    document.addEventListener('keydown', function (e) {
      if (!lightbox.open) return;
      if (e.key === 'ArrowLeft') { lbIndex = (lbIndex - 1 + galleryData.length) % galleryData.length; renderLightbox(); }
      if (e.key === 'ArrowRight') { lbIndex = (lbIndex + 1) % galleryData.length; renderLightbox(); }
    });
  }

  /* ---------- Copy address ---------- */
  var copyBtn = document.getElementById('copyAddr');
  var copyToast = document.getElementById('copyToast');
  var toastTimer = null;

  function legacyCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = currentLang === 'en'
        ? (copyBtn.getAttribute('data-copy-en') || '')
        : (copyBtn.getAttribute('data-copy') || '');
      var done = function () {
        if (!copyToast) return;
        copyToast.textContent = t('loc.copied');
        copyToast.classList.add('is-on');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { copyToast.classList.remove('is-on'); }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { legacyCopy(text); done(); });
      } else {
        legacyCopy(text);
        done();
      }
    });
  }

  /* ---------- Global key handling ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navOpen) {
      setNav(false);
      if (menuToggle) menuToggle.focus();
    }
  });

  /* ---------- Init ---------- */
  applyLanguage(currentLang, false);
})();
