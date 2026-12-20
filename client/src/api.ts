import type {Todo} from "./types";

const API_URL = "http://localhost:5000/api/todos";
const AUTH_URL = "http://localhost:5000/api/auth";

// create a new account
export async function register(email: string, password: string): Promise<void>{
    const res = await fetch(`${AUTH_URL}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });
    if(!res.ok){
        const data = await res.json();
        throw new Error(data.message || "Registration failed");
    }
}

// login (the server sets the token cookie)
export async function login(email: string, password: string): Promise<void>{
    const res = await fetch(`${AUTH_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
    });
    if(!res.ok){
        const data = await res.json();
        throw new Error(data.message || "Login Failed");
    }
}

// logout (the server clears the cookie)
export async function logout(): Promise<void>{
    await fetch(`${AUTH_URL}/logout`, {
        method: "POST",
        credentials: "include",
    });
}

// returns true if the cookie is still vaild
export async function checkSession(): Promise<boolean>{
    const res = await fetch(`${AUTH_URL}/me`, {
        credentials: "include"
    });
    return res.ok;
}

// get all todos
export async function getTodos(): Promise<Todo[]>{
    const res = await fetch(API_URL);
    if(!res.ok) throw new Error("Failed to load todos");
    return res.json();
}

// create a new todo
export async function createTodo(title: string): Promise<Todo>{
    const res = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({title})
    });
    if(!res.ok) throw new Error("Failed to create todo");
    return res.json(); //Reads the response body and converts the JSON text into a JavaScript array.
}

// Mark a todo as done / not done
export async function toggleTodo(id: string, done: boolean): Promise<Todo>{
    const res = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({done}),
    });
    if(!res.ok) throw new Error("Failed to update todo");
    return res.json();
}

// Delete a todo
export async function deleteTodo(id: number): Promise<void>{
    const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    if(!res.ok) throw new Error("Failed to delete todo");
}