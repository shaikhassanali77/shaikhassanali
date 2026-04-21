import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Point, Direction } from '../types';
import { GRID_SIZE, GAME_SPEED } from '../constants';
import { Trophy, RefreshCw } from 'lucide-react';

interface SnakeGameProps {
  onScoreChange?: (score: number) => void;
  onHighScoreChange?: (highScore: number) => void;
}

export default function SnakeGame({ onScoreChange, onHighScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  // Prop Sync
  useEffect(() => {
    onScoreChange?.(score);
  }, [score, onScoreChange]);

  useEffect(() => {
    onHighScoreChange?.(highScore);
  }, [highScore, onHighScoreChange]);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(p => p.x === newFood.x && p.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection('RIGHT');
    setIsGameOver(false);
    setScore(0);
  };

  const moveSnake = useCallback(() => {
    if (isGameOver) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      if (
        newHead.x < 0 || newHead.x >= GRID_SIZE ||
        newHead.y < 0 || newHead.y >= GRID_SIZE
      ) {
        setIsGameOver(true);
        return prevSnake;
      }

      if (prevSnake.some(p => p.x === newHead.x && p.y === newHead.y)) {
        setIsGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, generateFood]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown':
        case 's':
        case 'S': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft':
        case 'a':
        case 'A': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight':
        case 'd':
        case 'D': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': resetGame(); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  useEffect(() => {
    const interval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(interval);
  }, [moveSnake]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Immersive Style)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0); ctx.lineTo(i * cellSize, canvas.height); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize); ctx.lineTo(canvas.width, i * cellSize); ctx.stroke();
    }

    // Draw Food (Pink Glow)
    ctx.fillStyle = '#ec4899';
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ec4899';
    ctx.beginPath();
    ctx.arc(food.x * cellSize + cellSize/2, food.y * cellSize + cellSize/2, cellSize/2.5, 0, Math.PI * 2);
    ctx.fill();

    // Draw Snake (Cyan Glow)
    ctx.shadowBlur = 10;
    ctx.shadowColor = '#22d3ee';
    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#22d3ee' : `rgba(34, 211, 238, ${1 - (index / snake.length) * 0.8})`;
      const x = segment.x * cellSize + 1;
      const y = segment.y * cellSize + 1;
      const size = cellSize - 2;
      ctx.fillRect(x, y, size, size);
    });

    ctx.shadowBlur = 0;
  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Game Window Arena */}
      <div className="relative p-1 bg-slate-800 rounded-sm">
        <div className="relative bg-black border-4 border-slate-900 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          <canvas 
            ref={canvasRef}
            width={400}
            height={400}
            className="block w-full max-w-full touch-none"
          />
          
          <AnimatePresence>
            {isGameOver && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 backdrop-blur-sm"
              >
                <h2 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase italic">System Failure</h2>
                <p className="text-pink-500 mb-8 font-mono text-[10px] uppercase tracking-[0.4em] animate-pulse">Connection Lost // Pulse Stopped</p>
                
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 border border-cyan-500/50 hover:bg-cyan-500 hover:text-black text-cyan-400 font-bold transition-all uppercase tracking-widest text-xs"
                >
                  Reboot System
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Game Controls Hint */}
      <div className="flex gap-6 opacity-30">
        <div className="px-4 py-1.5 border border-slate-700 rounded-sm text-[10px] font-mono uppercase tracking-widest">W A S D - MOVE</div>
        <div className="px-4 py-1.5 border border-slate-700 rounded-sm text-[10px] font-mono uppercase tracking-widest">SPACE - RESET</div>
      </div>
    </div>
  );
}
