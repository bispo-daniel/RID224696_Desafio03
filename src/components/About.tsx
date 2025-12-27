const About: React.FC = () => {
  return (
    <section id="sobre" className="section">
      <header className="section-header">
        <p className="section-kicker">SOBRE MIM</p>
        <h2 className="section-title">Quem está por trás do código</h2>
      </header>

      <div className="about-grid">
        <div className="about-text">
          <p>
            Sou desenvolvedor front-end com foco em criar interfaces que
            equilibram estética e performance. Tenho experiência com React,
            TypeScript e integração com APIs REST.
          </p>
          <p>
            Nos últimos meses venho me aprofundando em componentização,
            gerenciamento de estado e boas práticas de acessibilidade,
            construindo projetos que simulam demandas reais de clientes.
          </p>
          <p>
            Busco oportunidades como freelancer para colaborar com times que
            valorizam qualidade de código, design e aprendizado contínuo.
          </p>

          <div className="about-highlight">
            <div>
              <span>🎯 Foco em:</span>
              UI moderna, responsiva e acessível.
            </div>
            <div>
              <span>🚀 Objetivo:</span>
              consolidar minha atuação como desenvolvedor front-end.
            </div>
          </div>
        </div>

        <div className="contact-card">
          <div className="contact-row">
            <span className="contact-label">LOCALIZAÇÃO</span>
            <span className="contact-value">São Paulo • Brasil</span>
          </div>
          <div className="contact-row">
            <span className="contact-label">DISPONIBILIDADE</span>
            <span className="contact-value">
              Aberto para projetos remotos e híbridos
            </span>
          </div>
          <div className="contact-row">
            <span className="contact-label">TIPO DE PROJETO</span>
            <span className="contact-value">
              Landing pages, portfólios, sistemas internos e dashboards.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
