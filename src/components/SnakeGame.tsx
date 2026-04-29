
import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SPEED = 200;

export default function SnakeGame({ onScoreUpdate }: { onScoreUpdate: (score: number) => void }) {
  const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState({ x: 1, y: 0 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<number>();

  const generateFood = useCallback(() => {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood());
    setDirection({ x: 1, y: 0 });
    setGameOver(false);
    setScore(0);
    onScoreUpdate(0);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction.y === 0) setDirection({ x: 0, y: -1 }); break;
        case 'ArrowDown': if (direction.y === 0) setDirection({ x: 0, y: 1 }); break;
        case 'ArrowLeft': if (direction.x === 0) setDirection({ x: -1, y: 0 }); break;
        case 'ArrowRight': if (direction.x === 0) setDirection({ x: 1, y: 0 }); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    if (gameOver) return;

    const gameLoop = () => {
      setSnake((prev) => {
        const newSnake = [...prev];
        const head = { ...newSnake[0] };
        head.x += direction.x;
        head.y += direction.y;

        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE || 
            newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prev;
        }

        newSnake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
          setFood(generateFood());
          setScore(s => {
              const newScore = s + 10;
              onScoreUpdate(newScore);
              return newScore;
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    gameLoopRef.current = window.setInterval(gameLoop, INITIAL_SPEED);
    return () => clearInterval(gameLoopRef.current);
  }, [direction, food, gameOver, generateFood, onScoreUpdate]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-gray-900 rounded-xl border-2 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.5)]">
      <h2 className="text-2xl font-bold text-cyan-400 mb-4 font-mono antialiased tracking-widest">NEON SNAKE</h2>
      <div 
        className="grid border border-gray-700 bg-gray-950" 
        style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 20px)` }}
      >
        {[...Array(GRID_SIZE * GRID_SIZE)].map((_, i) => {
          const x = i % GRID_SIZE;
          const y = Math.floor(i / GRID_SIZE);
          const isSnake = snake.some(s => s.x === x && s.y === y);
          const isFood = food.x === x && food.y === y;
          return (
            <div 
              key={i} 
              className={`w-5 h-5 ${isSnake ? 'bg-cyan-500' : isFood ? 'bg-pink-500 rounded-full' : ''}`}
            />
          );
        })}
      </div>
      {gameOver && (
        <div className="mt-4 text-center">
            <p className="text-red-500 font-bold mb-2">GAME OVER</p>
            <button onClick={resetGame} className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700">Restart</button>
        </div>
      )}
    </div>
  );
}
