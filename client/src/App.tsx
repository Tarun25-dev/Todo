import { useEffect, useState } from "react";
import { checkSession, logout } from "./api";
import AuthForm from "./AuthForm";
import Todos from "./Todos";

function App() {
    const [loggedIn, setLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);

    // On page load, ask the server if the cookie is still valid
    useEffect(() => {
        checkSession()
            .then(setLoggedIn)
            .finally(() => setLoading(false));
    }, []);

    const handleLogout = async () => {
        await logout();
        setLoggedIn(false);
    };

    if (loading) return <p className="p-10 text-center">Loading...</p>;
    if (!loggedIn) return <AuthForm onLogin={() => setLoggedIn(true)} />;
    return <Todos onLogout={handleLogout} />;
}

export default App;