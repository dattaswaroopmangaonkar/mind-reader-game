function Instruction({ range, onReady }) {
  return (
    <div>
      <h2>🧠 Think Carefully...</h2>

      <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
        Now, silently choose <strong>one number</strong> between{" "}
        <strong>1 and {range}</strong> and keep it in your mind.
      </p>

      <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
        You will see a series of number cards. For each card, simply answer:
      </p>

      <ul style={{ textAlign: "left", margin: "10px auto", maxWidth: "300px" }}>
        <li>✔ Click <strong>Yes</strong> if your number appears in the card.</li>
        <li>❌ Click <strong>No</strong> if your number is not there.</li>
      </ul>

      <p style={{ marginTop: "10px", fontStyle: "italic" }}>
        Don’t change your number once the game starts!
      </p>

      <button
        onClick={onReady}
        style={{
          marginTop: "20px",
          padding: "12px 28px",
          fontSize: "16px",
          borderRadius: "999px",
          background: "#22c55e",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        I’m Ready 🔮
      </button>
    </div>
  );
}

export default Instruction;
