const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-inner">
        <span>© {year} John Doe. Todos os direitos reservados.</span>
        <span>Desenvolvido com React, Vite e TypeScript.</span>
      </div>
    </footer>
  );
};

export default Footer;
