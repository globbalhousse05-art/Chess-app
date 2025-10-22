import React from "react";
import { Chess } from "chess.js";

interface ChessBoardProps {
  game: Chess;
  onMove: (from: string, to: string) => void;
}

const ChessBoard: React.FC<ChessBoardProps> = ({ game, onMove }) => {
  const board = game.board();

  return (
    <table>
      <tbody>
        {board.map((row, i) => (
          <tr key={i}>
            {row.map((square, j) => (
              <td key={j} style={{ width: 40, height: 40, border: "1px solid #333", textAlign: "center" }}>
                {square ? square.type.toUpperCase() : ""}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ChessBoard;