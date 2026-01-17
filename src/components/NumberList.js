import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";


function generateLists(max) {
  const lists = [];
  let bit = 1;

  while (bit <= max) {
    const currentList = [];
    for (let i = 1; i <= max; i++) {
      if ((i & bit) !== 0) {
        currentList.push(i);
      }
    }
    lists.push({ bit, numbers: currentList });
    bit = bit * 2;
  }

  return lists;
}

function NumberList({ range, yesLists, setYesLists, onFinish }) {
  const [lists, setLists] = useState([]);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setLists(generateLists(range));
  }, [range]);

  const handleYes = () => {
    setYesLists([...yesLists, lists[index].bit]);
    next();
  };

  const handleNo = () => {
    next();
  };

  const next = () => {
    if (index + 1 < lists.length) {
      setIndex(index + 1);
    } else {
      onFinish();
    }
  };

  if (!lists.length) return null;

  return (
    <div>
      <h3>Is your number in this list?</h3>
      <div style={{ marginBottom: "10px" }}>
  <div
    style={{
      height: "8px",
      background: "#ddd",
      borderRadius: "4px",
      overflow: "hidden"
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${((index + 1) / lists.length) * 100}%`,
        background: "#4caf50",
        transition: "width 0.3s"
      }}
    />
  </div>
  <small>Step {index + 1} of {lists.length}</small>
</div>

      <AnimatePresence mode="wait">
  <motion.div
    key={index}
    initial={{ opacity: 0, x: 50 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -50 }}
    transition={{ duration: 0.3 }}
    style={{
      display: "grid",
      gridTemplateColumns: "repeat(5, 1fr)",
      gap: "10px",
      maxHeight: "300px",
      overflow: "auto",
      padding: "10px",
      border: "1px solid #ccc",
      borderRadius: "8px"
    }}
  >
    {lists[index].numbers.map((num) => (
      <div
        key={num}
        style={{
           padding: "8px",
    background: "#1f2933",
    color: "white",
    borderRadius: "6px",
    textAlign: "center",
    fontWeight: "bold"
        }}
      >
        {num}
      </div>
    ))}
  </motion.div>
</AnimatePresence>



      <div style={{ marginTop: "20px" }}>
  <button
    onClick={handleYes}
    style={{
  padding: "14px 28px",
  fontSize: "18px",
  borderRadius: "999px",
  background: "#22c55e",
  color: "white",
  border: "none",
  cursor: "pointer",
  boxShadow: "0 4px 10px rgba(34,197,94,0.4)"
}}

  >
    Yes
  </button>

  <button
    onClick={handleNo}
    style={{
  padding: "14px 28px",
  fontSize: "18px",
  borderRadius: "999px",
  background: "#ef4444",
  color: "white",
  border: "none",
  cursor: "pointer",
  marginLeft: "10px",
  boxShadow: "0 4px 10px rgba(239,68,68,0.4)"
}}

  >
    No
  </button>
</div>


      <p>
        Step {index + 1} of {lists.length}
      </p>
    </div>
  );
}

export default NumberList;
