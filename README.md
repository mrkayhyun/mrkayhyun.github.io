# mrkayhyun.github.io

DongHyun Kim의 소개와 개인 프로젝트(Gito, Lumen, Stratum, 결)를 모은 사이트입니다. https://mrkayhyun.github.io

- Astro 정적 사이트, 한국어(`/`)와 영어(`/en/`)
- `main`에 push하면 GitHub Actions가 빌드해 GitHub Pages에 배포합니다 (`.github/workflows/deploy.yml`)

## 로컬 실행

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # dist/
npm run check:links             # 빌드 결과의 내부·외부 링크 검사
node scripts/check-links.mjs --offline   # 내부 링크만
```

## 내용 고치기

- 소개 문구, 연락처: `src/data/site.ts`
- 프로젝트 설명과 링크: `src/data/projects.ts`
- 스크린샷: `src/assets/shots/<제품>/*.webp` (합성 예시 데이터로 캡처), Gito 데모는 `public/gito-demo.webp` (gito 저장소의 GIF를 무손실 애니메이션 WebP로 변환, MIT)
- OG 이미지: `public/og/`
