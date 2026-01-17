import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Game from "./pages/Game";
import { useState, useEffect } from "react";
import { auth } from "./firebase/config";
import { onAuthStateChanged } from "firebase/auth";
import { createUserIfNotExists } from "./firebase/db";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        await createUserIfNotExists(currentUser);
        setUser(currentUser);
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  if (loading) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0f172a, #020617)",
        color: "white"
      }}
    >
      <div
        style={{
          background: "#020617",
          padding: "40px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          textAlign: "center",
          width: "320px"
        }}
      >
        <h2 style={{ marginBottom: "10px" }}>🔮 Mind Reader</h2>
        <p style={{ color: "#94a3b8", marginBottom: "20px" }}>
          Preparing your game...
        </p>

        <div
          style={{
            height: "6px",
            width: "100%",
            background: "#1e293b",
            borderRadius: "999px",
            overflow: "hidden"
          }}
        >
          <div
            style={{
              height: "100%",
              width: "40%",
              background: "linear-gradient(90deg, #22c55e, #3b82f6)",
              animation: "loading 1.2s infinite ease-in-out"
            }}
          />
        </div>

        <style>
          {`
            @keyframes loading {
              0% { transform: translateX(-100%); }
              100% { transform: translateX(300%); }
            }
          `}
        </style>
      </div>
    </div>
  );
}


  return (
    <Routes>
      <Route
  path="/login"
  element={user ? <Navigate to="/game" /> : <Login />}
/>

<Route
  path="/register"
  element={user ? <Navigate to="/game" /> : <Register />}
/>

<Route
  path="/game"
  element={user ? <Game /> : <Navigate to="/login" />}
/>

<Route path="*" element={<Navigate to={user ? "/game" : "/login"} />} />

       </Routes>
  );
}

export default App;
