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
      <h1>Todo App</h1>
    </>
  )
}

export default App
