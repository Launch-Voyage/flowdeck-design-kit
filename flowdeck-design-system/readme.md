# Flowdeck Design System

> **솔로프리너가 ‘지금 가장 중요한 한 가지’에 집중하도록 돕는 우선순위 중심 칸반.**
> Flowdeck 브랜드의 컬러·타이포·보이스·컴포넌트·UI 키트를 담은 디자인 시스템입니다.

Flowdeck는 1인 기업가(인디 메이커, 프리랜서)를 위한 칸반 보드 웹앱입니다. 기존 칸반이 “할 일을 늘어놓는” 데 집중한다면, Flowdeck는 **무엇부터 할지, 지금 무엇 하나에 집중할지**를 정해 줍니다. 핵심 차별점은 진행 중(Doing) 태스크 중에서도 **단 하나의 ‘NOW’ 태스크**를 시각적으로 도드라지게 해 멀티태스킹의 유혹을 줄이고 몰입(flow)을 지키는 것입니다.

**제품 원칙**
1. **우선순위가 먼저다** — 모든 화면은 “지금 무엇이 가장 중요한가”에 답한다.
2. **집중을 디자인한다** — 프로젝트(보드)당 단 하나의 Focus 강조(NOW).
3. **흐름을 끊지 않는다** — 최소 클릭, 빠른 반응, 키보드 우선, 명확한 CTA.

---

## 출처 (Source materials)

이 디자인 시스템은 다음 첨부 문서에서 도출했습니다 (코드베이스·Figma 없음, 문서 기반):

- `uploads/flowdeck-brand-guidelines.html` — 미션·철학·로고·컬러·타이포·보이스. **시각 토큰의 1차 출처.**
- `uploads/flowdeck-prd-v2.md` — PRD v2 (다중 프로젝트, NOW 집중, 추가/삭제 모달, 키보드).
- `uploads/flowdeck-mvp-screens-v2.md` — S1~S9 화면 정의서. **UI 키트의 1차 출처.**
- `uploads/Pretendard-*.otf` — 브랜드 서체 9웨이트 (제공됨, `assets/fonts/`에 복사).

---

## 콘텐츠 펀더멘털 (Content Fundamentals)

브랜드 보이스는 **“조용하지만 단호한 동료”**. 재촉하지 않고 정리해 줍니다.

- **언어**: 기본은 **한국어**. 영문은 라벨/제품명(To do, Doing, Done, NOW, Flowdeck)에만 섞어 씀. 한·영·숫자가 한 줄에 고르게 정돈되는 것이 중요.
- **호칭**: 사용자에게 부드러운 **해요체**(“골라보세요”, “좋은 흐름이에요”). ‘당신’ 같은 직접 2인칭은 피하고 행동을 주어로.
- **길이·구조**: 짧고 **동사 중심**. “끝냈어요”, “집중 시작”. 한 문장 한 메시지.
- **숫자로 명료하게**: “오늘 1순위 1개”, “오늘 완료 3개”, “지금 집중: 1개”. 압박이 아니라 리듬을 주는 숫자만.
- **판단은 사용자, 정리는 우리**: 우선순위 ‘정렬’은 해주되 ‘강요’하지 않음.
- **이모지**: **사용하지 않음.** 강조가 필요하면 ◉(NOW 신호)·● (우선순위 점)·✓(완료) 같은 절제된 글리프만.
- **느낌표**: 거의 쓰지 않음. 과한 응원(“화이팅!”), 압박(“47개 남았습니다”), 전문용어 자랑은 **금지**.

| 이렇게 (Do) | 이렇게 안 함 (Don’t) |
|---|---|
| “다음 할 일: 투자자 미팅 자료 마감” | “열정 가득한 하루! 화이팅!” |
| “오늘 1순위 1개” | “총 47개의 작업이 남았습니다” |
| “지금 집중할 일을 골라보세요.” | 느낌표 남발·장황한 안내문 |
| “오늘 3개 완료 — 좋은 흐름이에요.” | 기능 자랑·전문용어 위주 설명 |

---

## 비주얼 파운데이션 (Visual Foundations)

차분하고 군더더기 없는, 데이터 밀도가 높아도 숨 쉬는 인터페이스. **절제(restraint)**가 핵심 미감입니다.

