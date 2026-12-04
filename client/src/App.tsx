import { useEffect, useState } from "react";
import type { Todo } from "./types";
import { getTodos, createTodo, toggleTodo, deleteTodo } from "./api";

function App() {
  const [todos, setTodos] = useState<Todo []>([]);
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    getTodos()
      .then(setTodos)
      .catch((e) => setError(e.message));
  }, []);

  const handleAdd = async (e: SubmitEvent) => {
    e.preventDefault();
    if(!title.trim()) return;
    try {
      const todo = await createTodo(title);
      setTodos([...todos, todo]);
      setTitle("");
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const handleToggle = async(todo: Todo) => {
    try{
      const updated = await toggleTodo(todo.id, !todo.done);
      setTodos(todos.map((t) => (t.id === updated.id ? updated : t)));
    } catch (e) {
      setError((e as Error).message);
    }
  };

  const handleDelete = async (id: number) => {
    try{
      await deleteTodo(id);
      setTodos(todos.filter((t) => t.id !== id));
    } catch (e){
      setError((e as Error).message);
    }
  };
  
  return (
    <>
     <div className="min-h-screen bg-grey-100 py-10">
      <div className="mx-auto max-w-md rounded-lg bg-white p-6 shadow">
        <h1 className="mb-4 text-2xl font-bold text-grey-800">Todo App</h1>

        <form onSubmit={handleAdd} className="flex gap-2">
          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a todo" className="rounded bg-blue-600 px-4 py-2 outline-none focus:border-blue-500" />
          <button type="submit" className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">Add</button>
        </form>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

        <ul className="mt-4 divide-y divide-gray-200">
          {todos.map((todo) => (
            <li key={todo.id} className="flex items-center gap-3 py-2">
              <input type="checkbox" checked={todo.done} onChange={() => handleToggle(todo)} className="h-4 w-4"/>
              <span className={`flex-1 ${todo.done} ? "text-gray-400 line-through" : "text-gray-800" }`}>{todo.title}</span>
              <button onClick={() => handleDelete(todo.id)} className="text-sm text-red-600 hover:text-red-800">Delete</button>
            </li>
          ))}
        </ul>
      </div>
     </div>
    </>
  );
}

export default App;
