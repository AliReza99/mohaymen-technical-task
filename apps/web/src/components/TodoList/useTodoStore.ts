import { createStore } from '@/utils/createStore';
import { generateId } from '@/utils/generateId';

export type Todo = {
  id: string;
  title: string;
  checked: boolean;
};

const initialState: { todos: Todo[]; editingId: string | null } = {
  todos: [],
  editingId: null,
};

export const useTodoStore = createStore({
  store: initialState,
  actions: (set) => ({
    addTodo(title: string) {
      const todo = { id: generateId(), title, checked: false };
      set(({ todos }) => ({ todos: [...todos, todo] }));
    },

    toggleTodo(id: string) {
      set(({ todos }) => ({
        todos: todos.map((todo) => (todo.id === id ? { ...todo, checked: !todo.checked } : todo)),
      }));
    },

    editTodo(id: string) {
      set({ editingId: id });
    },

    saveTodo(id: string, title: string) {
      set(({ todos }) => ({
        todos: todos.map((todo) => (todo.id === id ? { ...todo, title } : todo)),
        editingId: null,
      }));
    },

    cancelEdit() {
      set({ editingId: null });
    },

    removeTodo(id: string) {
      set(({ todos, editingId }) => ({
        todos: todos.filter((todo) => todo.id !== id),
        editingId: editingId === id ? null : editingId,
      }));
    },
  }),
  // store setup to share the data across tabs and persist in localstorage
  name: 'todos',
  enableTabsStateSharing: true,
  persist: {
    type: 'local',
    name: 'todos',
  },
});
