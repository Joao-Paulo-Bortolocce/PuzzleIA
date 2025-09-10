import { useState, useEffect } from "react";
import Tile from "./Tile";

export default function PuzzleGrid({ initialNumbers, locked = false, onChange }) {
  const gridSize = 3;
  const [numbers, setNumbers] = useState(initialNumbers);

  useEffect(() => {
    setNumbers(initialNumbers);
  }, [initialNumbers]);

  const getPosition = (value) => {
    const index = numbers.indexOf(value);
    return { row: Math.floor(index / gridSize), col: index % gridSize };
  };

  const isAdjacent = (pos1, pos2) => {
    return (
      (pos1.row === pos2.row && Math.abs(pos1.col - pos2.col) === 1) ||
      (pos1.col === pos2.col && Math.abs(pos1.row - pos2.row) === 1)
    );
  };

  const handleClick = (num) => {
    if (locked || num === 0) return; // se estiver travado, ignora

    const posNum = getPosition(num);
    const posEmpty = getPosition(0);

    if (isAdjacent(posNum, posEmpty)) {
      const newNumbers = [...numbers];
      const indexNum = numbers.indexOf(num);
      const indexEmpty = numbers.indexOf(0);

      newNumbers[indexEmpty] = num;
      newNumbers[indexNum] = 0;

      setNumbers(newNumbers);
      if (onChange) onChange(newNumbers); // notifica pai
    }
  };

  const rows = [];
  for (let i = 0; i < gridSize; i++) {
    rows.push(numbers.slice(i * gridSize, i * gridSize + gridSize));
  }

  return (
    <div className="flex flex-col gap-1">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-1">
          {row.map((num, colIndex) => (
            <Tile key={colIndex} value={num} onClick={() => handleClick(num)} />
          ))}
        </div>
      ))}
    </div>
  );
}
