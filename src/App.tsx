import { TodoForm } from './components/TodoForm';
import { TodoList } from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1 className="app__title">Список задач</h1>
      <p className="app__hint">
        Данные загружаются с JSONPlaceholder; новые задачи сохраняются локально и попадают в список после{' '}
        <code>invalidateQueries</code>.
      </p>
      <TodoForm />
      <TodoList />
    </div>
  );
}

export default App;