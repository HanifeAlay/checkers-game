 
import { createSlice } from "@reduxjs/toolkit";

/* Kısa Bilgilendirme:
   Bu projenin yapısı diğerlerinden biraz farklı. Slice Redux klasöründe değil,
   features altında. Çünkü:
   - Oyunun tüm state’lerini tek yerde tutmak
   - Hamle, seçim, sıra değişimi, restart gibi işlemleri tek kaynaktan yönetmek
   - Component’ler sadece ekranı çizsin, kurallar slice içinde olsun
*/

// Tahta
const BOARD_SIZE = 8;

// Oyuncular
const P1 = "white";
const P2 = "black";

// Taşlar
const MAN = "man";
const KING = "king";

// Başlangıç tahtası
function createInitialBoard() {
  const board = Array.from({ length: BOARD_SIZE }, () =>
    Array.from({ length: BOARD_SIZE }, () => null)
  );

  // Siyah üst taşlar
  for (let r = 1; r <= 2; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      board[r][c] = { player: P2, type: MAN };
    }
  }

  // Beyaz alt taşlar
  for (let r = 5; r <= 6; r++) {
    for (let c = 0; c < BOARD_SIZE; c++) {
      board[r][c] = { player: P1, type: MAN };
    }
  }

  return board;
}

// Yardımcı fonksiyonlar
function inBounds(r, c) {
  return r >= 0 && r < BOARD_SIZE && c >= 0 && c < BOARD_SIZE;
}

function cloneBoard(board) {
  return board.map((row) => row.map((cell) => (cell ? { ...cell } : null)));
}

// İleri yön: white yukarı (-1), black aşağı (+1)
function forwardDelta(player) {
  return player === P1 ? -1 : +1;
}

/*
returns:
{
  moves: [{toR, toC, capture: null | {r, c}}],
  captures: []
}
*/
function getLegalMoves(board, fromR, fromC) {
  const piece = board[fromR][fromC];
  if (!piece) return { moves: [], captures: [] };

  const moves = [];
  const captures = [];

  // MAN taş hamleleri
  if (piece.type === MAN) {
    const fd = forwardDelta(piece.player);

    // Normal yürüyüş: ileri 1 + sağ/sol 1
    const stepCandidates = [
      { r: fromR + fd, c: fromC }, // ileri
      { r: fromR, c: fromC - 1 }, // sol
      { r: fromR, c: fromC + 1 }, // sağ
    ];

    for (const t of stepCandidates) {
      if (inBounds(t.r, t.c) && board[t.r][t.c] === null) {
        moves.push({ toR: t.r, toC: t.c, capture: null });
      }
    }

    // Yeme: 2 kare atlama (ileri/sağ/sol)
    const jumpCandidates = [
  // ileri yeme
  { midR: fromR + fd, midC: fromC, toR: fromR + 2 * fd, toC: fromC },

  // geri yeme (Türk damasında MAN geri yürüyemez ama geri yiyebilir)
  { midR: fromR - fd, midC: fromC, toR: fromR - 2 * fd, toC: fromC },

  // sola yeme
  { midR: fromR, midC: fromC - 1, toR: fromR, toC: fromC - 2 },

  // sağa yeme
  { midR: fromR, midC: fromC + 1, toR: fromR, toC: fromC + 2 },
];

    for (const j of jumpCandidates) {
      if (!inBounds(j.toR, j.toC)) continue;

      const mid = inBounds(j.midR, j.midC) ? board[j.midR][j.midC] : null;

      if (mid && mid.player !== piece.player && board[j.toR][j.toC] === null) {
        const cap = { r: j.midR, c: j.midC };
        moves.push({ toR: j.toR, toC: j.toC, capture: cap });
        captures.push({ toR: j.toR, toC: j.toC, capture: cap });
      }
    }

    return { moves, captures };
  }

  // KING hamleleri
  const dirs = [
    { dr: -1, dc: 0 }, // yukarı
    { dr: 1, dc: 0 }, // aşağı
    { dr: 0, dc: -1 }, // sol
    { dr: 0, dc: 1 }, // sağ
  ];

  for (const d of dirs) {
    let r = fromR + d.dr;
    let c = fromC + d.dc;

    // Boş kareler: normal hareket
    while (inBounds(r, c) && board[r][c] === null) {
      moves.push({ toR: r, toC: c, capture: null });
      r += d.dr;
      c += d.dc;
    }

    if (!inBounds(r, c)) continue;

    const first = board[r][c];
    if (!first || first.player === piece.player) continue;

    // Rakip taşın arkasındaki boş kareler: yakalama
    let afterR = r + d.dr;
    let afterC = c + d.dc;

    while (inBounds(afterR, afterC) && board[afterR][afterC] === null) {
      const cap = { r, c };
      moves.push({ toR: afterR, toC: afterC, capture: cap });
      captures.push({ toR: afterR, toC: afterC, capture: cap });
      afterR += d.dr;
      afterC += d.dc;
    }
  }

  return { moves, captures };
}

