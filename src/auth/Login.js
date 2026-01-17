import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/config";
import { Link } from "react-router-dom";

const getLoginErrorMessage = (code) => {
  switch (code) {
    case "auth/invalid-credential":
      return "email or password is incorrect. if you don't have an account, please register.";
    case "auth/wrong-password":
      return "Wrong password. Try again.";
    case "auth/invalid-email":
      return "Invalid email format.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait and try later.";
    default:
      return "Login failed. Please try again.";
  }
};


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      setError(getLoginErrorMessage(err.code));
    }
  };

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
          width: "100%",
          maxWidth: "400px",
          background: "#020617",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
          textAlign: "center"
        }}
      >
        <h2>🎮 Mind Reader Login</h2>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            Enter Game
          </button>
        </form>




      {error && (
  <div
    style={{
      background: "rgba(239,68,68,0.15)",
      border: "1px solid #ef4444",
      padding: "8px",
      borderRadius: "6px",
      color: "#fecaca",
      marginTop: "10px",
      fontSize: "14px"
    }}
  >
    ⚠ {error}
  </div>
)}


        <p style={{ marginTop: "15px" }}>
          New player? <Link to="/register" style={{ color: "#60a5fa" }}>Create Account</Link>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "none",
  outline: "none",
  fontSize: "14px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "999px",
  border: "none",
  background: "#22c55e",
  color: "white",
  fontSize: "16px",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Login;
