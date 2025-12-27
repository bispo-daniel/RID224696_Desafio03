type Theme = "light" | "dark";

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  return (
    <header className="header">
      <div className="header-inner">
        <div className="brand">
          <div className="brand-avatar" />
          <div className="brand-info">
            <span className="brand-name">John Doe</span>
            <span className="brand-role">Front-end Developer</span>
          </div>
        </div>

        <nav className="nav" aria-label="Navegação principal">
          <a href="#inicio" className="nav-link">
            Início
          </a>
          <a href="#sobre" className="nav-link">
            Sobre
          </a>
          <a href="#skills" className="nav-link">
            Skills
          </a>
          <a href="#projetos" className="nav-link">
            Projetos
          </a>
          <a href="#contato" className="nav-link nav-link--primary">
            Contato
          </a>
        </nav>

        <button
          type="button"
          className="theme-toggle"
          onClick={onToggleTheme}
          aria-label="Alternar tema"
        >
          <span>{theme === "dark" ? "☀️" : "🌙"}</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
