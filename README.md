# Маршруты и middleware авторизации

Три страницы с `react-router-dom` и универсальным компонентом `ProtectedRoute`.

## Запуск

```bash
npm install
npm run dev
```

## Маршруты

| Путь | Доступ |
|------|--------|
| `/` | всем |
| `/profile` | только после входа |
| `/settings` | только после входа |

## Авторизация

- Состояние `isAuthenticated` в `AuthContext`
- `ProtectedRoute` перенаправляет на `/?auth=required` и передаёт `state.authRequired`
- На главной показывается предупреждение; кнопка **Войти** выставляет `isAuthenticated` в `true`

## Структура

- `src/components/ProtectedRoute.tsx`
- `src/context/AuthContext.tsx`
- `src/pages/HomePage.tsx`, `ProfilePage.tsx`, `SettingsPage.tsx`