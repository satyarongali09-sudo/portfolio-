"use client";

import { useState } from "react";

const SIZE = 9;
const MINES = 10;

interface Cell {
  isMine: boolean;
  revealed: boolean;
  flagged: boolean;
  adjacent: number;
}

function createBoard(): Cell[][] {
  const board: Cell[][] = Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => ({
      isMine: false,
      revealed: false,
      flagged: false,
      adjacent: 0,
    }))
  );

  let placed = 0;
  while (placed < MINES) {
    const r = Math.floor(Math.random() * SIZE);
    const c = Math.floor(Math.random() * SIZE);
    if (!board[r][c].isMine) {
      board[r][c].isMine = true;
      placed += 1;
    }
  }

  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (board[r][c].isMine) continue;
      let count = 0;
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && board[nr][nc].isMine) {
            count += 1;
          }
        }
      }
      board[r][c].adjacent = count;
    }
  }

  return board;
}

const NUM_COLORS: Record<number, string> = {
  1: "#0000ff",
  2: "#008000",
  3: "#ff0000",
  4: "#000080",
  5: "#800000",
  6: "#008080",
  7: "#000000",
  8: "#808080",
};

export function MinesweeperWindow() {
  const [board, setBoard] = useState<Cell[][]>(() => createBoard());
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing");
  const [moves, setMoves] = useState(0);

  const flagsCount = board.flat().filter((c) => c.flagged).length;

  const reset = () => {
    setBoard(createBoard());
    setStatus("playing");
    setMoves(0);
  };

  const reveal = (r: number, c: number) => {
    if (status !== "playing") return;
    const cell = board[r][c];
    if (cell.revealed || cell.flagged) return;

    const next = board.map((row) => row.map((item) => ({ ...item })));
    setMoves((m) => m + 1);

    if (next[r][c].isMine) {
      next.forEach((row) =>
        row.forEach((item) => {
          if (item.isMine) item.revealed = true;
        })
      );
      setBoard(next);
      setStatus("lost");
      return;
    }

    const stack: [number, number][] = [[r, c]];
    while (stack.length > 0) {
      const [cr, cc] = stack.pop()!;
      if (next[cr][cc].revealed || next[cr][cc].flagged) continue;
      next[cr][cc].revealed = true;
      if (next[cr][cc].adjacent === 0) {
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = cr + dr;
            const nc = cc + dc;
            if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && !next[nr][nc].revealed) {
              stack.push([nr, nc]);
            }
          }
        }
      }
    }

    const unrevealedSafe = next.flat().filter((item) => !item.isMine && !item.revealed).length;
    setBoard(next);
    if (unrevealedSafe === 0) {
      setStatus("won");
    }
  };

  const toggleFlag = (e: React.MouseEvent, r: number, c: number) => {
    e.preventDefault();
    if (status !== "playing" || board[r][c].revealed) return;
    const next = board.map((row) => row.map((item) => ({ ...item })));
    next[r][c].flagged = !next[r][c].flagged;
    setBoard(next);
  };

  return (
    <div className="min-h-full bg-[#c0c0c0] p-3 flex flex-col items-center justify-center select-none">
      <div
        className="p-2.5 bg-[#c0c0c0] border-[3px]"
        style={{ borderColor: "#ffffff #808080 #808080 #ffffff" }}
      >
        {/* Top LED bar */}
        <div
          className="flex items-center justify-between px-2 py-1.5 mb-2.5 bg-[#c0c0c0] border-2"
          style={{ borderColor: "#808080 #ffffff #ffffff #808080" }}
        >
          <div className="bg-black text-[#ff1a1a] font-mono font-bold text-lg px-1.5 py-0.5 leading-none tracking-widest min-w-[46px] text-center tabular-nums">
            {String(Math.max(0, MINES - flagsCount)).padStart(3, "0")}
          </div>

          <button
            type="button"
            onClick={reset}
            aria-label="Restart Minesweeper"
            title="New Game"
            className="w-8 h-8 bg-[#c0c0c0] border-2 text-lg flex items-center justify-center cursor-pointer active:border-t-[#808080]"
            style={{ borderColor: "#ffffff #808080 #808080 #ffffff" }}
          >
            {status === "lost" ? "😵" : status === "won" ? "😎" : "🙂"}
          </button>

          <div className="bg-black text-[#ff1a1a] font-mono font-bold text-lg px-1.5 py-0.5 leading-none tracking-widest min-w-[46px] text-center tabular-nums">
            {String(Math.min(999, moves)).padStart(3, "0")}
          </div>
        </div>

        {/* Grid */}
        <div
          className="grid border-2"
          style={{
            gridTemplateColumns: `repeat(${SIZE}, 26px)`,
            borderColor: "#808080 #ffffff #ffffff #808080",
          }}
        >
          {board.map((row, r) =>
            row.map((cell, c) => (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => reveal(r, c)}
                onContextMenu={(e) => toggleFlag(e, r, c)}
                className={`w-[26px] h-[26px] flex items-center justify-center text-xs font-bold leading-none cursor-pointer ${
                  cell.revealed
                    ? cell.isMine
                      ? "bg-[#ff2626] border border-[#808080]"
                      : "bg-[#d4d0c8] border border-[#9e9e9e]"
                    : "bg-[#c0c0c0] border-2"
                }`}
                style={
                  cell.revealed
                    ? undefined
                    : { borderColor: "#ffffff #808080 #808080 #ffffff" }
                }
              >
                {cell.revealed ? (
                  cell.isMine ? (
                    "✹"
                  ) : cell.adjacent > 0 ? (
                    <span style={{ color: NUM_COLORS[cell.adjacent] }}>{cell.adjacent}</span>
                  ) : (
                    ""
                  )
                ) : cell.flagged ? (
                  "🚩"
                ) : (
                  ""
                )}
              </button>
            ))
          )}
        </div>

        <div className="mt-2 text-center font-mono text-[10px] text-[#333]">
          {status === "won"
            ? "You cleared the board! Click smiley to replay."
            : status === "lost"
              ? "Boom! Click smiley to try again."
              : "Left-click reveal · Right-click flag"}
        </div>
      </div>
    </div>
  );
}
