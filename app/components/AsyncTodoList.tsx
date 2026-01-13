"use client";
import { useState, useEffect } from "react";
import { getTodos, addTodo, deleteTodo, editTodo, getByID } from "../asyncActions";
interface Todo {
  id: string;
  name: string;
}
export default function AsyncTodoList() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  useEffect(() => {
    getData();
  }, []);
  const getData = async () => {
    try {
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError("Failed to get data");
      console.error(err);
    }
  };
  const handleAddTodo = async (formData: FormData) => {
    setLoading(true);
    setError(null);

    try {
      const result = await addTodo(formData);

      if (result.error) {
        setError(result.error);
      } else if (result.success) {
        await getData();
        const form = document.querySelector("form") as HTMLFormElement;
        form?.reset();
      }
    } catch (err) {
      setError("Failed to add e");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTodo = async (id: string) => {
    try {
      await deleteTodo(id);
      await getData();
    } catch (err) {
      setError("Failed to delete e");
      console.error(err);
    }
  };
  const EditTodo = async (id: string) => {
    try {
      await editTodo(id, editName);
      setEditId(null);
      setEditName("");
      await getData();
    } catch (err) {
      setError("Failed to edit e");
      console.error(err);
    }
  };
  const startEdit = async (id: string) => {
    try {
      const e = await getByID(id);
      setEditId(id);
      setEditName(e.name);
    } catch (err) {
      console.error(err);
    }
  };
  return (
    <div style={{ maxWidth: "500px", margin: "0 auto", padding: "20px" }}>
      <h1>Async Todo App</h1>
      <form action={handleAddTodo} style={{ marginBottom: "20px" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <input
            type="text"
            name="name"
            placeholder="Enter name..."
            required
            disabled={loading}
            style={{
              flex: 1,
              padding: "8px",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "8px 16px",
              background: "#007bff",
              color: "white",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            {loading ? "Adding..." : "Add"}
          </button>
        </div>
      </form>
      {error && (
        <div
          style={{
            marginBottom: "10px",
            padding: "10px",
            background: "#f8d7da",
            color: "#721c24",
            borderRadius: "4px",
          }}
        >
          {error}
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {todos.length == 0 ? (
          <p>No todos</p>
        ) : (
          todos.map((e) => (
            <div
              key={e.id}
              style={{
                padding: "10px",
                border: "1px solid #ddd",
                borderRadius: "4px",
                display: "flex",
                gap: "10px",
                alignItems: "center",
              }}
            >
              {editId == e.id ? (
                <>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    style={{
                      flex: 1,
                      padding: "5px",
                      border: "1px solid #ccc",
                      borderRadius: "4px",
                    }}
                  />
                  <button
                    onClick={() => EditTodo(e.id)}
                    style={{
                      padding: "5px 10px",
                      background: "#28a745",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    style={{
                      padding: "5px 10px",
                      background: "#6c757d",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <span style={{ flex: 1 }}>
                    {e.name} (ID: {e.id})
                  </span>
                  <button
                    onClick={() => startEdit(e.id)}
                    style={{
                      padding: "5px 10px",
                      background: "#ffc107",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteTodo(e.id)}
                    style={{
                      padding: "5px 10px",
                      background: "#dc3545",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}