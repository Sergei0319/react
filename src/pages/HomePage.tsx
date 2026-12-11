import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Pages.css';

export function HomePage() {
  const { isAuthenticated, login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [showAuthAlert, setShowAuthAlert] = useState(false);

  useEffect(() => {
    const fromState = (location.state as { authRequired?: boolean } | null)?.authRequired;
    const fromQuery = searchParams.get('auth') === 'required';

    if (fromState || fromQuery) {
      setShowAuthAlert(true);
      navigate('/', { replace: true, state: null });
    }
  }, [location.state, navigate, searchParams]);

  return (
    <section className="page">
      <h1 className="page__title">Главная</h1>
      <p className="page__text">Публичная страница, доступна всем пользователям.</p>

      {showAuthAlert && (
        <p className="page__alert" role="alert">
          Для доступа к этой странице необходимо войти в систему.
        </p>
      )}

      {isAuthenticated ? (
        <p className="page__success">Вы авторизованы. Можно открыть профиль и настройки.</p>
      ) : (
        <button type="button" className="page__button" onClick={login}>
          Войти
        </button>
      )}
    </section>
  );
}