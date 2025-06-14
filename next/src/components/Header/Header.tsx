import Image from 'next/image';
import Link from 'next/link';
import styles from './Header.module.css';

interface HeaderProps {
  activeSectionId: string | null;
}

export const Header: React.FC<HeaderProps> = ({ activeSectionId }) => {
  const getLinkClassName = (sectionId: string) => {
    return `${styles.navLink} ${activeSectionId === sectionId ? styles.active : ''}`;
  };

  return (
    <header className={styles.page}>
      <nav className={styles.menu} role="navigation" aria-label="Menu principal">
        <div className={styles.menuLogo}>
          <Image
            src="/images/logo-icon0.png"
            alt="AntiGolpe Logo"
            width={48}
            height={52}
            className={styles.logoIcon}
          />
          <div className={styles.logoName}>
            <h1 className={styles.logoNameText}>AntiGolpe</h1>
          </div>
        </div>
        <ul className={styles.menuNav}>
          <li><Link href="/#home" className={getLinkClassName('home')}><span className={styles.navLinkText}>Home</span></Link></li>
          <li><Link href="/#recursos" className={getLinkClassName('recursos')}><span className={styles.navLinkText}>Recursos</span></Link></li>
          <li><Link href="/#precos" className={getLinkClassName('precos')}><span className={styles.navLinkText}>Preços</span></Link></li>
          <li><Link href="/#faq" className={getLinkClassName('faq')}><span className={styles.navLinkText}>FAQ</span></Link></li>
          <li><Link href="/#contato" className={getLinkClassName('contato')}><span className={styles.navLinkText}>Contato</span></Link></li>
        </ul>
      </nav>
    </header>
  );
}; 