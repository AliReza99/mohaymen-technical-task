import { TodoList } from '@/components/TodoList';

export default function App() {
  return (
    <main className="mx-auto max-w-xl px-4 pt-8 pb-6 text-sm/normal sm:px-0 sm:pt-12 lg:pt-16">
      <h1 className="text-3xl/tight font-bold tracking-tight">Todo</h1>
      <TodoList />
    </main>
  );
}
