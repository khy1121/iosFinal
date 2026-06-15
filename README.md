# iOS 프로그래밍 객관식 퀴즈

`ios_exam_chapter_questions.md`(CH01~CH14, 총 390문제)를 기반으로 한 시험 대비
객관식 퀴즈 웹앱입니다.

## 기술 스택

- **React 19 + TypeScript**
- **Vite 6**
- **Tailwind CSS v4** (유틸리티 스타일) + **SCSS** (디자인 토큰 · 커스텀 컴포넌트 스타일)
- **PWA** (`vite-plugin-pwa` · 오프라인 캐싱 · 홈 화면 설치)
- 배포: **Vercel**

## 주요 기능

- 챕터별 / 범위별(직접 시험범위 · 기반 개념) / 전체 풀기
- 문제·보기 순서 셔플
- 즉시 정오답 피드백 + 해설 + 슬라이드 출처 표시
- 키보드 단축키 (1~4 보기 선택, Enter/→ 다음)
- 결과 화면: 점수 게이지, 오답 노트, 오답만 복습
- 최고 점수 로컬 저장(localStorage)
- **모바일 최적화**: 모바일 우선 반응형, safe-area(노치) 대응, 터치 친화 UI
- **PWA**: 홈 화면 설치, 오프라인 사용, 자동 업데이트

## 개발

```bash
npm install
npm run parse   # 마크다운 → src/data/questions.json (이미 생성됨)
npm run icons   # assets/icon.svg → PWA 아이콘 PNG 생성 (이미 생성됨)
npm run dev     # 개발 서버
npm run build   # 프로덕션 빌드 (dist/, PWA 매니페스트·서비스워커 포함)
npm run preview # 빌드 결과 미리보기 (PWA/오프라인은 이 모드에서 동작)
```

> PWA 서비스워커는 개발 모드에선 비활성화되어 있습니다. 설치·오프라인 동작은
> `npm run build && npm run preview`로 확인하세요. 아이콘을 바꾸려면
> `assets/icon.svg`를 수정한 뒤 `npm run icons`를 실행합니다.

## 문제 데이터 갱신

원본 마크다운을 수정한 뒤 다음을 실행하면 됩니다.

```bash
node scripts/parse.mjs "원본_경로.md"
```

## Vercel 배포

1. 이 폴더를 GitHub 저장소에 푸시
2. [vercel.com](https://vercel.com)에서 New Project → 저장소 선택
3. Framework가 **Vite**로 자동 감지됨 → Deploy

또는 CLI:

```bash
npm i -g vercel
vercel
```
