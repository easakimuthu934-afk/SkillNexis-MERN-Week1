
function Header({ brand, links }) {
  return (
    <header className="header">
      <h2>{brand}</h2>

      <nav>
        {links.map((link) => (
          <a key={link.label} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}

export default Header;
