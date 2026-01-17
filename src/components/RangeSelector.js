function RangeSelector({ onSelect }) {
  return (
    <div>
      <h1>🔮 Mind Reader Game</h1>

      <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
        Think of any number in your mind, and I will guess it by showing you
        some number cards. For each card, just tell me whether your number
        is present or not. By the end, I will read your mind and reveal
        your number!
      </p>

      <h3 style={{ marginTop: "20px" }}>Choose Difficulty</h3>

      <button
        onClick={() => onSelect(99)}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          borderRadius: "999px",
          background: "#3b82f6",
          color: "white",
          border: "none",
          cursor: "pointer",
          marginRight: "10px"
        }}
      >
        Easy (1 – 99)
      </button>

      <button
        onClick={() => onSelect(999)}
        style={{
          padding: "12px 24px",
          fontSize: "16px",
          borderRadius: "999px",
          background: "#8b5cf6",
          color: "white",
          border: "none",
          cursor: "pointer"
        }}
      >
        Hard (1 – 999)
      </button>

      <p style={{ marginTop: "15px", fontSize: "14px", opacity: 0.8 }}>
        Don’t worry, you don’t need to type your number. Just answer Yes or No
        when the cards are shown.
      </p>
    </div>
  );
}

export default RangeSelector;
