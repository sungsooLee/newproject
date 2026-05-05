import { Button } from '../components/Button';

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

export default function HomePage() {
  return (
    <main className="app-shell">
      <section className="sample-page">
        <nav className="sample-nav" aria-label="Workspace">
          <strong>New Project</strong>
          <div className="cluster">
            <a href="#tokens">Tokens</a>
            <a href="#components">Components</a>
            <a href="#workflow">Workflow</a>
          </div>
        </nav>

        <header className="sample-hero">
          <div className="sample-hero__copy">
            <span className="c-badge">React + Next + Shared SCSS</span>
            <h1>Next 자동 라우팅 위에서 공통 스타일을 바로 검증합니다.</h1>
            <p>
              이 화면은 <code>app/page.tsx</code>에서 자동 라우팅되고, HTML/Vue와 같은 SCSS 토큰과
              컴포넌트 클래스를 사용합니다.
            </p>
            <div className="cluster">
              <a className="c-button" href="#components">
                컴포넌트 보기
              </a>
              <a className="c-button c-button--ghost" href="#tokens">
                토큰 확인
              </a>
            </div>
          </div>

          <aside className="sample-preview panel" aria-label="Shared style preview">
            <div className="sample-preview__top">
              <span />
              <span />
              <span />
            </div>
            <div className="sample-preview__body">
              <div className="sample-preview__metric">
                <span>Next Route</span>
                <strong>Live</strong>
              </div>
              <div className="sample-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
            </div>
          </aside>
        </header>

        <section id="tokens" className="sample-grid" aria-label="Design tokens">
          {ports.map((port) => (
            <article key={port.label} className="panel sample-stat">
              <span>{port.label}</span>
              <strong>{port.value}</strong>
            </article>
          ))}
        </section>

        <section className="sample-workspace">
          <article id="components" className="panel stack">
            <div className="sample-section-title">
              <span className="c-badge">Components</span>
              <h2>공통 컴포넌트 스타일</h2>
              <p>
                <code>packages/styles/src/_components.scss</code>를 수정하면 React 화면도 바로 바뀝니다.
              </p>
            </div>
            <div className="cluster">
              <Button variant="primary" size="md">Primary Action</Button>
              <Button variant="secondary" size="md">Secondary</Button>
            </div>
            <label className="sample-field">
              <span>Project name</span>
              <input className="c-input" defaultValue="newproject workspace" aria-label="Project name" />
            </label>
          </article>

          <article id="workflow" className="panel stack">
            <div className="sample-section-title">
              <span className="c-badge">Workflow</span>
              <h2>개발 서버</h2>
            </div>
            {commands.map((command) => (
              <div key={command.label} className="sample-command">
                <span>{command.label}</span>
                <code>{command.value}</code>
              </div>
            ))}
          </article>
        </section>
      </section>
    </main>
  );
}
