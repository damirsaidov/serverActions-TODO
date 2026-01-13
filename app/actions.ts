'use server';
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}
let todos: Todo[] = [];
let nextId = 1;
export async function addTodo(formData: FormData) {
  const text = formData.get('todo') as string;
  if (!text || !text.trim()) {
    return { error: 'Todo text cannot be empty' };
  }
  const newTodo: Todo = {
    id: nextId++,
    text: text.trim(),
    completed: false,
    createdAt: new Date(),
  };
  todos.push(newTodo);
  return { success: true, todo: newTodo };
}
export async function toggleTodo(id: number) {
  const todo = todos.find((t) => t.id === id);
  if (!todo) {
    return { error: 'Todo not found' };
  }
  todo.completed = !todo.completed;
  return { success: true, todo };
}
export async function deleteTodo(id: number) {
  todos = todos.filter((t) => t.id !== id);
  return { success: true };
}
export async function getTodos() {
  return todos;
}