// Oyun bitti mi?
function countPieces(board) {
  let white = 0;
  let black = 0;

  for (const row of board) {
    for (const cell of row) {
      if (!cell) continue;
      if (cell.player === P1) white++;
      else black++;
    }
  }

  return { white, black };
}

// Initial State
const initialState = {
  board: createInitialBoard(),
  turn: P1, // beyaz başlasın
  selected: null,
  winner: null,
  legalMoveForSelected: [],
};

// Slice
const checkersSlice = createSlice({
  name: "checkers",
  initialState,
  reducers: {
    selectSquare: (state, action) => {
      if (state.winner) return;

      const { r, c } = action.payload;
      if (!inBounds(r, c)) return;

      const clicked = state.board[r][c];

      // 1) Kendi taşına tıkladıysa seç
      if (clicked && clicked.player === state.turn) {
        state.selected = { r, c };
        const { moves } = getLegalMoves(state.board, r, c);
        state.legalMoveForSelected = moves;
        return;
      }

      // 2) Boş kareye tıkladıysa (ve seçili taş varsa) hamle dene
      if (!clicked && state.selected) {
        const from = state.selected;

        const { moves } = getLegalMoves(state.board, from.r, from.c);
        const found = moves.find((m) => m.toR === r && m.toC === c);

        if (!found) {
          state.legalMoveForSelected = moves;
          return;
        }

        const newBoard = cloneBoard(state.board);
        const movingPiece = newBoard[from.r][from.c];

        newBoard[from.r][from.c] = null;
        newBoard[r][c] = movingPiece;

        // Yakalama varsa sil
        if (found.capture) {
          newBoard[found.capture.r][found.capture.c] = null;
        }

        // Terfi
        if (movingPiece.type === MAN) {
          if (movingPiece.player === P1 && r === 0) {
            newBoard[r][c] = { ...movingPiece, type: KING };
          }
          if (movingPiece.player === P2 && r === BOARD_SIZE - 1) {
            newBoard[r][c] = { ...movingPiece, type: KING };
          }
        }

        state.board = newBoard;
        state.selected = null;
        state.legalMoveForSelected = [];

        const { white, black } = countPieces(newBoard);
        if (white === 0) state.winner = P2;
        if (black === 0) state.winner = P1;

        state.turn = state.turn === P1 ? P2 : P1;
        return;
      }

      // 3) Diğer durumlar: seçimi temizle
      state.selected = null;
      state.legalMoveForSelected = [];
    },

    restartGame: (state) => {
      state.board = createInitialBoard();
      state.turn = P1;
      state.selected = null;
      state.winner = null;
      state.legalMoveForSelected = [];
    },
  },
});

export const { selectSquare, restartGame } = checkersSlice.actions;
export default checkersSlice.reducer;