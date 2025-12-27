const Hero: React.FC = () => {
  return (
    <section id="inicio" className="section hero">
      <div>
        <p className="section-kicker">PORTFÓLIO • 2025</p>
        <h1 className="hero-title">
          Olá, eu sou o <span>John Doe</span>, <br />
          desenvolvedor front-end focado em experiências digitais.
        </h1>

        <p className="hero-subtitle">
          Atuo com desenvolvimento web utilizando React, TypeScript e boas
          práticas de UI. Gosto de transformar ideias em interfaces modernas,
          performáticas e acessíveis.
        </p>

        <div className="hero-actions">
          <a href="#contato" className="button button-primary">
            Fale comigo
          </a>
          <a
            href="https://github.com/bispo-daniel"
            target="_blank"
            rel="noreferrer"
            className="button button-ghost"
          >
            Ver GitHub
          </a>
        </div>

        <div className="hero-meta">
          <div>
            <strong>+2 anos</strong> de contato com desenvolvimento web
          </div>
          <div>
            <strong>Stack principal:</strong> React, TypeScript, CSS
          </div>
        </div>
      </div>

      <aside className="hero-card" aria-label="Resumo profissional">
        <p className="hero-card-title">DISPONÍVEL PARA FREELAS</p>
        <p className="hero-card-main">
          Ajudo negócios a tirarem seus produtos digitais do papel com foco em
          performance e experiência do usuário.
        </p>
        <div className="hero-card-tags">
          <span className="pill">Landing pages</span>
          <span className="pill">Dashboards</span>
          <span className="pill">Design system</span>
        </div>
      </aside>
    </section>
  );
};

export default Hero;
