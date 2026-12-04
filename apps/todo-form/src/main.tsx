import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AddTodo } from './components/AddTodo';
import { EditTodo } from './components/EditTodo';
import './styles.css';

const hostUrl = import.meta.env.VITE_HOST_URL || 'http://localhost:3000/';

function TodoFormPreview() {
  const [todo, setTodo] = useState({ title: 'Example todo', revision: 0 });

  function updateTodo(title: string) {
    setTodo((current) => ({ title, revision: current.revision + 1 }));
  }

  return (
    <main className="mx-auto max-w-xl px-4 pt-8 pb-6 text-sm/normal sm:pt-12">
      <h1 className="text-3xl/tight font-bold tracking-tight">Todo forms</h1>
      <p className="mt-2">
        Manage your todos in the{' '}
        <a className="underline underline-offset-2" href={hostUrl}>
          main Todo app
        </a>
        .
      </p>
      <section className="mt-8" aria-labelledby="add-heading">
        <h2 id="add-heading" className="font-semibold">
          Add todo
        </h2>
        <AddTodo disabled={false} onAdd={updateTodo} />
      </section>
      <section className="mt-8" aria-labelledby="edit-heading">
        <h2 id="edit-heading" className="mb-4 font-semibold">
          Edit todo
        </h2>
        <EditTodo
          key={todo.revision}
          initialTitle={todo.title}
          onSave={updateTodo}
          onCancel={() => updateTodo(todo.title)}
        />
      </section>
    </main>
  );
}

const root = document.getElementById('todo-form-app');

if (!root) {
  throw new Error('Missing the "todo-form-app" element');
}

createRoot(root).render(
  <StrictMode>
    <TodoFormPreview />
  </StrictMode>
);
