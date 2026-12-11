import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Layout.css';

export function Layout() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <div className="layout">
      <header className="layout__header">
        <nav className="layout__nav" aria-label="Основная навигация">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}>
            Главная
          </NavLink>
          <NavLink
            to="/profile"
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            Профиль
          </NavLink>
          <NavLink
            to="/settings"
            className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
          >
            Настройки
          </NavLink>
        </nav>
        {isAuthenticated && (
          <button type="button" className="layout__logout" onClick={logout}>
            Выйти
          </button>
        )}
      </header>
      <main className="layout__main">
        <Outlet />
      </main>
    </div>
  );
}