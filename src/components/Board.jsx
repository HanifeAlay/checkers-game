import React from 'react'
import '../style/Board.css'
import { useDispatch, useSelector } from 'react-redux'
import { selectSquare } from '../features/checkersSlice/';

function Board() {
  const dispatch = useDispatch();
  
  const { board, selected, legalMoveForSelected, turn, winner } = useSelector ((state) => state.checkers);

  // Highlight 
  const isLegaleTarget = (r, c) => {
    return legalMoveForSelected?.some((m) => m.toR === r && m.toC === c);
  };

  // seçili kare mi
  const isSelectedSquare = (r, c) => {
    return selected && selected.r === r && selected.c === c;
  };
  // kareye tıklanınca slice haber ver
  const handleClick = (r, c) => {
    if (winner) return;

    dispatch(selectSquare({ r, c}));
  };

  // taşı ekrandda göstermek için
  const renderPiece = (cell) => {
    if (!cell) 
      return null;

    const isWhite = cell.player === "white";
    const isKing = cell.type === "king";

     if (isWhite && isKing) return "⚪️👑";
     if (isWhite && !isKing) return "⚪️";

     if (!isWhite && isKing) return "⚫️👑";
     return "⚫️";
  };

  return (
    <div className='boardWrap'>

      {/* üst bilgi  */}
      <div className='boardInfo'>
          {!winner ? (
            <p>
              Sıra: <b>{turn === "white" ? "Beyaz" : "Siyah"}</b>
            </p>
          ) : (
            <p className='winnerText'>
              Kazanan: <b>{winner === "white" ? "Beyaz" : "Siyah"}</b> 🎉
            </p>
          )}
      </div>

      {/* Tahta */}
      <div className='board'>
          {board.map((row, r) => (
            <div className='boardRow' key={`row-${r}`}>
                {row.map((cell, c) => {
                  const selectedClass = isSelectedSquare(r, c) ? "isSelected" : "";
                  const legalClass = isLegaleTarget(r, c) ? "isLegal" : "";

                  const baseSquare = (r + c) % 2 === 0 ? "square light" : "square dark";

                  return (
                    <div
                      key={`cell-${r}-${c}`}
                      className={`${baseSquare} ${selectedClass} ${legalClass}`}
                      onClick={() => handleClick(r, c)}
                    >
                      <span className='piece'>{renderPiece(cell)}</span>
                    </div>
                  );
                })}
            </div>
          ))}
      </div>
    </div>
  );
}

export default Board
