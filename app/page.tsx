import TodoList from "./components/TodoList";
import AsyncTodoList from "./components/AsyncTodoList";

export default function Home() {
  return (
    <div className="flex gap-8 bg-zinc-50 p-8">
      <div style={{ flex: 1 }}>
        <TodoList />
      </div>
      <div style={{ flex: 1 }}>
        <AsyncTodoList />
      </div>
    </div>
  );
}