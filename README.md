# 비짓스테이 풀빌라 제주한림점 — 공식 소개 홈페이지

제주특별자치도 제주시 한림읍 귀덕로 240-78 **비짓스테이 풀빌라 제주한림점(VISIT STAY)** 의 정적(static) 공개 홈페이지입니다.  
Google 비즈니스 프로필·Bing Places·네이버 플레이스 등의 '웹사이트' 링크와 해외 방문객용 영문 안내를 함께 담았습니다.

- 만든 날짜: 2026-12-19
- 위치: `marketing-team/websites/visit-stay/`
- 기술: 순수 HTML + CSS + 자바스크립트(외부 라이브러리 0개, 빌드 과정 없음). 이미지·아이콘·폰트 폴백은 모두 상대경로.
- 언어: 한국어 기본 + 우측 상단 `KO | EN` 전환(브라우저에 선택 저장).

---

## 1. 폴더 구성

```
visit-stay/
├── index.html                 # 메인 페이지(시맨틱 HTML · SEO 메타 · Schema.org LodgingBusiness JSON-LD)
├── css/style.css              # 전체 디자인(모바일 우선, 360px~1440px+ 반응형)
├── js/main.js                 # KO/EN 전환, 헤더 스크롤, 모바일 메뉴, 스크롤 리빌, 갤러리 라이트박스, 주소 복사
├── images/
│   ├── visit-01-cave-cinema-night.jpg  (+ -720.jpg / -1080.webp / -720.webp)
│   ├── visit-02-warm-pool-steam.jpg     (+ …)
│   ├── visit-03-cave-bedroom-warm.jpg   (+ …)
│   ├── visit-04-bedroom-pool-night.jpg  (+ …)
│   └── og-cover.jpg           # 1200×630 SNS 공유용 커버(별도 제작)
├── favicon.svg                # 사이트 아이콘(동굴 아치 모티프)
├── apple-touch-icon.png       # 180×180 홈 화면 아이콘
└── README.md                  # 이 문서(배포·운영 안내)
```

원본 사진은 `marketing-team/creatives/visit-stay/`의 4:5(1080×1350) 마케팅 컷을 그대로 복사한 뒤,  
모바일 성능을 위해 WebP(1080·720px)와 720px JPEG를 함께 만들었습니다. (JPG 원본은 폴백용)

---

## 2. 배포 방법 (셋 중 아무 곳이나)

정적 파일이라 **폴더째 업로드하면 끝**입니다. `index.html`의 모든 링크·이미지·CSS·JS가 상대경로여야 하므로 하위 경로 배포도 그대로 동작합니다.

### A. GitHub Pages
1. 이 폴더를 저장소의 `docs/` 또는 `gh-pages` 브랜치 루트에 올립니다.
2. 저장소 Settings → Pages에서 해당 브랜치/폴더를 선택합니다.
3. 예: `https://<계정>.github.io/<저장소>/`

### B. 기존 도메인(`hansomjun.com` 등) 하위 경로
1. `https://hansomjun.com/visit-stay/` 처럼 하위 폴더로 업로드합니다. (예: `visit-stay/` 폴더를 그대로)
2. 현재 `hansomjun.com`은 티스토리(`이모저모`)에 연결되어 있어, 티스토리 블로그와 충돌 없이 쓰려면 **하위 도메인**(예: `visitstay.hansomjun.com`)이나 **별도 저장소(GitHub Pages)** 위에 CNAME을 거는 방식이 안전합니다.
3. `en.hansomjun.com`은 워드프레스로 운영 중이므로 건드리지 않습니다.

### C. 아무 정적 호스팅 (Netlify / Cloudflare Pages / Vercel / 카페24 등)
- 빌드 명령 없음, 배포 디렉터리 = 이 폴더.

---

## 3. 도메인 확정 후 바꿀 것 (5분)

`index.html` 맨 위 `<head>` 안에 주석으로 표시해 두었습니다. 도메인이 정해지면 아래 **절대 주소**만 채워 주세요.

| 위치 | 예시 |
|---|---|
| `<meta property="og:image">` · `twitter:image` | `https://visitstay.hansomjun.com/images/og-cover.jpg` |
| `<meta property="og:url">` (없으면 추가) | `https://visitstay.hansomjun.com/` |
| `<link rel="canonical" href="…">` (주석 해제 후 추가) | `https://visitstay.hansomjun.com/` |
| JSON-LD `LodgingBusiness`의 `"url"` (추가) | `https://visitstay.hansomjun.com/` |
| JSON-LD `image` 배열(4장) | 절대 주소 권장 |

> 도메인 확정 후 `robots.txt`(예: `User-agent: *` / `Allow: /` / `Sitemap: https://…/sitemap.xml`)와 `sitemap.xml`을 사이트 루트(도메인 루트)에 두면 색인에 좋습니다. 하위 경로 배포라면 루트의 `robots.txt`는 건드리지 말고 Search Console에 사이트맵만 제출해도 됩니다.

### Google 비즈니스 프로필 / Bing Places에 넣을 웹사이트 주소
- 배포 후 최종 URL(예: `https://…/visit-stay/`)을 **비즈니스 프로필 웹사이트 칸**에 넣으면 됩니다.
- 현재 GBP 웹사이트 칸은 `https://www.instagram.com/visit_stay_/`로 되어 있음 → 사이트 배포 후 교체 권장.

---

## 4. 페이지 구성

