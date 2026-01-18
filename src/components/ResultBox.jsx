import React from "react";
import { useSelector } from "react-redux";
import "../style/Result.css";

function ResultBox() {
  const { winner } = useSelector((state) => state.checkers);

  if (!winner) return null;

  return (
    <div className="resultBox">
      <h2>Oyun Bitti</h2>
      <p>
        Kazanan: <b>{winner === "white" ? "Beyaz" : "Siyah"}</b>
      </p>
    </div>
  );
}

export default ResultBox;
