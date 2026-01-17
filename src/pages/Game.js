import MindReader from "../MindReader";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/config";
import { useEffect, useState } from "react";

function Game() {
  const [canPlay, setCanPlay] = useState(true);
  const [plays, setPlays] = useState(0);

  const handleLogout = async () => {
    await signOut(auth);
  };

  const handlePayment = async () => {
  try {
    // 1. Create order from backend
    const res = await fetch("http://localhost:5000/create-order", {
      method: "POST",
    });
    const order = await res.json();

    // 2. Open Razorpay checkout
    const options = {
      key: "rzp_test_S4fe575RFRzZFm", // use test key id here
      amount: order.amount,
      currency: order.currency,
      name: "Mind Reader Game",
      description: "Unlock 2 more plays",
      order_id: order.id,
      handler: async function (response) {
        // 3. Verify payment & unlock in backend
        await fetch("http://localhost:5000/verify-payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            userId: auth.currentUser.uid,
            paymentId: response.razorpay_payment_id,
          }),
        });

        alert("Payment successful! You can now play 2 more times 🎉");
        setTimeout(() => {
  window.location.reload();
}, 1000);

      },
      prefill: {
        email: auth.currentUser.email,
        name: auth.currentUser.displayName,
      },
      theme: {
        color: "#22c55e",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  } catch (err) {
    alert("Payment failed. Please try again.");
  }
};


  useEffect(() => {
    console.log("Frontend UID:", auth.currentUser.uid);

    const fetchPlays = async () => {
      const user = auth.currentUser;
      if (!user) return;

      const userRef = doc(db, "users", user.uid);
      const snap = await getDoc(userRef);

      if (snap.exists()) {
        console.log("Firestore data:", snap.data());

        const totalPlays = snap.data().totalPlays || 0;
        

        const maxAllowed = snap.data().maxAllowedPlays || 2;
setPlays(totalPlays);

 if (totalPlays >= maxAllowed) {
    setCanPlay(false);
  } else {
    setCanPlay(true);
  }

      }
    };

    fetchPlays();
  }, []);

  return (
    <div style={{ minHeight: "100vh", background: "#f1f5f9" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "12px 20px",
          background: "#020617",
          color: "white"
        }}
      >
        <h3>👋 Welcome, {auth.currentUser?.displayName}</h3>

        <button
          onClick={handleLogout}
          style={{
            padding: "8px 14px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer",
            background: "#ef4444",
            color: "white"
          }}
        >
          Logout
        </button>
      </div>

      {/* Limit Message */}
      {!canPlay && (
  <div
    style={{
      marginTop: "60px",
      display: "flex",
      justifyContent: "center"
    }}
  >
    <div
      style={{
        background: "#020617",
        color: "white",
        padding: "30px",
        borderRadius: "16px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        textAlign: "center",
        maxWidth: "400px"
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>🚫 Play Limit Reached</h2>
      <p style={{ fontSize: "16px", lineHeight: "1.6", color: "#e5e7eb" }}>
        You have already used all your free attempts for this email.
      </p>
      <p style={{ marginTop: "10px", fontStyle: "italic", color: "#94a3b8" }}>
        Thank you for playing the Mind Reader Game 🎮
      </p>
      <button
  onClick={handlePayment}
  style={{
    marginTop: "20px",
    padding: "12px 24px",
    borderRadius: "999px",
    border: "none",
    background: "#22c55e",
    color: "white",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer"
  }}
>
  🔓 Unlock 2 More Plays – ₹19
</button>

    </div>
  </div>
)}

      {/* Game */}
      {canPlay && <MindReader />}
    </div>
  );
}

export default Game;
