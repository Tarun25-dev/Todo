import { useState } from "react";
import type { SubmitEvent } from "react";
import { login, register } from "./api";

function AuthForm({ onLogin }: {onLogin: () => void }){
    const [isRegister, setIsRegister] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e: SubmitEvent) => {
        e.preventDefault();
        try{
            if(isRegister) await register(email, password);
            await login(email, password); // after registering, login automatically
            onLogin();
        } catch (e) {
            setError((e as Error).message);
        }
    };

    return(
        <div className="min-h-screen bg-gray-100 py-10">
            <div className="mx-auto max-w-sm rounded-lg bg-white p-6 shadow">
                <h1 className="mb-4 text-2xl font-bold text-gray-800">
                    {isRegister ? "Register" : "Login"}
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email"
                        className="rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password (min 6 characters)"
                        className="rounded border border-gray-300 px-3 py-2 outline-none focus:border-blue-500"
                    />
                    <button
                        type="submit"
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        {isRegister ? "Register" : "Login"}
                    </button>
                </form>

                {error && <p className="mt-3 text-sm text-red-600">{error}</p>}

                <button
                    onClick={() => {
                        setIsRegister(!isRegister);
                        setError("");
                    }}
                    className="mt-4 text-sm text-blue-600 hover:underline"
                >
                    {isRegister ? "Already have an account? Login" : "No account? Register"}
                </button>
            </div>
        </div>       
    );
}

export default AuthForm;