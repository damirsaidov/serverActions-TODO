"use client";
import { useState, useEffect } from "react";
import { addTodo, toggleTodo, deleteTodo, getTodos } from "../actions";
interface Todo {
  id: number;
  text: string;
  completed: boolean;
  createdAt: Date;
}
export default function TodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const getData = async () => {
    const data = await getTodos();
    setTodos(data);
  };
  useEffect(() => {
    getData();
  }, []);
  const AddTodo = async (formData: FormData) => {
    setLoading(true);
    setError(null);
    try {
      const res = await addTodo(formData);
      if (res.error) {
        setError(res.error);
      } else if (res.success && res.todo) {
        setTodos([...todos, res.todo]);
        const form = document.querySelector("form") as HTMLFormElement;
        form?.reset();
      }
    } catch (err) {
      setError("something went wrong");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const handleToggleTodo = async (id: number) => {
    try {
      const res = await toggleTodo(id);
      if (res.success) {
        setTodos(
          todos.map((todo) =>
            todo.id == id ? { ...todo, completed: !todo.completed } : todo
          )
        );
      }
    } catch (err) {
      console.error(err);
    }
  };
  const handleDeleteTodo = async (id: number) => {
    try {
      const res = await deleteTodo(id);
      if (res.success) {
        setTodos(todos.filter((todo) => todo.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div className="pt-4 max-w-375 m-auto">
      <form action={AddTodo} className="mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            name="todo"
            placeholder="Add new"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 "
            required
            disabled={loading}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-400 transition-colors"
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>
      </form>

      {error && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">
          {error}
        </div>
      )}
      <div className="space-y-2">
        {todos.length == 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-8">
            Data is empty
          </p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
            >
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => handleToggleTodo(todo.id)}
                className="w-5 h-5 cursor-pointer"
              />
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-500"
                    : "text-gray-900 dark:text-white"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition-colors text-sm"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
