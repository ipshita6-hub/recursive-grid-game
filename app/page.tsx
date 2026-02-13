'use client';

import { useState } from 'react';
import styles from './grid.module.css';

interface GridBox {
  value: number;
  locked: boolean;
}

export default function Home() {
  const [grid, setGrid] = useState<GridBox[]>(
    Array(9).fill(null).map(() => ({ value: 0, locked: false }))
  );

  const handleBoxClick = (index: number) => {
    if (grid[index].locked) return;

    const newGrid = grid.map(box => ({ ...box }));
    newGrid[index].value += 1;

    // Rule A: If divisible by 3, decrement right neighbor
    if (newGrid[index].value % 3 === 0) {
      const rightIndex = index + 1;
      const isLastColumn = index % 3 === 2;
      if (!isLastColumn && !newGrid[rightIndex].locked) {
        newGrid[rightIndex].value -= 1;
      }
    }

    // Rule B: If divisible by 5, increment below neighbor by 2
    if (newGrid[index].value % 5 === 0) {
      const belowIndex = index + 3;
      const isBottomRow = index >= 6;
      if (!isBottomRow && !newGrid[belowIndex].locked) {
        newGrid[belowIndex].value += 2;
      }
    }

    // Check for locked state (>= 15)
    newGrid.forEach(box => {
      if (box.value >= 15) {
        box.locked = true;
      }
    });

    setGrid(newGrid);
  };

  const getBoxStyle = (box: GridBox) => {
    if (box.locked) {
      return {
        backgroundColor: '#ff0000',
        color: '#ffffff',
      };
    }

    if (box.value % 2 === 0) {
      return {
        backgroundColor: '#e0e0e0',
        color: '#000000',
      };
    }

    return {
      backgroundColor: '#1a237e',
      color: '#ffffff',
    };
  };

  return (
    <main className={styles.container}>
      <div className={styles.grid}>
        {grid.map((box, index) => (
          <button
            key={index}
            className={styles.box}
            style={getBoxStyle(box)}
            onClick={() => handleBoxClick(index)}
            disabled={box.locked}
          >
            {box.value}
          </button>
        ))}
      </div>
    </main>
  );
}
