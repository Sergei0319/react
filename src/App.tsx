import { useState, type FormEvent } from 'react';
import { produce } from 'immer';
import type { Project } from './types';
import './App.css';

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [projectName, setProjectName] = useState('');
  const [taskDrafts, setTaskDrafts] = useState<Record<string, string>>({});

  const handleAddProject = (event: FormEvent) => {
    event.preventDefault();
    const name = projectName.trim();
    if (!name) {
      return;
    }

    setProjects(
      produce(projects, (draft) => {
        draft.push({
          id: crypto.randomUUID(),
          name,
          tasks: [],
        });
      }),
    );
    setProjectName('');
  };

  const handleAddTask = (projectId: string) => (event: FormEvent) => {
    event.preventDefault();
    const text = (taskDrafts[projectId] ?? '').trim();
    if (!text) {
      return;
    }

    setProjects(
      produce(projects, (draft) => {
        const project = draft.find((item) => item.id === projectId);
        if (!project) {
          return;
        }
        project.tasks.push({
          id: crypto.randomUUID(),
          text,
          completed: false,
        });
      }),
    );

    setTaskDrafts((prev) => ({ ...prev, [projectId]: '' }));
  };

  const toggleTask = (projectId: string, taskId: string) => {
    setProjects(
      produce(projects, (draft) => {
        const project = draft.find((item) => item.id === projectId);
        if (!project) {
          return;
        }
        const task = project.tasks.find((item) => item.id === taskId);
        if (task) {
          task.completed = !task.completed;
        }
      }),
    );
  };

  const removeTask = (projectId: string, taskId: string) => {
    setProjects(
      produce(projects, (draft) => {
        const project = draft.find((item) => item.id === projectId);
        if (!project) {
          return;
        }
        project.tasks = project.tasks.filter((item) => item.id !== taskId);
      }),
    );
  };

  return (
    <div className="app">
      <h1 className="app__title">Управление проектами</h1>

      <form className="project-form" onSubmit={handleAddProject}>
        <input
          className="project-form__input"
          type="text"
          value={projectName}
          onChange={(event) => setProjectName(event.target.value)}
          placeholder="Название нового проекта"
          aria-label="Название проекта"
        />
        <button className="project-form__btn" type="submit">
          Добавить проект
        </button>
      </form>

      {projects.length === 0 ? (
        <p className="app__empty">Пока нет проектов — создайте первый.</p>
      ) : (
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.id} className="project-card">
              <h2 className="project-card__title">{project.name}</h2>

              {project.tasks.length === 0 ? (
                <p className="project-card__empty">В проекте пока нет задач.</p>
              ) : (
                <ul className="task-list">
                  {project.tasks.map((task) => (
                    <li key={task.id} className="task-list__item">
                      <label className="task-list__label">
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleTask(project.id, task.id)}
                        />
                        <span
                          className={
                            task.completed ? 'task-list__text task-list__text--done' : 'task-list__text'
                          }
                        >
                          {task.text}
                        </span>
                      </label>
                      <button
                        type="button"
                        className="task-list__delete"
                        onClick={() => removeTask(project.id, task.id)}
                      >
                        Удалить
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <form className="task-form" onSubmit={handleAddTask(project.id)}>
                <input
                  className="task-form__input"
                  type="text"
                  value={taskDrafts[project.id] ?? ''}
                  onChange={(event) =>
                    setTaskDrafts((prev) => ({ ...prev, [project.id]: event.target.value }))
                  }
                  placeholder="Новая задача в этом проекте"
                  aria-label={`Задача для проекта ${project.name}`}
                />
                <button className="task-form__btn" type="submit">
                  Добавить задачу
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;