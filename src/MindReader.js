import { useState } from "react";
import RangeSelector from "./components/RangeSelector";
import Instructions from "./components/Instructions";
import NumberList from "./components/NumberList";
import Result from "./components/Result";

function MindReader() {
  const [step, setStep] = useState(1);
  const [range, setRange] = useState(null);
  const [difficulty, setDifficulty] = useState(null);

  const [yesLists, setYesLists] = useState([]);
  const [dark, setDark] = useState(true);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: dark
          ? "linear-gradient(135deg, #0f172a, #020617)"
          : "linear-gradient(135deg, #eef2ff, #ffffff)",
        color: dark ? "#e5e7eb" : "#111827",
        transition: "all 0.3s"
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "420px",
          background: dark ? "#020617" : "white",
          borderRadius: "16px",
          padding: "20px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
          textAlign: "center",
          position: "relative"
        }}
      >
        <button
          onClick={() => setDark(!dark)}
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            padding: "6px 12px",
            borderRadius: "6px",
            border: "none",
            cursor: "pointer"
          }}
        >
          {dark ? "☀" : "🌙"}
        </button>

        {step === 1 && (
          <RangeSelector
  onSelect={(r) => {
    setRange(r);
    setDifficulty(r === 99 ? "Easy" : "Hard");
    setStep(2);
  }}
/>

        )}

        {step === 2 && <Instructions range={range} onReady={() => setStep(3)} />}

        {step === 3 && (
          <NumberList
            range={range}
            yesLists={yesLists}
            setYesLists={setYesLists}
            onFinish={() => setStep(4)}
          />
        )}

        {step === 4 && (
  <Result
    yesLists={yesLists}
    difficulty={difficulty}
    onPlayAgain={() => {
      setYesLists([]);
      setStep(1);
    }}
  />
)}


      </div>
    </div>
  );
}

export default MindReader;
