import { useState } from 'react';
import PostList from './components/PostList';
import './App.css';

const VIEW_ALL = 'all';
const VIEW_FIVE = 'five';

function App() {
  const [view, setView] = useState(VIEW_FIVE);
  const limit = view === VIEW_FIVE ? 5 : null;

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Посты</h1>
        <div className="app__toggle" role="group" aria-label="Количество постов">
          <button
            type="button"
            className={view === VIEW_FIVE ? 'app__toggle-btn app__toggle-btn--active' : 'app__toggle-btn'}
            onClick={() => setView(VIEW_FIVE)}
          >
            Первые 5
          </button>
          <button
            type="button"
            className={view === VIEW_ALL ? 'app__toggle-btn app__toggle-btn--active' : 'app__toggle-btn'}
            onClick={() => setView(VIEW_ALL)}
          >
            Все посты
          </button>
        </div>
      </header>

      <PostList limit={limit} />
    </div>
  );
}

export default App;