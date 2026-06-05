import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [user, setUser] = useState({ authenticated: false });
  const [loading, setLoading] = useState(true);

  const getUser = async () => {
    try {
      const response = await fetch("http://localhost:8081/api/auth/user", {
        credentials: "include",
      });

      const data = await response.json();
      setUser(data);
    } catch (error) {
      console.error("Failed to fetch user:", error);
      setUser({ authenticated: false });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  const loginWithLinkedIn = () => {
    window.location.href = "http://localhost:8081/oauth2/authorization/linkedin";
  };

  const logout = () => {
    window.location.href = "http://localhost:8081/logout";
  };

  if (loading) {
    return (
      <div className="page">
        <div className="box">
          <h1>Login with LinkedIn</h1>
          <p>Checking login status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="box">
        <h1>Login with LinkedIn</h1>

        {user.authenticated ? (
          <>
            {user.picture && (
              <img src={user.picture} alt={user.name || "Profile"} />
            )}

            <h2>{user.name || "LinkedIn User"}</h2>
            <p>{user.email || "No email available"}</p>

            <button onClick={logout}>Logout</button>
          </>
        ) : (
          <button onClick={loginWithLinkedIn}>Continue with LinkedIn</button>
        )}
      </div>
    </div>
  );
}

export default App;
