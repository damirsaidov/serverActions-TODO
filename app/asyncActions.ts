'use server';

const API_URL = 'http://localhost:3000/data';

export async function getTodos() {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch todos');
  return res.json();
}

export async function getByID(id: string) {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error('Failed to fetch');
  const todos = await res.json();
  return todos.find((todo: { id: string; name: string }) => todo.id === id);
}

export async function addTodo(formData: FormData) {
  const name = formData.get('name') as string;

  if (!name || !name.trim()) {
    return { error: 'Name cannot be empty' };
  }

  const res = await fetch(API_URL);
  const todos = await res.json();

  const newTodo = {
    id: String(Date.now()),
    name: name.trim(),
  };

  todos.push(newTodo);

  const updateRes = await fetch(API_URL.replace('/data', ''), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: todos }),
  });

  if (!updateRes.ok) throw new Error('Failed to add todo');

  return { success: true, todo: newTodo };
}

export async function deleteTodo(id: string) {
  const res = await fetch(API_URL);
  let todos = await res.json();

  todos = todos.filter((todo: { id: string; name: string }) => todo.id !== id);

  const updateRes = await fetch(API_URL.replace('/data', ''), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: todos }),
  });

  if (!updateRes.ok) throw new Error('Failed to delete todo');

  return { success: true };
}

export async function editTodo(id: string, name: string) {
  const res = await fetch(API_URL);
  let todos = await res.json();

  const todo = todos.find((t: { id: string; name: string }) => t.id === id);
  if (!todo) return { error: 'Todo not found' };

  todo.name = name.trim();

  const updateRes = await fetch(API_URL.replace('/data', ''), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ data: todos }),
  });

  if (!updateRes.ok) throw new Error('Failed to edit todo');

  return { success: true, todo };
}