- **컬러 무드**: **인디고(신뢰·집중) 베이스 + 오렌지-레드 Focus 절제 강조**. Focus(`#FF5D3B`)는 **화면당 한 곳, 오직 NOW**에만. 일반 강조·링크·버튼은 Indigo 500(`#4F46E5`). 위험(삭제)에도 Focus-red 계열을 씁니다.
- **타이포그래피**: 전 영역 **Pretendard 한 가지**. Display/Heading은 ExtraBold(800)/Bold(700)에 음수 자간(-3.5%/-2%)으로 단단하게. 본문은 Regular(400) / 행간 1.65로 편안하게. 숫자는 `tabular-nums`로 정렬.
- **스페이싱**: **4px 베이스 그리드**(4·8·12·16·24·32·48). 컬럼/카드 내부 패딩 12~16, 섹션 간 24.
- **배경**: 기본 흰색. 보드/싱크 영역은 `--soft (#F6F7F9)`. 풀블리드 이미지·텍스처·반복 패턴 **없음**. 그라데이션은 로그인/온보딩 히어로의 아주 옅은 인디고 라디얼(`radial-gradient(120% 120% at 80% 0%, #eef0ff, #fff)`) **하나만** 허용. **블루-퍼플 그라데이션·이모지 카드·좌측 컬러보더 카드 금지.**
- **코너 라디우스**: 태그 6 · 카드/인풋 10 · 버튼/컬럼 12~14 · 카드/모달/패널 16~18 · 알약 999.
- **카드 모양**: 흰 배경 + **1px 헤어라인 보더(`--line`)** + 아주 옅은 그림자(`--shadow-xs/sm`). 라운드 코너. NOW 카드만 예외 — **2px Focus 보더 + Focus 글로우(`--shadow-now`)**. NOW 표시는 두 가지 정식 패턴 — (a) **‘NOW’ 알약 뱃지**(`showNowBadge`), (b) **카드 내부 토글**(`<NowToggle>` in `actions`, 뱃지 off). 둘 중 하나만 쓰세요.
- **그림자 시스템**: 절제된 다단계(xs→sm→md→lg→modal). 모달은 깊은 그림자(`--shadow-modal`). 인셋 섀도우는 쓰지 않음.
- **보더**: 헤어라인(`--line #E7E9EE`)이 기본. 입력 강조 보더는 `--border-strong`. 포커스 시 Indigo 링(`box-shadow 0 0 0 3px rgba(79,70,229,.32)`).
- **투명도·블러**: 모달 배경 딤 `rgba(22,24,29,.42)` + `backdrop-filter: blur(2px)`. 그 외 글래스모피즘은 지양.
- **시각적 위계 / 디밍**: NOW가 지정되면 같은 컬럼의 비-NOW 카드를 `opacity:.5`로 **물러나게** 할 수 있습니다(‘집중을 디자인한다’의 구현). 단 **디밍은 기본이되 옵션** — `TaskCard`의 `dim`/`dimStrength`로 강도를 조절하거나 `dim={false}`로 끌 수 있습니다. 디밍을 끈 경우 NOW의 Focus 보더+글로우만으로 위계를 표현합니다.
- **드래그 앤 드롭**: 카드는 컬럼 간 이동·상하 재정렬을 지원합니다. 드래그 중 카드는 살짝 들림(`--shadow-lg` + 1.5° 회전 + 1.02 스케일, `cursor:grab→grabbing`). 드롭 대상 컬럼은 전용 토큰 **`--drop-ring`(인디고 2px 링) + `--drop-bg`(옅은 인디고 배경)**으로 강조 — Focus-red는 쓰지 않습니다. 드롭 완료 시 차분한 정렬 트랜지션.
- **다크 테마**: `[data-theme="dark"]` 또는 `.theme-dark` 스코프로 토큰을 오버라이드(`tokens/colors.css`). 컴포넌트는 `var(--*)`만 참조하므로 별도 수정 불필요. **Focus-red(`#FF5D3B`)는 다크에서도 동일** — NOW 신호의 일관성 유지. 히어로 그라데이션도 `--hero-grad`로 라이트/다크 2값.
- **모션**: **차분함, 바운스 없음.** `--ease-out: cubic-bezier(.22,.61,.36,1)`, 120~320ms 페이드/슬라이드. 완료 시 가벼운 체크. 무한 루프 장식 애니메이션 금지.
- **호버**: 버튼은 한 톤 진한 배경(Indigo 500→600), 고스트는 옅은 인디고 표면. **불투명도 변화보다 색 변화**.
- **프레스**: 색을 더 진하게(Indigo 700). 과한 스케일 축소는 지양.
- **레이아웃 규칙**: 데스크톱 우선. 상단바 고정(64px), 메인 CTA `[+ 할 일 추가]`는 우상단 강조 고정. 허브는 2단(좌 280px 프로젝트 리스트 + 우 카드 관리). 드로어는 우측 400px 슬라이드.
- **반응형**: 브레이크포인트 토큰 `--bp-mobile: 720px` / `--bp-tablet: 1024px`. 모바일에서는 허브 2단 → **1단 스택**(프로젝트 리스트는 상단 가로 스크롤 또는 드롭다운), 보드 컬럼은 `--col-w-mobile (min(84vw,340px))` 폭으로 **가로 스와이프**. 허브 표는 모바일에서 제목·우선순위만 우선 노출하고 상태·마감은 접습니다. 드로어는 모바일에서 풀스크린(또는 바텀시트) 권장.
- **접근성**: 색 외 **항상 텍스트 라벨 병행**(색맹 대응) — 우선순위는 점+텍스트. 대비 AA. 모달 포커스 트랩, 키보드 내비.

