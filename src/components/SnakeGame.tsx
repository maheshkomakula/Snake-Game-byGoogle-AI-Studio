import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../lib/useInterval';

const GRID_SIZE = 20;
const CELL_SIZE = 20; // pixels
const BOARD_SIZE = GRID_SIZE * CELL_SIZE;

type Point = { x: number; y: number };

const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION: Point = { x: 0, y: -1 }; // Up

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 15, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isStarted, setIsStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
      // Ensure food doesn't spawn on the snake
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setIsStarted(true);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (!isStarted || gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const newHead = { x: head.x + direction.x, y: head.y + direction.y };

      // Check wall collision
      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop(); // Remove tail if no food eaten
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, isStarted, generateFood]);

  // Game Loop
  useInterval(moveSnake, isStarted && !gameOver && !isPaused ? 120 : null);

  // High Score tracking
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
    }
  }, [score, highScore]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent default scrolling for game keys
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' && isStarted && !gameOver) {
        setIsPaused(p => !p);
        return;
      }

      if (!isStarted || gameOver || isPaused) return;

      setDirection(prevDir => {
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
          case 'W':
            return prevDir.y === 1 ? prevDir : { x: 0, y: -1 };
          case 'ArrowDown':
          case 's':
          case 'S':
            return prevDir.y === -1 ? prevDir : { x: 0, y: 1 };
          case 'ArrowLeft':
          case 'a':
          case 'A':
            return prevDir.x === 1 ? prevDir : { x: -1, y: 0 };
          case 'ArrowRight':
          case 'd':
          case 'D':
            return prevDir.x === -1 ? prevDir : { x: 1, y: 0 };
          default:
            return prevDir;
        }
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isStarted, gameOver, isPaused]);

  return (
    <div className="flex flex-col items-center gap-6">
      
      {/* Score Board */}
      <div className="flex justify-between w-full max-w-[400px] px-4 py-3 neon-border bg-black shadow-[8px_8px_0px_#0ff]">
        <div className="flex flex-col">
          <span className="text-[#0ff] text-sm uppercase tracking-widest font-vt">Score</span>
          <span 
            className="neon-text text-2xl font-pixel glitch-text mt-2"
            data-text={score.toString().padStart(4, '0')}
          >
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-[#0ff] text-sm uppercase tracking-widest font-vt">High Score</span>
          <span 
            className="text-[#0ff] text-2xl font-pixel glitch-text mt-2"
            data-text={highScore.toString().padStart(4, '0')}
          >
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative neon-border bg-black scanlines overflow-hidden shadow-[8px_8px_0px_#0ff]"
        style={{ width: BOARD_SIZE, height: BOARD_SIZE }}
      >
        {/* Grid Background (Optional subtle lines) */}
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#0ff 1px, transparent 1px), linear-gradient(90deg, #0ff 1px, transparent 1px)`,
            backgroundSize: `${CELL_SIZE}px ${CELL_SIZE}px`
          }}
        />

        {/* Snake */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className={`absolute flex items-center justify-center ${isHead ? 'z-10' : 'z-0'}`}
              style={{
                left: segment.x * CELL_SIZE,
                top: segment.y * CELL_SIZE,
                width: CELL_SIZE,
                height: CELL_SIZE,
              }}
            >
              {isHead ? (
                <div className="w-full h-full bg-[#0ff] shadow-[0_0_10px_#0ff]" />
              ) : (
                <div className="w-[80%] h-[80%] bg-[#0ff]/70 shadow-[0_0_5px_#0ff]" />
              )}
            </div>
          );
        })}

        {/* Food */}
        <div
          className="absolute flex items-center justify-center animate-pulse"
          style={{
            left: food.x * CELL_SIZE,
            top: food.y * CELL_SIZE,
            width: CELL_SIZE,
            height: CELL_SIZE,
          }}
        >
          <div className="w-[80%] h-[80%] bg-[#f0f] shadow-[0_0_10px_#f0f]" />
        </div>

        {/* Overlays */}
        {!isStarted && !gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
            <h3 
              className="neon-text text-2xl font-pixel mb-8 tracking-widest glitch-text text-center leading-relaxed"
              data-text="CYBER_SNAKE"
            >
              CYBER_SNAKE
            </h3>
            <button 
              onClick={resetGame}
              className="px-6 py-4 neon-border text-[#0ff] hover:bg-[#0ff]/20 transition-colors uppercase tracking-widest font-pixel text-xs"
            >
              INIT_SEQUENCE
            </button>
            <p className="mt-8 text-[#0ff] text-lg font-vt">USE [W A S D] OR [ARROWS]</p>
          </div>
        )}

        {gameOver && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-[#f00] shadow-[inset_0_0_50px_rgba(255,0,0,0.5)]">
            <h3 
              className="text-[#f00] text-2xl font-pixel mb-4 drop-shadow-[0_0_10px_#f00] tracking-widest glitch-text-red text-center leading-relaxed"
              data-text="SYS_FAILURE"
            >
              SYS_FAILURE
            </h3>
            <p className="text-[#f00] mb-8 font-vt text-2xl">FINAL_SCORE: {score}</p>
            <button 
              onClick={resetGame}
              className="relative px-6 py-4 border-2 border-[#f00] text-[#f00] hover:bg-[#f00]/20 shadow-[0_0_10px_#f00] transition-colors uppercase tracking-widest font-pixel text-xs group overflow-hidden"
            >
              <span className="relative z-10 glitch-text-red" data-text="REBOOT_SYS">REBOOT_SYS</span>
            </button>
          </div>
        )}

        {isPaused && !gameOver && isStarted && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center z-20">
            <h3 
              className="neon-text text-2xl font-pixel tracking-widest glitch-text"
              data-text="PAUSED"
            >
              PAUSED
            </h3>
          </div>
        )}
      </div>

      <div className="text-[#0ff]/60 text-lg uppercase tracking-widest flex gap-6 font-vt">
        <span>[SPACE] PAUSE</span>
        <span>[WASD] MOVE</span>
      </div>
    </div>
  );
}
