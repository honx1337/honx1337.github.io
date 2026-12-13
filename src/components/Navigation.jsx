export default function Navigation({ currentPage, setCurrentPage, vosClicked }) {
  const navItems = [
    { id: 'index', label: 'O Netwatch' },
    { id: 'agenci', label: 'Słynni Agenci' },
    { id: 'historia', label: 'O DATAKRASH' },
    { id: 'oferta', label: 'Szukasz pracy?' },
  ];

  if (vosClicked) {
    navItems.push({ id: 'blackwall', label: 'Strefa Tajna' });
  }

  const handleNavClick = (e, pageId) => {
    e.preventDefault();
    setCurrentPage(pageId);
  };

  return (
    <nav>
      <ul>
        {navItems.map((item) => (
          <li key={item.id} id={item.id === 'blackwall' ? 'extra-nav-item' : undefined}>
            <a
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              style={
                currentPage === item.id
                  ? {
                      backgroundColor: 'var(--heading-color)',
                      color: 'var(--bg-color)',
                      borderColor: 'var(--heading-color)',
                    }
                  : undefined
              }
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}