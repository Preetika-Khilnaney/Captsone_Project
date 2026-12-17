'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Illustration from './Illustration';
import styles from './TopNav.module.css';

const navItems = [
  { name: 'Dashboard', path: '/' },
  { name: 'Upload', path: '/upload' },
  { name: 'Search', path: '/search' },
  { name: 'Config', path: '/config' },
];

export default function TopNav() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logo} aria-label="SOC Analytics home">
        <Illustration name="camera" icon className={styles.logoIllo} />
      </Link>

      <nav className={styles.nav}>
        <span className={styles.brand}>SOC Analytics</span>
        <ul className={styles.links}>
          {navItems.map((item) => {
            const isActive =
              pathname === item.path || (pathname.startsWith('/events') && item.path === '/');
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className={styles.right}>
          <span className={styles.status}>
            <span className={styles.statusDot} />
            System online
          </span>
          <Link href="/upload" className={styles.cta}>
            + New run
          </Link>
        </div>
      </nav>
    </header>
  );
}
