import { useEffect } from "react";
import { auth } from "../firebase/config";
import { updateGameStats } from "../firebase/db";

function Result({ yesLists, difficulty, onPlayAgain }) {
  const guessedNumber = yesLists.reduce((sum, bit) => sum + bit, 0);

  useEffect(() => {
    const user = auth.currentUser;
    if (user && difficulty) {
      updateGameStats(user, guessedNumber, difficulty);
    }
  }, [guessedNumber, difficulty]);

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Your Number Is 🎯</h2>
      <h1 style={{ fontSize: "60px", color: "#22c55e" }}>{guessedNumber}</h1>

      <button
        onClick={() => window.location.reload()}

        style={{
          marginTop: "20px",
          padding: "12px 28px",
          fontSize: "16px",
          borderRadius: "999px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        🔁 Play Again
      </button>
    </div>
  );
}

export default Result;