---

## 아이코노그래피 (Iconography)

- **브랜드 자체 아이콘 세트는 정의되어 있지 않습니다** (문서에 없음). UI에는 **Lucide**(line, 2px 스트로크, 둥근 캡) 아이콘을 사용합니다 — 차분하고 절제된 브랜드 성격에 맞는 가는 라인 스타일. **⚠️ 대체(substitution)** — 브랜드가 공식 아이콘 세트를 지정하면 교체해야 합니다.
  - 로드: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.js` (CDN UMD). `ui_kits/flowdeck-app/Icons.jsx`의 `window.FDIcon`이 `<svg>`로 렌더.
  - 사용 아이콘 예: `Plus, X, ArrowLeft, ArrowRight, Trash2, Check, Settings, Calendar, Inbox, HardDrive, Chrome`.
- **로고/심볼**: 세 막대가 점점 솟는 마크 = ‘우선순위에 따라 솟아오르는 집중’. 가장 높은 막대가 ‘지금 할 일’. `assets/logo/flowdeck-symbol.svg`(라이트), `flowdeck-symbol-dark.svg`(다크). 워드마크는 Pretendard ExtraBold + 인디고 마침표.
- **상태 글리프**: `◉` = NOW(지금 집중) 신호, `●` = 우선순위 점, `✓` = 완료. **메모 표시는 노트형 아이콘**(인라인 노트 SVG, 기본값)을 사용합니다 — 과거 `✎` 글리프는 폐기. `TaskCard`의 `noteIcon` prop으로 Lucide `StickyNote`/`FileText` 등으로 교체 가능. 이모지는 사용하지 않음.
- **PNG 아이콘 없음.** 모두 SVG(로고) 또는 Lucide(인터페이스).

---

## 파일 인덱스 (Manifest)

**루트**
- `styles.css` — 글로벌 진입점 (`@import`만). 소비자는 이 파일 하나만 링크.
- `readme.md` — 이 문서.
- `SKILL.md` — Claude Code / Agent Skill 호환 가이드.

**토큰** (`tokens/`)
- `fonts.css` (Pretendard 9웨이트 @font-face) · `colors.css` (인디고·Focus·중립·우선순위·시맨틱) · `typography.css` · `layout.css` (스페이싱·라디우스·그림자·모션) · `base.css` (요소 기본값).

**컴포넌트** (`components/`, 네임스페이스 `FlowdeckDesignSystem_*`) — 14개
- `core/` — **Button**, **IconButton**
- `forms/` — **Input**, **DatePicker**, **SegmentedControl**, **Switch**
- `data/` — **PriorityLabel**, **Chip**
- `kanban/` — **TaskCard**, **Column**, **NowToggle** (시그니처 ◉)
- `feedback/` — **Modal**, **Toast**, **EmptyState**

**UI 키트** (`ui_kits/`)
- `flowdeck-app/` — 인터랙티브 웹앱: 온보딩(S1) · 프로젝트 허브/카드 관리(S2) · 메인 보드+NOW(S3) · 상세 드로어(S4) · 할 일 추가 모달(S5) · 삭제 확인(S6) · 로그인(S7). 진입점 `index.html`.

**가이드라인 카드** (`guidelines/`) — Design System 탭 스펙시먼: Colors(Indigo, Focus/중립, 우선순위, **Dark Theme**), Type(Display, Body, Weights), Spacing(스케일, 라디우스/그림자), Brand(로고, 보이스).

**에셋** (`assets/`)
- `fonts/` Pretendard otf 9종 · `logo/` 심볼 SVG(라이트/다크).

---

## 사용법 (Quick start)

소비 프로젝트에서 `styles.css` 하나만 링크하고, 컴포넌트는 컴파일된 번들의 전역 네임스페이스에서 가져옵니다.

```html
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>
<script type="text/babel">
  const { Button, TaskCard, NowToggle, PriorityLabel } = window.FlowdeckDesignSystem_42881e;
</script>
```

> Focus-red는 NOW(보드당 단 하나)와 파괴적 삭제에만. 일반 강조는 Indigo 500.
