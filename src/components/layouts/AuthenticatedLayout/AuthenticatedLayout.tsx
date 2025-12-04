import type { ReactNode } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Logo, IconButton, LogoutIcon } from '@/components/atoms';
import { authService } from '@/services';
import styles from './AuthenticatedLayout.module.scss';

interface AuthenticatedLayoutProps {
  children: ReactNode;
}

interface NavItem {
  path: string;
  label: string;
  icon?: ReactNode;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/clients', label: 'Clients' },
  { path: '/matters', label: 'Matters' },
  { path: '/journal-entries', label: 'Journal Entries' },
  // { path: '/reports', label: 'Reports' }, // For later
  // { path: '/settings', label: 'Settings' }, // For later
];

const AuthenticatedLayout = ({ children }: AuthenticatedLayoutProps) => {
  const navigate = useNavigate();
  const user = authService.getStoredUser();

  // Read firm info (stored at login) for sidebar context
  let firmName: string | null = null;
  try {
    const firmStr = localStorage.getItem('firm');
    if (firmStr) {
      const firm = JSON.parse(firmStr) as { name?: string };
      firmName = firm?.name ?? null;
    }
  } catch {
    firmName = null;
  }

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  return (
    <div className={styles.layout}>
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
            <div className={styles.sidebarHeaderContent}>
              <Logo size="md" variant="light" />
              {firmName && <span className={styles.firmName}>{firmName}</span>}
            </div>
        </div>
        
        <nav className={styles.nav}>
          <ul className={styles.navList}>
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                  }
                >
                  {item.icon && <span className={styles.navIcon}>{item.icon}</span>}
                  <span className={styles.navLabel}>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className={styles.main}>
        {/* Top Navigation */}
        <header className={styles.header}>
          <div className={styles.headerContent}>
            <h1 className={styles.pageTitle}>LegalLedger</h1>
            <div className={styles.headerRight}>
              {user && (
                <div className={styles.userBadge}>
                  <span className={styles.userEmail}>{user.email}</span>
                </div>
              )}
              <IconButton
                variant="ghost"
                size="sm"
                aria-label="Logout"
                onClick={handleLogout}
              >
                <LogoutIcon />
              </IconButton>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
};

export default AuthenticatedLayout;

