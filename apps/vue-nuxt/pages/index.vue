<script setup lang="ts">
const ports = [
  { label: 'HTML', value: '8080' },
  { label: 'Vue / Nuxt', value: '7000' },
  { label: 'React / Next', value: '8000' }
];

const commands = [
  { label: 'HTML', value: 'pnpm dev:html' },
  { label: 'Vue', value: 'pnpm dev:vue' },
  { label: 'React', value: 'pnpm dev:react' }
];
</script>

<template>
  <main class="app-shell">
    <section class="sample-page">
      <nav class="sample-nav" aria-label="Workspace">
        <strong>New Project</strong>
        <div class="cluster">
          <a href="#tokens">Tokens</a>
          <a href="#components">Components</a>
          <a href="#workflow">Workflow</a>
        </div>
      </nav>

      <header class="sample-hero">
        <div class="sample-hero__copy">
          <span class="c-badge">Vue 3 + Nuxt + Shared SCSS</span>
          <h1>Nuxt 자동 라우팅 위에서 공통 스타일을 바로 검증합니다.</h1>
          <p>
            이 화면은 <code>pages/index.vue</code>에서 자동 라우팅되고,
            HTML/React와 같은 SCSS 토큰과 컴포넌트 클래스를 사용합니다.
          </p>
          <div class="cluster">
            <a class="c-button" href="#components">컴포넌트 보기</a>
            <a class="c-button c-button--ghost" href="#tokens">토큰 확인</a>
          </div>
        </div>

        <aside class="sample-preview panel" aria-label="Shared style preview">
          <div class="sample-preview__top">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <div class="sample-preview__body">
            <div class="sample-preview__metric">
              <span>Nuxt Route</span>
              <strong>Live</strong>
            </div>
            <div class="sample-bars" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        </aside>
      </header>

      <section id="tokens" class="sample-grid" aria-label="Design tokens">
        <article v-for="port in ports" :key="port.label" class="panel sample-stat">
          <span>{{ port.label }}</span>
          <strong>{{ port.value }}</strong>
        </article>
      </section>

      <section class="sample-workspace">
        <article id="components" class="panel stack">
          <div class="sample-section-title">
            <span class="c-badge">Components</span>
            <h2>공통 컴포넌트 스타일</h2>
            <p><code>packages/styles/src/_components.scss</code>를 수정하면 Vue 화면도 바로 바뀝니다.</p>
          </div>
          <div class="cluster">
            <Button variant="primary" size="md">Primary Action</Button>
            <Button variant="secondary" size="md">Secondary</Button>
          </div>
          <label class="sample-field">
            <span>Project name</span>
            <input class="c-input" value="newproject workspace" aria-label="Project name" />
          </label>
        </article>

        <article id="workflow" class="panel stack">
          <div class="sample-section-title">
            <span class="c-badge">Workflow</span>
            <h2>개발 서버</h2>
          </div>
          <div v-for="command in commands" :key="command.label" class="sample-command">
            <span>{{ command.label }}</span>
            <code>{{ command.value }}</code>
          </div>
        </article>
      </section>
    </section>
  </main>
</template>

<style scoped lang="scss">
.sample-page {
  display: grid;
  gap: 24px;
  padding-inline: 32px;
}

.sample-nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  min-height: 56px;
  border-bottom: 1px solid #d9dde5;
}

.sample-nav a {
  color: #606672;
  font-size: 14px;
  font-weight: 700;
  text-decoration: none;
}

.sample-hero {
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(320px, 0.72fr);
  gap: 28px;
  align-items: stretch;
  padding-block: 24px 8px;
}

.sample-hero__copy {
  display: grid;
  align-content: center;
  gap: 18px;
}

.sample-hero h1,
.sample-section-title h2 {
  margin: 0;
}

h1 {
  max-width: 760px;
  font-size: 32px;
  line-height: 1.08;
}

@media (min-width: 760px) {
  h1 {
    font-size: 56px;
    line-height: 1.04;
  }
}

p {
  max-width: 680px;
  margin: 0;
  color: #606672;
  line-height: 1.7;
}

code {
  border-radius: 4px;
  padding: 2px 6px;
  background: #eef1f6;
}

.sample-preview {
  display: grid;
  min-height: 360px;
  align-content: space-between;
  overflow: hidden;
  background:
    linear-gradient(135deg, rgba(37, 99, 235, 0.08), transparent 46%),
    #ffffff;
}

.sample-preview__top {
  display: flex;
  gap: 8px;
}

.sample-preview__top span {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  background: #d9dde5;
}

.sample-preview__body {
  display: grid;
  gap: 28px;
}

.sample-preview__metric {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.sample-preview__metric span {
  color: #606672;
  font-size: 14px;
  font-weight: 700;
}

.sample-preview__metric strong {
  font-size: 56px;
  line-height: 1;
}

.sample-bars {
  display: grid;
  gap: 10px;
}

.sample-bars span {
  display: block;
  height: 12px;
  border-radius: 999px;
  background: #2563eb;
}

.sample-bars span:nth-child(2) {
  width: 72%;
  background: #149a63;
}

.sample-bars span:nth-child(3) {
  width: 48%;
  background: #15171c;
}

.sample-grid,
.sample-workspace {
  display: grid;
  gap: 16px;
}

.sample-grid,
.sample-workspace article {
  scroll-margin-top: 24px;
}

.sample-grid:target .sample-stat,
.sample-workspace article:target {
  animation: sample-target-pulse 900ms ease;
  border-color: #2563eb;
}

.sample-grid {
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.sample-workspace {
  grid-template-columns: minmax(0, 1.1fr) minmax(300px, 0.9fr);
  align-items: start;
}

.sample-stat {
  display: grid;
  gap: 12px;
}

.sample-stat span,
.sample-field span,
.sample-command span {
  color: #606672;
  font-size: 13px;
  font-weight: 800;
  text-transform: uppercase;
}

.sample-stat strong {
  font-size: 34px;
}

.sample-section-title {
  display: grid;
  gap: 10px;
}

.sample-field {
  display: grid;
  gap: 8px;
}

.sample-command {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border: 1px solid #d9dde5;
  border-radius: 8px;
  padding: 12px 14px;
  background: #f6f7f9;
}

@keyframes sample-target-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(37, 99, 235, 0.26);
  }

  100% {
    box-shadow: 0 0 0 10px rgba(37, 99, 235, 0);
  }
}

@media (max-width: 820px) {
  .sample-nav,
  .sample-hero,
  .sample-workspace {
    grid-template-columns: 1fr;
  }

  .sample-nav {
    display: grid;
    align-items: start;
    padding-bottom: 16px;
  }

  .sample-grid {
    grid-template-columns: 1fr;
  }
}
</style>
