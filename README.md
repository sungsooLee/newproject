# SCSS HTML / Vue / React Workspace

공통 SCSS 패키지를 `html`, `Vue 3 + Nuxt`, `React + Next` 앱에서 함께 사용하는 pnpm workspace 예제입니다.

## 구조

```txt
apps/
  html/        Vite + HTML + SCSS
  vue-nuxt/    Nuxt 3 + Vue 3 + TypeScript + SCSS
  react-next/  Next.js + React + TypeScript + SCSS
  guide/       공통 퍼블리싱 가이드
packages/
  styles/      공통 SCSS 변수, 믹스인, 컴포넌트 스타일
```

## 실행

```bash
pnpm install
pnpm dev:html
pnpm dev:vue
pnpm dev:react
pnpm dev:guide
pnpm dev:all
```

공통 스타일은 `packages/styles/src`에서 수정합니다. 각 개발 서버가 켜져 있으면 변경 사항이 HMR로 반영됩니다.

## 개발 서버 URL

```txt
HTML / Vite: http://localhost:8080
Vue 3 / Nuxt: http://localhost:7000
React / Next: http://localhost:8000
Publishing Guide: http://localhost:9000
```

세 환경을 한 번에 켜려면 루트에서 `pnpm dev:all`을 실행합니다.
