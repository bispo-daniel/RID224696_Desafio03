const Contact: React.FC = () => {
  return (
    <section id="contato" className="section">
      <header className="section-header">
        <p className="section-kicker">CONTATO</p>
        <h2 className="section-title">Vamos tirar seu projeto do papel?</h2>
      </header>

      <div className="contact-content">
        <div>
          <p>
            Se você está buscando alguém para criar ou evoluir a interface do
            seu produto digital, será um prazer conversar.
          </p>
          <p>
            Me conte mais sobre o seu projeto, prazo e objetivos que eu retorno
            com ideias e possibilidades.
          </p>
        </div>

        <div className="contact-card">
          <div className="contact-row">
            <span className="contact-label">E-MAIL</span>
            <span className="contact-value">dbispo.work@gmail.com</span>
          </div>

          <div className="contact-row">
            <span className="contact-label">REDES</span>
            <div className="contact-links">
              <a
                href="https://github.com/bispo-daniel"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/bispo-daniel"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