| 섹션 | 내용 |
|---|---|
| Hero | "동굴 속에 스며든, 영화 같은 밤" · 핵심 배지 3개 · 네이버 예약 CTA |
| 한눈에 (facts) | 프라이빗 독채 · 사계절 온수풀 · 풀사이드 시네마 · 곽지해변 5분 |
| 공간 이야기 (#space) | 동굴 콘셉트 소개 · 프리미엄 디테일(다이슨·스마트 변기·구스 침구·간접 조명) |
| 시그니처 (#signature) | 풀사이드 시네마 / 사계절 온수풀 / 야외 다이닝·바비큐 / 화목난로 불멍 |
| 갤러리 (#gallery) | 사진 4컷(클릭 시 라이트박스, 키보드 ←/→ · Esc 지원) |
| 이용 안내 (#stay) | 체크인 16:00 · 체크아웃 11:00 · 기준 2인/최대 3인(1인 추가 30,000원) · 반려견 동반 · 무료 주차 · 편의시설 10종 |
| 오시는 길 (#location) | 주소 복사 버튼 · 네이버 지도 · 구글 지도 · 좌표 카드(33.4247°N, 126.2943°E) |
| 예약 (#reserve) | 네이버 예약 · 전화 문의 · 인스타그램 |
| Footer | 상호 · 대표자 · 사업자등록번호 · 농어촌민박 신고번호 · 주소 · 전화 · 이메일 — **생년월일/주민번호는 넣지 않음** |

### 외부 링크 (모두 실제 응답 200 확인)
- 네이버 플레이스 / 예약: `https://m.place.naver.com/accommodation/1435332731/home`
- 인스타그램: `https://www.instagram.com/visit_stay_/`
- 네이버 지도: `https://map.naver.com/p/entry/place/1435332731`
- 구글 지도: `https://www.google.com/maps/search/?api=1&query=33.4246651,126.2942940`
- 전화: `tel:0507-1473-3534` (네이버 안심번호)

---

## 5. 사실 근거 (Verified facts only)

이 페이지의 문구·숫자는 아래 자료로 확인한 값만 사용했습니다.
- `marketing-team/clients/04-비짓스테이.md`
- `marketing-team/audits/visit-place-backup-2026-12-16.md` (네이버 플레이스 원문)
- `marketing-team/audits/visit-kakao-store-register-2026-12-19.md` (2026-12-19 13:34 네이버 플레이스 최신값)
- `marketing-team/audits/visit-bingplaces-register-2026-12-19.md` (우편번호 63025 등)
- 2026-12-19 사업자등록증(정정) · 농어촌민박사업자 신고확인증
  - 상호 `비짓스테이 풀빌라 제주한림점` / 대표 `송창희` / 사업자등록번호 `242-20-02274` / 농어촌민박 신고 `한림읍 제1086호` / 이메일 `visitstay@naver.com`

### 문구가 바뀌면 같이 고칠 곳
- 요금·할인·영업 정책은 일부러 고정 문구로 쓰지 않고 "네이버 예약에서 확인"으로 연결했습니다.  
  단, JSON-LD의 `priceRange`("₩220,000~₩270,000")와 이용 안내의 `1인 추가 시 30,000원`은 2026-12-19 네이버 플레이스 기준값이므로, 정책이 바뀌면 `index.html`의 JSON-LD와 `js/main.js`의 `stay.c3n`(KO/EN)을 함께 수정하세요.
- 사진을 바꾸면 `images/`에 같은 파일명으로 교체하거나, `index.html`의 `srcset`·JSON-LD `image`·`js/main.js`의 `galleryData`를 함께 맞춰 주세요.

---

## 6. 확인한 품질 점검 (2026-12-19)

- Chromium(Playwright)으로 `file://` 렌더링 검사 — **콘솔 오류 0 · 실패 요청 0**
- 뷰포트 360 / 390 / 768 / 1024 / 1440px에서 **가로 스크롤(오버플로) 0**, 깨진 이미지 0, 빈 링크 0, 중복 id 0
- KO ↔ EN 전환 시 모든 문구·`alt`·`aria-label`·`<title>`·메타 설명이 교체되며, 영문 모드에 한글 잔여 문구 0 (로고 부제 제외)
- EN 선택이 새로고침 후에도 유지(localStorage), KO 복귀 정상
- 모바일 메뉴 열기/닫기(Esc 포함) · 앵커 이동 시 고정 헤더에 제목이 가리지 않음 · 라이트박스 열기/다음/닫기 · 주소 복사 토스트 정상
- `prefers-reduced-motion` 사용자를 위해 애니메이션·스크롤 이동 최소화 처리
- 증빙 스크린샷: `marketing-team/audits/evidence/visitstay-homepage-2026-12-19/`

### 알려진 범위
- 지도는 외부 임베드(iframe) 대신 **지도 앱 링크 + 좌표 카드**로 만들었습니다. API 키·쿠키 동의·로딩 실패 없이 어디서나 동일하게 열립니다.
- 웹폰트는 Google Fonts(Noto Sans KR · Noto Serif KR · Cormorant Garamond)를 불러오며, 네트워크가 없어도 시스템 폰트로 자연스럽게 대체됩니다.
- 사진 4컷은 실제 공간 사진을 바탕으로 제작한 연출(마케팅) 이미지이며, 페이지 하단에 이를 밝히는 한 줄을 넣었습니다.
