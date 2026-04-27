import React, { useState, useEffect, useRef, useCallback } from 'react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<'UP' | 'DOWN' | 'LEFT' | 'RIGHT'>('RIGHT');
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  
  const gameLoopRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      if (!currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y)) {
        break;
      }
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 5, y: 5 });
    setDirection('RIGHT');
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
  };

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = { ...head };

      switch (direction) {
        case 'UP': newHead.y -= 1; break;
        case 'DOWN': newHead.y += 1; break;
        case 'LEFT': newHead.x -= 1; break;
        case 'RIGHT': newHead.x += 1; break;
      }

      // Check wall collisions
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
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
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, gameOver, isPaused, generateFood]);

  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': if (direction !== 'DOWN') setDirection('UP'); break;
        case 'ArrowDown': if (direction !== 'UP') setDirection('DOWN'); break;
        case 'ArrowLeft': if (direction !== 'RIGHT') setDirection('LEFT'); break;
        case 'ArrowRight': if (direction !== 'LEFT') setDirection('RIGHT'); break;
        case ' ': setIsPaused(p => !p); break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [direction]);

  useEffect(() => {
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > INITIAL_SPEED) {
        moveSnake();
        lastUpdateRef.current = time;
      }
      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);
    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [moveSnake]);

  return (
    <div className="flex flex-col items-center gap-6 p-8 bg-slate-900/50 backdrop-blur-xl border border-white/10 rounded-3xl shadow-2xl screen-tear">
      <div className="flex justify-between w-full items-center">
        <div className="flex flex-col">
          <span className="text-xs font-mono uppercase tracking-widest text-cyan-400 opacity-70">Grid System 2.0</span>
          <h2 className="text-3xl font-black text-white tracking-tighter glitch-text">DATA HUNTER</h2>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs font-mono uppercase tracking-widest text-pink-500 opacity-70">Score</span>
          <span className="text-4xl font-mono font-bold text-white leading-none glitch-text">{String(score).padStart(4, '0')}</span>
        </div>
      </div>

      <div 
        className="relative bg-slate-950 border-2 border-slate-800 rounded-lg overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]"
        style={{ width: 400, height: 400 }}
      >
        {/* Grid Background */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{ 
            backgroundImage: `linear-gradient(#334155 1px, transparent 1px), linear-gradient(90deg, #334155 1px, transparent 1px)`,
            backgroundSize: `${400 / GRID_SIZE}px ${400 / GRID_SIZE}px`
          }}
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className="absolute rounded-sm transition-all duration-150"
            style={{
              width: 400 / GRID_SIZE - 2,
              height: 400 / GRID_SIZE - 2,
              left: segment.x * (400 / GRID_SIZE) + 1,
              top: segment.y * (400 / GRID_SIZE) + 1,
              background: i === 0 ? '#00ffff' : '#0ea5e9',
              boxShadow: i === 0 ? '0 0 15px #00ffff' : 'none',
              zIndex: i === 0 ? 10 : 5
            }}
          />
        ))}

        {/* Food */}
        <div
          className="absolute rounded-full animate-pulse"
          style={{
            width: 400 / GRID_SIZE - 4,
            height: 400 / GRID_SIZE - 4,
            left: food.x * (400 / GRID_SIZE) + 2,
            top: food.y * (400 / GRID_SIZE) + 2,
            background: '#ff00ff',
            boxShadow: '0 0 20px #ff00ff'
          }}
        />

        {/* Game Over / Pause Overlay */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center z-50">
            {gameOver ? (
              <>
                <h3 className="text-5xl font-black text-pink-500 mb-4 tracking-tighter glitch-text animate-flicker">SYSTEM CRASH</h3>
                <p className="text-white/50 text-[10px] font-mono uppercase mb-6 tracking-widest">Memory Integrity Compromised</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-cyan-400 transition-colors shadow-[0_0_20px_#fff] hover:shadow-[0_0_30px_#00ffff]"
                >
                  REBOOT SYSTEM
                </button>
              </>
            ) : (
              <>
                <h3 className="text-5xl font-black text-cyan-400 mb-4 tracking-tighter">PAUSED</h3>
                <p className="text-white/50 text-xs font-mono uppercase mb-6">Press SPACE to resume</p>
                <button 
                  onClick={() => setIsPaused(false)}
                  className="px-8 py-3 border-2 border-cyan-400 text-cyan-400 font-bold rounded-full hover:bg-cyan-400/10 transition-colors"
                >
                  ENGAGE
                </button>
              </>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-4 text-[10px] font-mono text-white/30 uppercase tracking-widest">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#00ffff]" />
          <span>Movement: Arrows</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_#ff00ff]" />
          <span>Pause: Space</span>
        </div>
      </div>
    </div>
  );
}
