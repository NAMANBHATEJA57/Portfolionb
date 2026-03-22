import React from 'react';
import Logo from '../assets/Logo.svg';

const Navbar = () => {
  return (
    <header style={styles.header}>
      <div className="container" style={styles.navContainer}>
        <div style={styles.brand}>
          <a href="/">
            <img src={Logo} alt="Logo" style={styles.logo} />
          </a>
        </div>
        <nav>
          <ul className="flex gap-4 items-center" style={styles.navList}>
            <li><a href="#work" style={styles.link}>Work</a></li>
            <li><a href="#about" style={styles.link}>About</a></li>
            <li><a href="#resume" style={styles.link}>Resume</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    backgroundColor: 'rgba(250, 250, 250, 0.9)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid var(--border-color)',
    zIndex: 100,
    padding: '1rem 0'
  },
  navContainer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 600,
    fontSize: '1.25rem'
  },
  logo: {
    height: '24px',
    display: 'block'
  },
  navList: {
    fontSize: '0.95rem',
    fontWeight: 500
  },
  link: {
    color: 'var(--text-main)',
    padding: '0.5rem 0'
  }
};

export default Navbar;
