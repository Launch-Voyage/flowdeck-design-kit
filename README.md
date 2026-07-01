# Flowdeck — Brand &amp; Design Kit

> 솔로프리너를 위한 **우선순위 집중 칸반 보드, Flowdeck**의 브랜드·디자인·제품 산출물 모음입니다.
> 유튜브 강의에서 만든 결과물을 학습·참고용으로 공유합니다.

## 핵심 컨셉 — NOW
진행 중(Doing)인 일이 여러 개여도, **단 하나만 ◉ NOW**로 지정해 그 일에 집중합니다.
보드당 NOW는 언제나 **하나**. "할 일을 늘어놓는" 칸반이 아니라, **무엇부터·무엇 하나에 집중할지 정해 주는** 칸반이에요.

---

## 들어있는 것

### 1. 브랜드
| 파일 | 설명 |
|---|---|
| [`brand-concepts.html`](brand-concepts.html) | 최초 **3개 브랜드 컨셉 시안** (Flowdeck로 확정) |
| [`flowdeck-brand-guidelines.html`](flowdeck-brand-guidelines.html) | **브랜드 가이드라인** — 미션·철학·로고·컬러·타이포·보이스 |

### 2. 디자인 시스템
| 경로 | 설명 |
|---|---|
| [`flowdeck-design-system/`](flowdeck-design-system/) | **디자인 시스템** — 토큰(컬러·타이포·스페이싱)·컴포넌트(JSX)·UI 키트·컴파일 번들 |
| `flowdeck-design-system/readme.md` | 디자인 시스템 사용 가이드 (시작은 여기) |
| `flowdeck-design-system/styles.css` | 소비 진입점 — 이 파일 하나만 링크하면 토큰 적용 |

### 3. 제품 문서
| 파일 | 설명 |
|---|---|
| [`flowdeck-prd-v3.md`](flowdeck-prd-v3.md) | **PRD** (제품 요구사항, 하이파이 프로토타입 반영) |
| [`flowdeck-mvp-screens-v3.md`](flowdeck-mvp-screens-v3.md) | **MVP 화면 정의서** (S1–S9 + 토스트) |

### 4. 콘텐츠 프롬프트
| 파일 | 설명 |
|---|---|
| [`flowdeck-pitch-prompts.md`](flowdeck-pitch-prompts.md) | **피칭덱** 슬라이드별 생성 프롬프트 |
| [`flowdeck-launch-carousel-prompts.md`](flowdeck-launch-carousel-prompts.md) | **출시 캐러셀**(SNS) 슬라이드별 생성 프롬프트 |

---

## 보는 법
- **`.html` 파일**은 내려받아 브라우저로 바로 열면 됩니다. (외부 의존성은 Pretendard 폰트 CDN 하나뿐)
- **디자인 시스템**은 `flowdeck-design-system/readme.md`부터 읽으세요.
- **`.md` 문서**는 GitHub에서 바로 읽거나 에디터로 열면 됩니다.

## 브랜드 한눈에
- **폰트**: 전 영역 **Pretendard**
- **컬러**: 인디고 베이스 `#4F46E5` · **Focus-red `#FF5D3B`는 오직 NOW에만**
- **우선순위**: P1=Focus / P2=Indigo / P3=Gray
- **보이스**: 짧고 분명하고 행동 중심 (과한 응원·압박·이모지 금지)

---

*학습·참고용으로 공유됩니다. 자유롭게 살펴보고 영감을 얻어 가세요.*

---

## 라이브 데모 (실제 구현물)

디자인을 실제로 구현한 HTML입니다. 내려받아 브라우저로 열면 바로 동작해요. 셋 다 `flowdeck-design-system/`의 토큰·컴포넌트를 사용합니다.

| 파일 | 설명 |
|---|---|
| `flowdeck-app/` | **실행 가능한 앱** (React + DS) — 게스트로 로그인 없이 바로 사용, 브라우저 로컬 저장 |
| `flowdeck-landing.html` | 랜딩 페이지 (실제 DS 컴포넌트) — "앱 열기"를 누르면 위 앱으로 |
| `flowdeck-pitch-deck.html` | 투자자·이해관계자 피치덱 — `←/→`로 넘기고 `⌘/Ctrl+P`로 PDF 저장 (뷰어: `deck-stage.js`) |
| `flowdeck-launch-carousel.html` | 출시 SNS 캐러셀 (1080×1080 · 7장, 가로 스와이프) |

> 라이브 앱: https://flowdeck-alpha.vercel.app/
